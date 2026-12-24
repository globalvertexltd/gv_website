import { z } from "zod";

/**
 * Import Zod from here, not from "zod", so this config runs before any schema is built.
 * `jitless` stops Zod 4 probing `new Function("")` for its faster code path. The
 * Content Security Policy (next.config.ts) blocks eval, and browsers report that probe
 * as a CSP violation even though Zod catches it. Our schemas are tiny, so the faster
 * path doesn't matter.
 */
z.config({ jitless: true });

export { z };
