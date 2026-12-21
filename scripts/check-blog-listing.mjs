#!/usr/bin/env node
/**
 * check-blog-listing.mjs
 *
 * Runs against a built Hugo site (the `public/` directory produced by
 * `hugo --minify`) and asserts that every published blog post is both
 * rendered and linked from its language's blog index (/blog/ or
 * /<lang>/blog/). The index sidebar's topic links (workflow categories
 * and persona tags) must also match the terms and counts of the
 * published posts listed on that index.
 *
 * Hugo silently skips posts that are `draft: true`, dated in the future,
 * or past their `expiryDate` -- the build succeeds, the post just isn't
 * there. Drafts and future-dated posts are intentional and skipped here:
 * the deploy workflow rebuilds daily, so a future-dated post publishes
 * on its date. An expired post, or a dated post missing from the built
 * site, still fails visibly instead of going missing quietly.
 *
 * Usage:
 *   hugo --minify
 *   node scripts/check-blog-listing.mjs
 *
 * Exits non-zero (and prints failures) if any check fails. Node built-ins
 * only, matching the other scripts/check-*.mjs files.
 */

import { existsSync, readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const contentDir = path.join(repoRoot, "content");
const publicDir = path.join(repoRoot, "public");
const defaultLanguage = "en";

let failures = 0;
let checks = 0;

function fail(message) {
  failures += 1;
  console.error(`FAIL: ${message}`);
}

function pass(message) {
  checks += 1;
  console.log(`OK:   ${message}`);
}

function frontMatter(file) {
  const match = readFileSync(file, "utf8").match(/^---\r?\n([\s\S]*?)\r?\n---/);
  const fields = {};
  if (!match) return fields;
  for (const line of match[1].split(/\r?\n/)) {
    const kv = line.match(/^([A-Za-z_]+):\s*(.*?)\s*$/);
    if (kv) fields[kv[1]] = kv[2].replace(/^["']|["']$/g, "");
  }
  return fields;
}

if (!existsSync(publicDir)) {
  console.error("FAIL: public/ not found -- run `hugo --minify` first.");
  process.exit(1);
}

const now = new Date();

for (const lang of readdirSync(contentDir)) {
  const blogDir = path.join(contentDir, lang, "blog");
  if (!existsSync(blogDir)) continue;

  const prefix = lang === defaultLanguage ? "" : `/${lang}`;
  const blogOutDir = path.join(publicDir, prefix, "blog");
  // The index is paginated (#251 layer 6): a post counts as listed when it
  // is linked from the first page or any /blog/page/N/ page.
  const indexPages = [];
  const expectedTopics = new Map();
  const indexFile = path.join(blogOutDir, "index.html");
  if (existsSync(indexFile)) indexPages.push(indexFile);
  const pageDir = path.join(blogOutDir, "page");
  if (existsSync(pageDir)) {
    for (const n of readdirSync(pageDir)) {
      const f = path.join(pageDir, n, "index.html");
      if (existsSync(f)) indexPages.push(f);
    }
  }

  const indexHtml = indexPages.map((file) => readFileSync(file, "utf8")).join("");

  for (const entry of readdirSync(blogDir)) {
    if (!entry.endsWith(".md") || entry.startsWith("_")) continue;
    const fm = frontMatter(path.join(blogDir, entry));
    const label = `content/${lang}/blog/${entry}`;

    if (fm.draft === "true") {
      console.log(`SKIP: ${label} is draft: true`);
      continue;
    }

    const date = new Date(fm.publishDate || fm.date);
    if (Number.isNaN(date.getTime())) {
      fail(`${label} has no parseable date/publishDate`);
      continue;
    }
    if (date > now) {
      console.log(
        `SKIP: ${label} is dated ${date.toISOString()} (in the future); Hugo publishes it ` +
          "on the first build on or after that date (the deploy workflow rebuilds daily)."
      );
      continue;
    }
    if (fm.expiryDate && new Date(fm.expiryDate) <= now) {
      fail(`${label} has expired (expiryDate ${fm.expiryDate}) and is no longer published`);
      continue;
    }

    const permalink = `${prefix}/blog/${entry.replace(/\.md$/, "")}.html`;
    if (!existsSync(path.join(publicDir, permalink))) {
      fail(`${label} was not rendered at ${permalink}`);
    } else if (!indexHtml.includes(permalink)) {
      fail(`${label} is not linked from ${prefix}/blog/`);
    } else {
      pass(`${permalink} is rendered and listed on ${prefix}/blog/`);
      // Every post listed on the index contributes its category and
      // persona tag links to the sidebar, including the legacy translated
      // posts filed in the English folder: the sidebar counts what the
      // index lists, which is what the archive pages show.
      const html = readFileSync(path.join(publicDir, permalink), "utf8");
      const tags = html.match(/<p[^>]*ed-post-tags[^>]*>([\s\S]*?)<\/p>/)?.[1] || "";
      const links = tags.matchAll(/<a href=(?:"([^"]+)"|([^\s>]+))/g);
      for (const link of new Set(Array.from(links, (match) => match[1] || match[2]))) {
        expectedTopics.set(link, (expectedTopics.get(link) || 0) + 1);
      }
    }
  }

  for (const file of indexPages) {
    const html = readFileSync(file, "utf8");
    const navTags = [...html.matchAll(/<a\b[^>]*class=(?:"[^"]*ed-blog-nav-link[^"]*"|ed-blog-nav-link)[^>]*>/g)];
    const actualTopics = new Map();
    for (const match of navTags) {
      const href = match[0].match(/href=(?:"([^"]+)"|([^\s>]+))/)?.slice(1).find(Boolean);
      const count = Number(match[0].match(/data-count=(?:"(\d+)"|(\d+))/)?.slice(1).find(Boolean));
      if (href && !Number.isNaN(count)) actualTopics.set(href, count);
    }
    const label = path.relative(publicDir, file);
    if (navTags.length !== actualTopics.size || actualTopics.size !== expectedTopics.size ||
        [...expectedTopics].some(([link, count]) => actualTopics.get(link) !== count)) {
      fail(`${label} sidebar topics do not match the published posts listed on the index`);
    } else {
      pass(`${label} lists ${actualTopics.size} sidebar topics with accurate counts`);
    }
  }
}

console.log(`\n${checks} checks passed, ${failures} failed.`);
process.exit(failures > 0 ? 1 : 0);
