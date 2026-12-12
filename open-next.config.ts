import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// No incremental cache override: the site has no ISR, and this keeps the
// deployment on Cloudflare's free plan without an R2 bucket.
export default defineCloudflareConfig({});
