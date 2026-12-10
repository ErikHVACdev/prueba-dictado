// Blob interface consumed by wllama 4: size, slice().arrayBuffer(), stream().
// Retain byte blocks explicitly in RAM: native large Blobs may spill to disk
// and fail with NotReadableError in a restricted browser profile.
// These objects stay in the main thread; never structured-clone them.
export class MemoryBlob extends Blob {
  constructor(parts, type='application/octet-stream') {
    super([]);
    this.parts=parts;
    this.length=parts.reduce((sum,p)=>sum+p.byteLength,0);
    this.contentType=type;
  }
  get size() { return this.length; }
  get type() { return this.contentType; }
  slice(start=0,end=this.size,type='') {
    const clamp=n=>Math.min(this.size,Math.max(0,n<0?this.size+n:n));
    start=clamp(Math.trunc(start)); end=clamp(Math.trunc(end));
    const parts=[]; let offset=0;
    for(const part of this.parts) {
      const next=offset+part.byteLength;
      if(next>start && offset<end) parts.push(part.subarray(Math.max(0,start-offset),Math.min(part.byteLength,end-offset)));
      offset=next; if(offset>=end) break;
    }
    return new MemoryBlob(parts,type);
  }
  async arrayBuffer() {
    const out=new Uint8Array(this.size); let offset=0;
    for(const part of this.parts) { out.set(part,offset); offset+=part.byteLength; }
    return out.buffer;
  }
  async text() { return new TextDecoder().decode(await this.arrayBuffer()); }
  stream() {
    let i=0; const parts=this.parts;
    return new ReadableStream({pull(controller) {
      if(i===parts.length) controller.close();
      else controller.enqueue(parts[i++].slice()); // wllama may transfer/detach
    }});
  }
}
