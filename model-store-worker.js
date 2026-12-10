// Dedicated worker: Safari exposes synchronous OPFS access only here.
let directory, api;
async function writer(file) {
  if(api==='createWritable') {
    const stream=await file.createWritable();
    return {write:chunk=>stream.write(chunk),close:()=>stream.close(),abort:()=>stream.abort()};
  }
  const handle=await file.createSyncAccessHandle();
  handle.truncate(0);
  let position=0;
  return {
    write(chunk) {
      let offset=0;
      while(offset<chunk.byteLength) {
        const written=handle.write(chunk.subarray(offset),{at:position});
        if(!written) throw Error('OPFS: escritura sin progreso');
        position+=written; offset+=written;
      }
    },
    close() { try { handle.flush(); } finally { handle.close(); } },
    abort() { handle.close(); },
  };
}
async function remove(name) {
  try { await directory.removeEntry(name); } catch(e) { if(e.name!=='NotFoundError') throw e; }
}
async function shard({name,urls,sizes},id) {
  if(!/^[\w-]+\.gguf$/.test(name) || sizes.length!==urls.length || !sizes.every(n=>Number.isSafeInteger(n)&&n>0)) throw Error('Manifiesto OPFS inválido');
  const size=sizes.reduce((a,b)=>a+b,0), marker=name+'.complete';
  const signature=JSON.stringify({size,sizes});
  try {
    const file=await (await directory.getFileHandle(name)).getFile();
    const complete=await (await directory.getFileHandle(marker)).getFile();
    if(file.size===size && await complete.text()===signature && await file.slice(0,4).text()==='GGUF') return {file,cached:true,api};
  } catch(e) { if(e.name!=='NotFoundError') throw e; }
  // An unmarked .gguf is a temporary file. No move API is required in Safari.
  await remove(marker);
  const fileHandle=await directory.getFileHandle(name,{create:true});
  let output=await writer(fileHandle), total=0;
  try {
    for(let segment=0;segment<urls.length;segment++) {
      const response=await fetch(urls[segment],{cache:'no-store'});
      if(!response.ok || !response.body) throw Error(`Modelo: HTTP ${response.status}`);
      const reader=response.body.getReader(); let bytes=0,last=0;
      try {
        while(true) {
          const {value,done}=await reader.read(); if(done) break;
          bytes+=value.byteLength;
          if(bytes>sizes[segment]) throw Error('Descarga excede el tamaño del manifiesto');
          await output.write(value); total+=value.byteLength;
          if(performance.now()-last>100) {
            last=performance.now(); postMessage({id,progress:{segment,bytes,total:sizes[segment]}});
          }
        }
      } finally { await reader.cancel().catch(()=>{}); reader.releaseLock(); }
      if(bytes!==sizes[segment]) throw Error(`Descarga incompleta: ${bytes}/${sizes[segment]}`);
    }
    await output.close(); output=null;
    const file=await fileHandle.getFile();
    if(total!==size || file.size!==size || await file.slice(0,4).text()!=='GGUF') throw Error('Shard OPFS incompleto o no GGUF');
    const completion=await writer(await directory.getFileHandle(marker,{create:true}));
    try { await completion.write(new TextEncoder().encode(signature)); await completion.close(); }
    catch(e) { try { await completion.abort(); } catch {} throw e; }
    return {file,cached:false,api};
  } catch(e) {
    if(output) { try { await output.abort(); } catch {} }
    await remove(marker); await remove(name); throw e;
  }
}
self.onmessage=async({data:{id,action,...data}})=>{
  try {
    let result;
    if(action==='init') {
      const root=await navigator.storage.getDirectory();
      directory=await root.getDirectoryHandle('dictado-models',{create:true});
      const probe=await directory.getFileHandle('.probe',{create:true});
      api=typeof probe.createWritable==='function'?'createWritable':typeof probe.createSyncAccessHandle==='function'?'createSyncAccessHandle (worker dedicado)':null;
      if(!api) throw Error('OPFS no dispone de una API de escritura');
      const output=await writer(probe); await output.close(); await remove('.probe');
      result={api};
    } else if(action==='shard') result=await shard(data,id);
    else if(action==='clear') {
      const root=await navigator.storage.getDirectory();
      await root.removeEntry('dictado-models',{recursive:true});
      result={};
    } else throw Error('Acción OPFS desconocida');
    postMessage({id,result});
  } catch(e) { postMessage({id,error:String(e.message||e)}); }
};
