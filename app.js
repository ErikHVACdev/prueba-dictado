import { Wllama, CacheManager } from './node_modules/@wllama/wllama/esm/index.js';
import { normalizeDictation, resolveCity } from './normalize.mjs';
import { schema, SYSTEM, sample } from './fixture.js';
import { schemaToGBNF, validate } from './schema-tools.js';
import { MemoryBlob } from './memory-blob.js';
import { openModelStore } from './model-store.js';
import { selectModelBlobs, CACHE_NAME } from './model-reader.js';

const $ = id => document.getElementById(id);
import { prepareIsolation } from './isolation.js';
let modelDefs = {};
let initializationStart = null;
const grammar = schemaToGBNF(schema);
// On insecure LAN retain the RAM path. OPFS is managed outside CacheManager.
// loadModel(Blob[]) bypasses CacheManager completely; the inert backend also
// prevents the constructor selecting COS/OPFS or any external storage service.
const noCache = {
  isSupported:()=>true, read:async()=>null, getSize:async()=>-1,
  list:async()=>[], delete:async()=>{}, write:async()=>{throw Error('Caché persistente desactivada');},
};
let engine=null, loadedModel=null, busy=false, timer;
const metrics = {
  fecha:new Date().toISOString(), wllama:'4.0.0', llamaCpp:Wllama.getLibllamaVersion(),
  modelo:null, estado:'Sin cargar', cargaSegundos:null, respuestaSegundos:null,
  primerTokenSegundos:null, tokensGenerados:null, tokensPorSegundo:null,
  tokensPorSegundoTotal:null, hilosSolicitados:null, hilosUsados:null,
  crossOriginIsolated:globalThis.crossOriginIsolated===true, contextoSeguro:globalThis.isSecureContext===true,
  deviceMemoryGiB:navigator.deviceMemory ?? 'No disponible', hardwareConcurrency:navigator.hardwareConcurrency ?? 'No disponible',
  userAgent:navigator.userAgent, cacheModelo:'Desactivada; MemoryBlob[] en bloques de RAM de 4 MiB',
  contextoTokens:1024, batch:128, ubatch:64, gpu:0, jsonValido:null,
  gpuDisponible:!!navigator.gpu, gpuSolicitada:false, gpuUsada:null, gpuEvidencia:[], gpuCapas:null, gpuBackendConfirmado:false,
  inicializacionSegundos:null, registrosMotor:[], erroresGlobales:[],
  opfsLectura:[], estrategiaCarga:null, avisoCarga:null, opfsAPI:null, shardsDesdeOPFS:0, persistencia:null, almacenamiento:null, almacenamientoError:null,
};
let result={dictado:'',normalizado:'',respuestaCruda:'',json:null,errores:[]};
let previous=null;
try { previous=JSON.parse(localStorage.getItem('dictado15-last')); } catch {}
if(previous) {
  $('previous').hidden=false;
  $('previous').textContent=previous.medidas?.estado==='Cargando WASM/modelo'
    ? 'El intento anterior se cerró durante la inicialización de WASM/modelo. Puede haber sido por falta de memoria, cierre o recarga; no se puede confirmar la causa. Copia el informe para conservar el diagnóstico.'
    : ['Descargando','Generando'].includes(previous.medidas?.estado)
    ? 'El intento anterior quedó interrumpido. Puede ser una recarga, cierre o caída; el navegador no permite distinguirlos. Se incluye en el informe.'
    : 'Hay un intento anterior guardado; se incluye en el informe.';
}
function save() { try { localStorage.setItem('dictado15-last',JSON.stringify({medidas:metrics,...result})); } catch {} }
function report() { return JSON.stringify({medidas:metrics,...result,intentoAnterior:previous},null,2); }
function render() { $('metrics').textContent=JSON.stringify(metrics,null,2); $('report').value=report(); }
function status(text) { $('status').textContent=text; render(); }
function setBusy(value) { busy=value; $('delete-model').disabled=value || !navigator.storage?.getDirectory; $('gpu').disabled=value || !navigator.gpu; $('load').disabled=value; $('model').disabled=value; $('dictation').disabled=value; $('fill').disabled=value || !loadedModel; }
function tick(field,start) { clearInterval(timer); let ticks=0; timer=setInterval(()=>{metrics[field]=+((performance.now()-start)/1000).toFixed(2); if(initializationStart!==null) { metrics.inicializacionSegundos=+((performance.now()-initializationStart)/1000).toFixed(1); if(!metrics.error) $('status').textContent=`Inicializando WASM y modelo… ${metrics.inicializacionSegundos} s`; } render(); if(++ticks%4===0) save();},500); }
function stopTick(field,start) { clearInterval(timer); metrics[field]=+((performance.now()-start)/1000).toFixed(3); }
async function storageEstimate() {
  try {
    const estimate=await navigator.storage?.estimate?.();
    metrics.almacenamiento=estimate ? {usadoBytes:estimate.usage,cuotaBytes:estimate.quota} : null;
    $('storage').textContent=estimate ? `Espacio usado por este sitio: ${(estimate.usage/1048576).toFixed(1)} MiB. Cuota: ${(estimate.quota/1048576).toFixed(1)} MiB.` : 'Estimación de espacio no disponible.';
  } catch(e) { metrics.almacenamientoError=String(e.message||e); $('storage').textContent='No se pudo consultar el espacio usado.'; }
}
$('delete-model').addEventListener('click',async()=>{
  if(busy) return;
  setBusy(true);
  try {
    if(engine) await engine.exit(); engine=null; loadedModel=null;
    const root=await navigator.storage.getDirectory();
    try { await root.removeEntry('dictado-models',{recursive:true}); }
    catch(e) { if(e.name!=='NotFoundError') throw e; }
    metrics.cacheModelo='OPFS vacío'; metrics.shardsDesdeOPFS=0; metrics.estado='Sin cargar';
    status('Modelo guardado borrado.');
  } catch(e) { metrics.error=String(e.message||e); status('No se pudo borrar: '+metrics.error); }
  finally { await storageEstimate(); setBusy(false); save(); render(); }
});
async function download(url,progress,checkGGUF=true,expectedSize) {
  const response=await fetch(url,{cache:'no-store'});
  if(!response.ok) throw Error(`${url}: HTTP ${response.status}`);
  const encoding=response.headers.get('Content-Encoding')?.trim().toLowerCase();
  const size=expectedSize ?? (!encoding || encoding==='identity' ? Number(response.headers.get('Content-Length')) : null);
  const total=Number.isSafeInteger(size) && size>0 ? size : null;
  if(!response.body) throw Error('El servidor no entrega el cuerpo del modelo');
  const reader=response.body.getReader(), chunks=[];
  const blockSize=4*1024*1024;
  let block=new Uint8Array(total ? Math.min(blockSize,total) : blockSize), used=0;
  let bytes=0;
  let lastProgress=0;
  try { while(true) {
    const {value,done}=await reader.read(); if(done) break;
    let offset=0;
    while(offset<value.byteLength) {
      const count=Math.min(value.byteLength-offset,block.byteLength-used);
      block.set(value.subarray(offset,offset+count),used); used+=count; offset+=count;
      if(used===block.byteLength) { chunks.push(block); block=new Uint8Array(blockSize); used=0; }
    }
    bytes+=value.byteLength;
    const now=performance.now();
    if(now-lastProgress>=100 || bytes===total) { lastProgress=now; progress(bytes,total); }
  } }
  finally { reader.releaseLock(); }
  if(total!==null && bytes!==total) throw Error(`Descarga incompleta: ${bytes}/${total}`);
  progress(bytes,total);
  if(used) chunks.push(block.subarray(0,used));
  const blob=new MemoryBlob(chunks);
  if(checkGGUF && await blob.slice(0,4).text()!=='GGUF') throw Error('El archivo recibido no es GGUF');
  return blob;
}
$('load').addEventListener('click',async()=>{
  if(busy) return;
  setBusy(true); loadedModel=null;
  const id=$('model').value, def=modelDefs[id], start=performance.now();
  Object.assign(metrics,{fecha:new Date().toISOString(),modelo:def.name,estado:'Descargando',cargaSegundos:null,respuestaSegundos:null,primerTokenSegundos:null,tokensGenerados:null,tokensPorSegundo:null,tokensPorSegundoTotal:null,hilosUsados:null,jsonValido:null,error:null,finishReason:null,timings:null});
  result={dictado:'',normalizado:'',respuestaCruda:'',json:null,errores:[]};
  $('output').textContent='Pendiente de ejecutar.'; $('normalized').textContent='Pendiente de ejecutar.'; $('validity').textContent='JSON pendiente'; $('progress').value=0;
  save(); status('Preparando la carga…'); tick('cargaSegundos',start);
  let blobs=[], store=null;
  try {
    if(engine) await engine.exit();
    engine=null;
    const hilos=metrics.crossOriginIsolated && typeof SharedArrayBuffer!=='undefined' ? Math.min(4,navigator.hardwareConcurrency || 1) : 1;
    metrics.hilosSolicitados=hilos;
    Object.assign(metrics,{gpuSolicitada:!!navigator.gpu && $('gpu').checked,gpuUsada:null,gpuEvidencia:[],gpuCapas:null,gpuBackendConfirmado:false,registrosMotor:[],inicializacionSegundos:null});
    metrics.gpu=metrics.gpuSolicitada?99999:0;
    engine=new Wllama({default:'./node_modules/@wllama/wllama/esm/wasm/wllama.wasm'},{cacheManager:new CacheManager([noCache]),parallelDownloads:1,logger});
    engine.setCompat({wasm:'./node_modules/@wllama/wllama-compat/wasm/wllama.wasm'});
    metrics.shardsDesdeOPFS=0; metrics.opfsAPI=null; metrics.almacenamientoError=null;
    try { store=await openModelStore(); }
    catch(e) { metrics.almacenamientoError=String(e.message||e); }
    metrics.cacheModelo=store?'OPFS File[]':'MemoryBlob[] (OPFS no disponible)';
    if(store) {
      metrics.opfsAPI=store.api;
      try { metrics.persistencia=navigator.storage.persist ? await navigator.storage.persist() : 'No disponible'; }
      catch(e) { metrics.persistencia=String(e.message||e); }
    }
    const shards=Array.from({length:def.parts},(_,index)=>{
      const name=def.prefix+'-'+String(index+1).padStart(5,'0')+'-of-'+String(def.parts).padStart(5,'0')+'.gguf';
      const files=def.transport?.[index] || [name];
      return {name,index,url:new URL('./models/'+name,location.href).href,
        urls:files.map(file=>new URL('./models/'+file,location.href).href),sizes:def.sizes[index]};
    });
    blobs=await selectModelBlobs({shards,store,metrics,
      notify:(message,shard,progress)=>{
        if(message) { status(message); save(); return; }
        const {segment,bytes,total}=progress;
        $('progress').value=(shard.index+(segment+bytes/total)/shard.urls.length)/def.parts*100;
        status('Guardando shard '+(shard.index+1)+'/'+def.parts+' en OPFS: '+(bytes/1048576).toFixed(1)+' MiB');
      },
      ram:async shard=>{
        const blocks=[];
        for(const [segment,url] of shard.urls.entries()) {
          const blob=await download(url,(bytes,total)=>{
            if(total) $('progress').value=(shard.index+(segment+bytes/total)/shard.urls.length)/def.parts*100;
            status('Carga en RAM: Safari puede cerrar la pestaña. Shard '+(shard.index+1)+'/'+def.parts+': '+(bytes/1048576).toFixed(1)+' MiB');
          },false,shard.sizes[segment]);
          blocks.push(...blob.parts);
        }
        const blob=new MemoryBlob(blocks);
        if(await blob.slice(0,4).text()!=='GGUF') throw Error('El archivo recibido no es GGUF');
        return blob;
      },
    });
    metrics.cacheModelo=metrics.estrategiaCarga==='opfs-principal'?'OPFS File[]':metrics.estrategiaCarga==='cache-storage'?'Cache Storage Blob[]':'MemoryBlob[] (RAM)';
    await storageEstimate();
    metrics.estado='Cargando WASM/modelo'; initializationStart=performance.now(); save();
    $('progress').removeAttribute('value'); status('Descarga terminada. Inicializando WASM y modelo…');
    await engine.loadModel(blobs,{n_ctx:1024,n_batch:128,n_ubatch:64,n_threads:hilos,n_gpu_layers:metrics.gpu,rpc_workers:0,n_parallel:1,warmup:false,jinja:true,reasoning:false,default_template_kwargs:{enable_thinking:false}});
    metrics.inicializacionSegundos=+((performance.now()-initializationStart)/1000).toFixed(3); initializationStart=null;
    // v4 has no public GPU-in-use accessor; native offload logs provide evidence.
    metrics.gpuUsada=metrics.gpuSolicitada ? metrics.gpuBackendConfirmado : false;
    blobs.length=0;
    if(!engine.getChatTemplate()) throw Error('El GGUF no contiene plantilla de chat');
    metrics.hilosUsados=engine.isMultithread()?engine.getNumThreads():1;
    metrics.arquitectura=engine.getLoadedContextInfo().metadata['general.architecture'];
    metrics.plantilla='Jinja del GGUF; enable_thinking=false';
    loadedModel=id; metrics.estado='Cargado'; stopTick('cargaSegundos',start);
    $('progress').value=100;
    status('Modelo cargado. Ya puedes desconectar wifi y datos y rellenar los campos.');
  } catch(e) {
    blobs.length=0; metrics.estado='Error de carga'; metrics.error=String(e?.message || e); stopTick('cargaSegundos',start);
    $('progress').value=0; status(`No se pudo cargar: ${metrics.error}. Copia el informe antes de recargar la página para liberar memoria.`);
    if(engine) { try { await engine.exit(); } catch {} engine=null; }
  } finally { store?.close(); initializationStart=null; clearInterval(timer); save(); setBusy(false); render(); }
});
$('model').addEventListener('change',()=>{
  $('fill').disabled=busy || !loadedModel || loadedModel!==$('model').value;
  if(loadedModel!==$('model').value) status('Pulsa Cargar para usar el modelo seleccionado.');
});
$('fill').addEventListener('click',async()=>{
  if(busy || !loadedModel || loadedModel!==$('model').value) return;
  const text=$('dictation').value.trim();
  if(!text) { status('Escribe un dictado antes de continuar.'); return; }
  setBusy(true);
  const start=performance.now(); let firstToken=null, timing=null, usage=null, finish=null;
  Object.assign(metrics,{estado:'Generando',fecha:new Date().toISOString(),respuestaSegundos:null,primerTokenSegundos:null,tokensGenerados:null,tokensPorSegundo:null,tokensPorSegundoTotal:null,jsonValido:null,error:null,finishReason:null,timings:null});
  result={dictado:text,normalizado:'',respuestaCruda:'',json:null,errores:[]};
  $('validity').textContent='Generando JSON…'; $('output').textContent='';
  save(); status('Normalizando y procesando el dictado…'); tick('respuestaSegundos',start);
  try {
    result.normalizado=normalizeDictation(text).text; $('normalized').textContent=result.normalizado;
    await engine.createChatCompletion({
      messages:[{role:'system',content:SYSTEM},{role:'user',content:result.normalizado}],
      temperature:0,seed:42,max_tokens:640,grammar,cache_prompt:false,
      chat_template_kwargs:{enable_thinking:false},return_tokens:true,timings_per_token:true,
      stream:true,onData:chunk=>{
        if(chunk.timings) timing=chunk.timings;
        if(chunk.usage) usage=chunk.usage;
        const choice=chunk.choices?.[0]; if(choice?.finish_reason) finish=choice.finish_reason;
        const content=choice?.delta?.content;
        if(content) { if(firstToken===null) firstToken=performance.now(); result.respuestaCruda+=content; $('output').textContent=result.respuestaCruda; }
      },
    });
    stopTick('respuestaSegundos',start);
    metrics.primerTokenSegundos=firstToken===null?null:+((firstToken-start)/1000).toFixed(3);
    metrics.tokensGenerados=usage?.completion_tokens ?? timing?.predicted_n ?? null;
    metrics.tokensPorSegundo=timing?.predicted_per_second ?? null;
    metrics.tokensPorSegundoTotal=metrics.tokensGenerados===null?null:metrics.tokensGenerados/metrics.respuestaSegundos;
    metrics.timings=timing; metrics.finishReason=finish;
    const data=JSON.parse(result.respuestaCruda);
    const errors=validate(data,schema);
    if(!errors.length && data.city) data.city=resolveCity(data.city)?.name ?? data.city;
    result.json=data; result.errores=errors; metrics.jsonValido=!errors.length;
    $('output').textContent=JSON.stringify(data,null,2);
    $('validity').textContent=errors.length ? `JSON no válido: ${errors.join('; ')}` : 'JSON válido según el esquema';
    metrics.estado='Completado'; status(finish==='length'?'Se alcanzó el límite de tokens. Revisa el resultado.':'Prueba completada. Copia las medidas para compararlas.');
  } catch(e) {
    stopTick('respuestaSegundos',start); metrics.estado='Error de respuesta'; metrics.error=String(e?.message || e); metrics.jsonValido=false;
    result.errores.push(metrics.error); $('validity').textContent='Respuesta no válida o inferencia fallida'; status(`Error: ${metrics.error}`);
  } finally { initializationStart=null; clearInterval(timer); save(); setBusy(false); render(); }
});
$('copy').addEventListener('click',async()=>{
  render();
  try {
    if(navigator.clipboard?.writeText && globalThis.isSecureContext) await navigator.clipboard.writeText(report());
    else { $('report').focus(); $('report').select(); $('report').setSelectionRange(0,$('report').value.length); if(!document.execCommand('copy')) throw Error('Copia manual'); }
    $('copy-status').textContent='Resultados copiados.';
  } catch { $('report').focus(); $('report').select(); $('copy-status').textContent='Mantén pulsado el informe y elige Copiar. El navegador no permite la copia automática.'; }
});
function globalError(kind, value) {
  const text=String(value?.stack || value?.message || value);
  metrics.erroresGlobales.push({tipo:kind,error:text,fecha:new Date().toISOString()});
  metrics.error=text; status('Error de página: '+text); save();
}
window.addEventListener('error',e=>globalError('error',e.error || e.message));
window.addEventListener('unhandledrejection',e=>globalError('unhandledrejection',e.reason));
const logger=Object.fromEntries(['debug','log','warn','error'].map(level=>[level,(...args)=>{
  const text=args.map(value=>{try { return typeof value==='string'?value:JSON.stringify(value); } catch { return String(value); }}).join(' ');
  for(const line of text.split('\n')) {
    metrics.registrosMotor.push(level+': '+line);
    const offload=/offloaded\s+(\d+)\/\d+\s+layers to GPU/i.exec(line);
    if (offload) metrics.gpuCapas=Number(offload[1]);
    if (/gpu|buffer size/i.test(line)) metrics.gpuEvidencia.push(line);
    if (/WebGPU\S*\s+(?:model|compute) buffer size\s*=\s*[1-9\d.]+\s*MiB/i.test(line)) metrics.gpuBackendConfirmado=true;
  }
  metrics.registrosMotor=metrics.registrosMotor.slice(-30);
  render();
}]));
$('dictation').value=sample.text;
$('gpu').disabled=!navigator.gpu;
$('delete-model').disabled=!navigator.storage?.getDirectory;
await storageEstimate();
$('compatibility').textContent='wllama '+metrics.wllama+' · llama.cpp '+metrics.llamaCpp+' · arquitectura qwen35 soportada. WASM de Safari instalado localmente.';
try {
  await prepareIsolation();
  const response=await fetch('./models.json',{cache:'no-store'});
  if(!response.ok) throw Error('models.json: HTTP '+response.status);
  modelDefs=await response.json();
  if(!Object.keys(modelDefs).length) throw Error('Lista de modelos vacía');
  $('model').replaceChildren(...Object.entries(modelDefs).map(([id,def])=>new Option(def.name,id)));
  $('load').disabled=false;
  status(metrics.crossOriginIsolated ? 'Preparado. Aislamiento activo; hasta 4 hilos.' : 'Preparado sin aislamiento; se usará 1 hilo.');
} catch(e) { globalError('inicio',e); }
render();
