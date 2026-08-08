import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";

const outputRoot = join(process.cwd(), "out");
const htmlPath = join(outputRoot, "index.html");
const html = readFileSync(htmlPath, "utf8");

test("静态首页包含核心元数据与说明", () => {
  assert.match(html, /<html lang="zh-CN">/);
  assert.match(html, /<title>开元地方志｜厦门原开元区城市记忆<\/title>/);
  assert.match(html, /https:\/\/350204\.xyz/);
  assert.match(html, /原厦门市开元区/);
  assert.match(html, /350204/);
});

test("页面引用的本地静态资源均已输出", () => {
  const assetPaths = [...html.matchAll(/(?:src|href)="(\/[^"?#]+)(?:\?[^"#]*)?"/g)]
    .map((match) => match[1])
    .filter((path) => !path.endsWith("/"));

  for (const assetPath of new Set(assetPaths)) {
    assert.equal(
      existsSync(join(outputRoot, assetPath)),
      true,
      `缺少静态资源：${assetPath}`,
    );
  }
});

test("新窗口链接包含隔离属性", () => {
  const externalLinks = [...html.matchAll(/<a\b[^>]*target="_blank"[^>]*>/g)].map((match) => match[0]);
  assert.ok(externalLinks.length > 0);
  for (const link of externalLinks) {
    assert.match(link, /rel="[^"]*noopener[^"]*noreferrer[^"]*"/);
  }
});

test("站点地图和抓取规则指向正式域名", () => {
  const sitemap = readFileSync(join(outputRoot, "sitemap.xml"), "utf8");
  const robots = readFileSync(join(outputRoot, "robots.txt"), "utf8");
  assert.match(sitemap, /https:\/\/350204\.xyz\//);
  assert.match(robots, /https:\/\/350204\.xyz\/sitemap\.xml/);
});
