export async function openModelStore() {
  if(!navigator.storage?.getDirectory || !globalThis.isSecureContext) return null;
  const worker=new Worker(new URL('./model-store-worker.js',import.meta.url),{type:'module'});
  let sequence=0;
  const pending=new Map();
  worker.onmessage=({data})=>{
    const task=pending.get(data.id); if(!task) return;
    if(data.progress) { task.progress?.(data.progress); return; }
    pending.delete(data.id);
    if(data.error) task.reject(Error(data.error)); else task.resolve(data.result);
  };
  worker.onerror=e=>{ for(const task of pending.values()) task.reject(Error(e.message)); pending.clear(); };
  const call=(action,data={},progress)=>new Promise((resolve,reject)=>{
    const id=++sequence; pending.set(id,{resolve,reject,progress}); worker.postMessage({id,action,...data});
  });
  try {
    const {api}=await call('init');
    return {api,shard:(data,progress)=>call('shard',data,progress),clear:()=>call('clear'),close:()=>worker.terminate()};
  } catch(e) { worker.terminate(); throw e; }
}
