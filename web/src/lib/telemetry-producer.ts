// Producer: call on export, opt-in only, buckets only.
export function documentExported(format: string, sizeBucket: string) {
  try {
    const w = globalThis as any;
    if (!w.TELEMETRY_OPT_IN || !w.TELEMETRY_ENDPOINT) return;
    fetch(w.TELEMETRY_ENDPOINT,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({events:[{app:"ed-docs",version:"dev",event:"document_exported",props:{format,size_bucket:sizeBucket},ts:Math.floor(Date.now()/1000)}]})}).catch(()=>{});
  } catch {}
}
