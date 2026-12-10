const MiB=1024*1024, PIECE=2*MiB;
export const CACHE_NAME='dictado-models-v19';
const describe=(e,shard,offset,strategy)=>`Shard ${shard}, offset ${offset}, estrategia ${strategy}: ${e.name || 'Error'}: ${e.message || e}`;

export async function readSlices(blob,shard,strategy,thread) {
  const rows=[];
  for(const offset of [0,Math.floor(Math.max(0,blob.size-MiB)/2),Math.max(0,blob.size-MiB)]) {
    const bytes=Math.min(MiB,blob.size-offset);
    try {
      const buffer=await blob.slice(offset,offset+bytes).arrayBuffer();
      if(buffer.byteLength!==bytes) throw Error(`Lectura incompleta: ${buffer.byteLength}/${bytes}`);
      rows.push({shard,offset,bytes,estrategia:strategy,hilo:thread,ok:true});
    } catch(e) { rows.push({shard,offset,bytes,estrategia:strategy,hilo:thread,ok:false,error:describe(e,shard,offset,strategy)}); }
  }
  return rows;
}

async function workerSlices(blob,shard,strategy) {
  let worker;
  try {
    worker=new Worker(new URL('./model-read-worker.js',import.meta.url),{type:'module'});
    return await new Promise(resolve=>{
      const fail=e=>finish([{shard,offset:0,estrategia:strategy,hilo:'worker',ok:false,error:describe(e,shard,0,strategy)}]);
      const timer=setTimeout(()=>fail(Error('Timeout de diagnóstico (30 s)')),30000);
      const finish=rows=>{clearTimeout(timer); resolve(rows);};
      worker.onmessage=({data})=>finish(data);
      worker.onerror=e=>{e.preventDefault(); fail(Error(e.message));};
      worker.onmessageerror=()=>fail(Error('No se pudo recibir el diagnóstico'));
      try { worker.postMessage({blob,shard,strategy}); } catch(e) { fail(e); }
    });
  } catch(e) { return [{shard,offset:0,estrategia:strategy,hilo:'worker',ok:false,error:describe(e,shard,0,strategy)}]; }
  finally { worker?.terminate(); }
}

export async function diagnose(blob,shard,strategy,metrics) {
  // Sequential reads cap temporary buffers; use a fresh worker for each File/Blob.
  const main=await readSlices(blob,shard,strategy,'principal');
  metrics.opfsLectura.push(...main);
  const worker=await workerSlices(blob,shard,strategy);
  metrics.opfsLectura.push(...worker);
  return [...main,...worker].every(row=>row.ok);
}

async function cachedShard(shard) {
  const cache=await caches.open(CACHE_NAME);
  const url=shard.url, signature=JSON.stringify({urls:shard.urls,sizes:shard.sizes});
  let response=await cache.match(url);
  if(response?.headers.get('X-Model-Signature')===signature) {
    const blob=await response.blob();
    if(blob.size===shard.sizes.reduce((a,b)=>a+b,0)) return blob;
  }
  await cache.delete(url);
  let segment=0,reader=null,bytes=0;
  // One logical GGUF response, including transport segments. No JS accumulation.
  const stream=new ReadableStream({
    async pull(controller) {
      try {
        while(segment<shard.urls.length) {
          if(!reader) {
            const fetched=await fetch(shard.urls[segment],{cache:'no-store'});
            if(!fetched.ok || !fetched.body) throw Error(`HTTP ${fetched.status}`);
            reader=fetched.body.getReader(); bytes=0;
          }
          const {value,done}=await reader.read();
          if(!done) {
            bytes+=value.byteLength;
            if(bytes>shard.sizes[segment]) throw Error('Descarga excede el manifiesto');
            controller.enqueue(value); return;
          }
          reader.releaseLock(); reader=null;
          if(bytes!==shard.sizes[segment]) throw Error(`Descarga incompleta: ${bytes}/${shard.sizes[segment]}`);
          segment++;
        }
        controller.close();
      } catch(e) { await reader?.cancel().catch(()=>{}); controller.error(e); }
    },
    async cancel() { await reader?.cancel(); },
  });
  await cache.put(url,new Response(stream,{headers:{'Content-Type':'application/octet-stream','X-Model-Signature':signature}}));
  response=await cache.match(url);
  if(!response) throw Error('Cache Storage no devolvió el shard');
  const blob=await response.blob();
  if(blob.size!==shard.sizes.reduce((a,b)=>a+b,0) || await blob.slice(0,4).text()!=='GGUF') {
    await cache.delete(url); throw Error('Shard Cache Storage incompleto o no GGUF');
  }
  return blob;
}

// App-owned adapter: annotate real load-time reads without modifying wllama.
class ModelBlob extends Blob {
  constructor(source,shard,strategy,metrics,offset=0) { super([]); Object.assign(this,{source,shard,strategy,metrics,offset}); }
  get size() { return this.source.size; }
  get type() { return this.source.type; }
  slice(start=0,end=this.size,type='') {
    const offset=Math.min(this.size,Math.max(0,start<0?this.size+start:start));
    try { return new ModelBlob(this.source.slice(start,end,type),this.shard,this.strategy,this.metrics,this.offset+offset); }
    catch(e) { throw this.failure(e,this.offset+offset); }
  }
  failure(e,offset=this.offset) {
    const error=describe(e,this.shard,offset,this.strategy);
    this.metrics.opfsLectura.push({shard:this.shard,offset,estrategia:this.strategy,hilo:'carga',ok:false,error});
    return Error(error);
  }
  // Safari 16 (iPhone): 1 MiB reads from an OPFS File pass, but wllama's 32 MiB
  // reads fail with NotReadableError once the model buffer is reserved. Read in
  // small pieces into the final buffer and retry a failed piece.
  async arrayBuffer() {
    const size=this.source.size, out=new Uint8Array(size);
    for(let at=0;at<size;at+=PIECE) {
      const end=Math.min(size,at+PIECE);
      for(let attempt=1;;attempt++) {
        try { out.set(new Uint8Array(await this.source.slice(at,end).arrayBuffer()),at); break; }
        catch(e) {
          if(attempt>=3) throw this.failure(e,this.offset+at);
          this.metrics.lecturasReintentadas=(this.metrics.lecturasReintentadas||0)+1;
          await new Promise(r=>setTimeout(r,100*attempt));
        }
      }
    }
    return out.buffer;
  }
  async text() { return new TextDecoder().decode(await this.arrayBuffer()); }
  stream() {
    let offset=0; const blob=this;
    return new ReadableStream({async pull(controller) {
      try {
        if(offset>=blob.size) { controller.close(); return; }
        const bytes=new Uint8Array(await blob.slice(offset,offset+4*MiB).arrayBuffer());
        offset+=bytes.length; controller.enqueue(bytes);
      } catch(e) { controller.error(e); }
    }});
  }
}

export async function selectModelBlobs({shards,store,ram,metrics,notify=()=>{}}) {
  metrics.opfsLectura=[]; metrics.estrategiaCarga=null; metrics.avisoCarga=null;
  for(const strategy of ['opfs-principal','cache-storage','ram']) {
    let blobs=[];
    if(strategy==='opfs-principal' && !store) continue;
    if(strategy==='ram') {
      metrics.avisoCarga='Carga en RAM: Safari puede cerrar la pestaña por falta de memoria.';
      notify(metrics.avisoCarga);
    }
    let passed=true;
    for(const shard of shards) {
      try {
        let blob;
        if(strategy==='opfs-principal') {
          const stored=await store.shard(shard,progress=>notify(null,shard,progress));
          if(stored.cached) metrics.shardsDesdeOPFS++;
          await diagnose(stored.file,shard.name,'opfs-worker-original',metrics);
          const root=await navigator.storage.getDirectory();
          const directory=await root.getDirectoryHandle('dictado-models');
          blob=await (await directory.getFileHandle(shard.name)).getFile();
        } else if(strategy==='cache-storage') blob=await cachedShard(shard);
        else blob=await ram(shard);
        const ok=strategy==='ram'
          ? (await readSlices(blob,shard.name,strategy,'principal')).every(row=>{metrics.opfsLectura.push(row); return row.ok;})
          : await diagnose(blob,shard.name,strategy,metrics);
        if(!ok) passed=false;
        blobs.push(blob);
      } catch(e) {
        passed=false;
        metrics.opfsLectura.push({shard:shard.name,offset:0,estrategia:strategy,hilo:'preparacion',ok:false,error:describe(e,shard.name,0,strategy)});
      }
    }
    if(passed) {
      metrics.estrategiaCarga=strategy;
      return blobs.map((blob,i)=>new ModelBlob(blob,shards[i].name,strategy,metrics));
    }
    blobs.length=0;
  }
  throw Error('Ninguna estrategia pudo leer todos los shards; consulta opfsLectura (shard, offset y estrategia).');
}
