import { chromium, expect } from "@playwright/test";
import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
const base = process.env.BASE_URL || "http://127.0.0.1:4173/";
const output = process.env.OUTPUT_DIR || "test-results";
await mkdir(output, { recursive: true });
const browser = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || undefined,
});
const checks = [];
const sizes = [
  [1440, 900],
  [1280, 720],
  [1024, 768],
  [768, 1024],
  [390, 844],
  [375, 667],
  [320, 568],
];
try {
  for (const [width, height] of sizes) {
    const mobile = width <= 800;
    const page = await browser.newPage({
      viewport: { width, height },
      deviceScaleFactor: width === 390 || width === 1440 ? 2 : 1,
      hasTouch: mobile,
      colorScheme: "light",
    });
    page.setDefaultTimeout(4000);
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text().slice(0, 240));
    });
    page.on("response", (r) => {
      if (r.status() >= 400) errors.push(r.url());
    });
    await page.goto(base, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    const get = (sel) => page.locator(sel);
    assert.equal(await get("h1").count(), 1);
    assert(
      await page.evaluate(
        () => document.documentElement.scrollWidth === innerWidth,
      ),
    );
    const stores = get(".hero .stores a");
    assert.equal(await stores.count(), 2);
    const links = await stores.evaluateAll((els) => els.map((e) => e.href));
    assert(
      links[0].endsWith("id6770878590") &&
        links[1].endsWith("com.shogodev.strive"),
    );
    assert.deepEqual(
      links,
      await get(".download .stores a").evaluateAll((els) =>
        els.map((e) => e.href),
      ),
    );
    const bounds = await stores.last().boundingBox();
    assert(bounds.y + bounds.height <= height, "Both stores must be visible");
    if (width === 1440 || width === 390) {
      await page.screenshot({ path: output + "/" + width + ".png" });
      await page.screenshot({
        path: output + "/" + width + "-full.png",
        fullPage: true,
      });
    }
    console.log("hero", width, errors);
    await page.emulateMedia({ colorScheme: "dark", reducedMotion: "reduce" });
    if (mobile) {
      await get(".menu").click();
      await expect(get("#mobile")).toBeVisible();
      await page.keyboard.press("Escape");
      await expect(get(".menu")).toBeFocused();
    } else {
      await get(".cta").click();
      await expect(get(".install")).toBeVisible();
      assert.equal(await get(".install .qr a>svg").count(), 2);
      if (width === 1440)
        await get(".install").screenshot({ path: output + "/install.png" });
      await page.keyboard.press("Escape");
      await expect(get(".cta")).toBeFocused();
    }
    await get(".zoom").click();
    await expect(get(".viewer")).toBeVisible();
    await page.keyboard.press("ArrowRight");
    await expect(get(".viewer img")).toHaveAttribute("alt", /トレーニング記録/);
    await page.keyboard.press("Escape");
    for (const name of ["成長分析", "フレンドランキング", "ホーム"]) {
      await get(".switcher button").last().click();
      await expect(get(".phone img")).toHaveAttribute("alt", new RegExp(name));
      await get(".phone img").evaluate((img) => img.decode());
    }
    await page.getByRole("button", { name: "＋1回" }).click();
    await get(".demo .action").click();
    await expect(get(".feedback")).toContainText("+60 kg");
    await expect(get(".rest strong")).toHaveText(/01:[23][0-9]/);
    await get(".rest button").click();
    await expect(get(".rest")).toHaveCount(0);
    await get(".demo .footnote button").click();
    await expect(get(".feedback")).toHaveCount(0);
    for (let i = 0; i < 6; i++) {
      const el = get(".metric-tabs button").nth(i);
      await el.click();
      await expect(el).toHaveAttribute("aria-pressed", "true");
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth === innerWidth,
        ),
      );
    }
    const slider = get(".chart input");
    await slider.fill("3");
    await expect(slider).toHaveAttribute("aria-valuetext", /265/);
    await get(".pr-button").click();
    await expect(get(".you .rank")).toHaveText("1");
    await get(".pr-button").click();
    await expect(get(".you .rank")).toHaveText("2");
    const faq = get(".u424-q");
    await faq.first().focus();
    await page.keyboard.press("Enter");
    await expect(faq.first()).toHaveAttribute("aria-expanded", "true");
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("Space");
    await expect(faq.nth(1)).toHaveAttribute("aria-expanded", "true");
    await expect(faq.first()).toHaveAttribute("aria-expanded", "false");
    await page.keyboard.press("End");
    await expect(faq.last()).toBeFocused();
    await get(".download").scrollIntoViewIfNeeded();
    if (width === 1440) {
      await page.emulateMedia({ reducedMotion: "no-preference" });
      await page.waitForTimeout(900);
      await page.screenshot({ path: output + "/closing.png", scale: "css" });
      await get(".motion-toggle").click();
      await expect(get(".motion-toggle")).toHaveAttribute(
        "aria-pressed",
        "true",
      );
      await expect(get(".shader-scene canvas")).toHaveCount(0);
    }
    await get(".download .stores a").first().focus();
    await page.keyboard.press("Tab");
    await expect(get(".download .stores a").last()).toBeFocused();
    assert.deepEqual(errors, []);
    checks.push({
      width,
      height,
      storeBottom: Math.ceil(bounds.y + bounds.height),
      errors,
    });
    console.log("passed", width);
    await page.close();
  }
  for (const mode of ["no-js", "no-webgl"]) {
    const page = await browser.newPage({ javaScriptEnabled: mode !== "no-js" });
    if (mode === "no-webgl")
      await page.addInitScript(() => {
        HTMLCanvasElement.prototype.getContext = () => null;
      });
    await page.goto(base);
    await expect(page.locator(".hero .stores a").first()).toBeVisible();
    if (mode === "no-js")
      await expect(page.locator(".u424-a p").first()).toBeVisible();
    await page.locator("#download").scrollIntoViewIfNeeded();
    await expect(page.locator(".download .stores a").last()).toBeVisible();
    await page.close();
    checks.push({ mode, passed: true });
  }
  await writeFile(output + "/checks.json", JSON.stringify(checks, null, 2));
} finally {
  await browser.close();
}
