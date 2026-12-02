import { chromium, expect } from "@playwright/test";
import assert from "node:assert/strict";
import { writeFile, mkdir } from "node:fs/promises";
const out =
  process.env.OUTPUT_DIR ||
  new URL("../test-results/", import.meta.url).pathname;
const base = process.env.BASE_URL || "http://127.0.0.1:4173/";
await mkdir(out, { recursive: true });
const browser = await chromium.launch({
  headless: true,
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || undefined,
});
const results = [];
for (const [name, width, height] of [
  ["desktop", 1440, 900],
  ["tablet", 1024, 768],
  ["mobile", 390, 844],
  ["small-mobile", 375, 667],
  ["narrow-mobile", 320, 568],
]) {
  const page = await browser.newPage({
    viewport: { width, height },
    deviceScaleFactor: 1,
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("response", (r) => {
    if (r.url().startsWith(base) && r.status() >= 400)
      errors.push(`HTTP ${r.status()}: ${r.url()}`);
  });
  const response = await page.goto(base, { waitUntil: "networkidle" });
  assert.equal(response.status(), 200);
  await page.evaluate(() => document.fonts.ready);
  assert.equal(await page.locator("h1").count(), 1);
  assert(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  );
  const stores = page.locator(".hero .stores a");
  assert.equal(await stores.count(), 2);
  const urls = await stores.evaluateAll((es) => es.map((e) => e.href));
  assert(urls[0].includes("id6770878590"));
  assert(urls[1].includes("com.shogodev.strive"));
  const initialBounds = await stores.first().boundingBox();
  if (name === "desktop") {
    const shader = page.locator(".hero [data-paper-shader]");
    await shader.waitFor({ state: "attached" });
    const before = await shader.evaluate((e) =>
      e.paperShaderMount.getCurrentFrame(),
    );
    await page.waitForTimeout(100);
    const after = await shader.evaluate((e) =>
      e.paperShaderMount.getCurrentFrame(),
    );
    assert(after > before, "Actual WebGL shader frame advances");
  }
  if (name === "desktop" || name === "mobile")
    await page.screenshot({ path: `${out}/${name}-hero.png` });
  await page.evaluate(() => {
    const el = document.getElementById("experience");
    scrollTo({ top: el.offsetTop + 20, behavior: "instant" });
  });
  await page.waitForTimeout(150);
  for (let i = 0; i < 6; i++) {
    const button = page.locator(".feature-tabs button").nth(i);
    await button.click();
    await expect(button).toHaveAttribute("aria-pressed", "true", {
      timeout: 3000,
    });
    const state = await page.evaluate(() => ({
      width: document.documentElement.scrollWidth,
      inner: innerWidth,
    }));
    assert(state.width <= state.inner);
  }
  if (name === "desktop" || name === "mobile") {
    await page.locator(".feature-tabs button").nth(1).click();
    await page.waitForTimeout(750);
    await page.screenshot({ path: `${out}/${name}-product.png` });
  }
  await page.evaluate(() =>
    scrollTo({
      top: document.getElementById("growth").offsetTop + 100,
      behavior: "instant",
    }),
  );
  for (let i = 0; i < 6; i++) {
    const button = page.locator(".metric-tabs button").nth(i);
    await button.click();
    assert.equal(await button.getAttribute("aria-pressed"), "true");
  }
  const slider = page.getByRole("slider", { name: "表示する週" });
  await slider.fill("3");
  assert.equal(await slider.inputValue(), "3");
  await expect
    .poll(async () =>
      (await page.locator(".metric-value").ariaSnapshot()).replace(/\s/g, ""),
    )
    .toContain("265");
  if (name === "desktop") {
    await page.screenshot({ path: `${out}/${name}-analytics.png` });
  }
  await page.evaluate(() =>
    scrollTo({
      top: document.getElementById("battle").offsetTop + 80,
      behavior: "instant",
    }),
  );
  await page.getByRole("button", { name: "自己ベストを更新してみる" }).click();
  await page
    .getByRole("status")
    .getByText("NEW PERSONAL BEST", { exact: true })
    .waitFor();
  assert(
    (await page.locator(".ranking-list .you .rank").textContent()) === "1",
  );
  if (name === "desktop" || name === "mobile")
    await page.screenshot({ path: `${out}/${name}-ranking.png` });
  const pause = page.locator(".motion-toggle");
  await pause.click();
  assert.equal(await pause.getAttribute("aria-pressed"), "true");
  await page.evaluate(() =>
    scrollTo({
      top: document.getElementById("download").offsetTop,
      behavior: "instant",
    }),
  );
  assert(await page.locator(".download .stores a").first().isVisible());
  await page.locator(".download .stores a").first().focus();
  assert(
    await page
      .locator(".download .stores a")
      .first()
      .evaluate((el) => el === document.activeElement),
  );
  if (name === "desktop")
    await page.screenshot({ path: `${out}/${name}-cta.png` });
  assert.deepEqual(errors, [], `${name}: browser errors`);
  results.push({
    name,
    width,
    height,
    status: "passed",
    heroStoreButtonBottom: Math.round(initialBounds.y + initialBounds.height),
    heroStoreVisibleInFirstViewport:
      initialBounds.y + initialBounds.height <= height,
    checks: [
      "HTTP 200",
      "one H1",
      "no horizontal overflow",
      "store URLs",
      "six scroll scenes",
      "six chart metrics",
      "keyboard range input",
      "PR update / ranking reorder",
      "motion pause",
      "keyboard CTA focus",
      "no page errors",
    ],
  });
  await page.close();
}
for (const mode of ["reduced-motion", "no-webgl", "no-javascript"]) {
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    reducedMotion: mode === "reduced-motion" ? "reduce" : "no-preference",
    javaScriptEnabled: mode !== "no-javascript",
  });
  if (mode === "no-webgl")
    await context.addInitScript(() => {
      const get = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function (type, ...args) {
        if (type === "webgl" || type === "webgl2") return null;
        return get.apply(this, [type, ...args]);
      };
    });
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(base, { waitUntil: "networkidle" });
  assert(await page.locator("h1").isVisible());
  assert(await page.locator(".hero .stores a").first().isVisible());
  if (mode === "reduced-motion") {
    assert.equal(
      await page
        .locator(".hero h1")
        .evaluate((e) => getComputedStyle(e).animationName),
      "none",
    );
  }
  if (mode === "no-webgl") {
    assert.equal(await page.locator(".shader-scene canvas").count(), 0);
  }
  if (mode === "no-javascript") {
    assert.equal(await page.locator(".feature-copy:visible").count(), 6);
    assert(
      (await page.locator(".proof-number").textContent()).includes("1,600"),
    );
  }
  assert.deepEqual(errors, []);
  results.push({
    name: mode,
    status: "passed",
    checks: ["headline visible", "store CTA usable", "no page errors"],
  });
  await context.close();
}
await browser.close();
await writeFile(`${out}/test-results.json`, JSON.stringify(results, null, 2));
console.log(JSON.stringify(results, null, 2));
