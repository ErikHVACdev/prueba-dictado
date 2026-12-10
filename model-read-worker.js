import { readSlices } from './model-reader.js';

self.onmessage=async({data})=>{
  try { postMessage(await readSlices(data.blob,data.shard,data.strategy,'worker')); }
  catch(e) { postMessage([{shard:data.shard,offset:0,estrategia:data.strategy,hilo:'worker',ok:false,error:String(e)}]); }
};
