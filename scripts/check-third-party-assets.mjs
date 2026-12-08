#!/usr/bin/env node
/**
 * check-third-party-assets.mjs
 *
 * Runs against a built Hugo site (`public/`, from `hugo --minify`) and
 * fails if any page loads a script or stylesheet from another host
 * without Subresource Integrity, unless that host is on ALLOW_NO_SRI.
 *
 * A file pinned with `integrity` can't be swapped by the CDN. Hosts on
 * ALLOW_NO_SRI serve files that change by design (Google Analytics, the
 * Google Fonts stylesheet), so they can't be pinned; keep that list short
 * and don't add a host there just to make this check pass.
 *
 * Usage:
 *   hugo --minify
 *   node scripts/check-third-party-assets.mjs
 *
 * Node built-ins only, matching the other scripts/check-*.mjs files.
 */

import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const publicDir = path.join(repoRoot, "public");
const siteHost = "churchcrm.io";

const ALLOW_NO_SRI = new Set(["www.googletagmanager.com", "fonts.googleapis.com"]);

function* htmlFiles(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* htmlFiles(full);
    else if (entry.name.endsWith(".html")) yield full;
  }
}

function attr(tag, name) {
  const m = tag.match(new RegExp(`\\s${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, "i"));
  return m ? (m[1] ?? m[2] ?? m[3]) : null;
}

let failures = 0;
let checked = 0;
const seen = new Set();

for (const file of htmlFiles(publicDir)) {
  const html = readFileSync(file, "utf8");
  const rel = path.relative(publicDir, file);
  const tags = html.match(/<(script|link)\b[^>]*>/gi) ?? [];
  for (const tag of tags) {
    const isScript = /^<script/i.test(tag);
    if (!isScript && !/\brel\s*=\s*"?stylesheet/i.test(tag)) continue;
    const url = attr(tag, isScript ? "src" : "href");
    if (!url) continue;
    let host;
    try {
      host = new URL(url, `https://${siteHost}/`).hostname;
    } catch {
      continue;
    }
    if (host === siteHost || ALLOW_NO_SRI.has(host)) continue;
    checked += 1;
    if (!attr(tag, "integrity") || !attr(tag, "crossorigin")) {
      const key = `${url}`;
      if (!seen.has(key)) {
        seen.add(key);
        failures += 1;
        console.error(`FAIL: ${url} has no integrity/crossorigin (first seen in ${rel})`);
      }
    }
  }
  if (/sf-syn\.com/i.test(html)) {
    failures += 1;
    console.error(`FAIL: ${rel} loads the sf-syn.com badge script`);
  }
}

if (failures) {
  console.error(`\n${failures} third-party asset problem(s).`);
  process.exit(1);
}
console.log(`OK: ${checked} third-party script/stylesheet tags carry integrity.`);
