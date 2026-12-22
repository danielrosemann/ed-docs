import { createTelemetry } from "./telemetry";
// Producer via SDK so forbidden-field filtering applies. Opt-in only, buckets only.
export function sizeBucket(bytes: number): string {
  return bytes < 2000 ? "s" : bytes < 10000 ? "m" : bytes < 50000 ? "l" : "xl";
}
export function documentExported(format: string, bytes: number) {
  try {
    const w = globalThis as any;
    const t = createTelemetry({ app: "ed-docs", version: "dev",
      endpoint: w.TELEMETRY_ENDPOINT || "", optIn: w.TELEMETRY_OPT_IN === true });
    if (t.exported(format, sizeBucket(bytes))) t.flush().catch(() => {});
  } catch {}
}
