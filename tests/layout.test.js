import test from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { chromium } from "playwright-core";

const chromePath = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";

function startServer() {
  const server = spawn("python", ["-m", "http.server", "8091", "--bind", "127.0.0.1", "--directory", "dist"], {
    stdio: "ignore"
  });

  return {
    async stop() {
      server.kill();
      await new Promise(resolve => server.once("exit", resolve));
    }
  };
}

async function waitForServer(url) {
  for (let attempt = 0; attempt < 20; attempt += 1) {
    try {
      const response = await fetch(url);
      if (response.ok) {
        return;
      }
    } catch {
      await new Promise(resolve => setTimeout(resolve, 100));
    }
  }

  throw new Error(`Server did not respond at ${url}`);
}

test("dashboard fits a 1920 by 768 wallboard viewport without page scrolling", async () => {
  const server = startServer();
  await waitForServer("http://127.0.0.1:8091");

  const browser = await chromium.launch({ executablePath: chromePath });

  try {
    const page = await browser.newPage({ viewport: { width: 1920, height: 768 } });
    await page.goto("http://127.0.0.1:8091", { waitUntil: "networkidle" });

    const dimensions = await page.evaluate(() => ({
      clientHeight: document.documentElement.clientHeight,
      clientWidth: document.documentElement.clientWidth,
      scrollHeight: document.documentElement.scrollHeight,
      scrollWidth: document.documentElement.scrollWidth
    }));

    assert.equal(dimensions.scrollHeight, dimensions.clientHeight);
    assert.equal(dimensions.scrollWidth, dimensions.clientWidth);

    await page.click("#helpBtn");
    await assertHelpDoesNotScrollPage(page);
  } finally {
    await browser.close();
    await server.stop();
  }
});

async function assertHelpDoesNotScrollPage(page) {
  await page.locator("#helpTour").waitFor({ state: "visible" });

  const helpState = await page.evaluate(() => ({
    title: document.querySelector("#helpTitle")?.textContent,
    clientHeight: document.documentElement.clientHeight,
    clientWidth: document.documentElement.clientWidth,
    scrollHeight: document.documentElement.scrollHeight,
    scrollWidth: document.documentElement.scrollWidth
  }));

  assert.equal(helpState.title, "Receiving Summary");
  assert.equal(helpState.scrollHeight, helpState.clientHeight);
  assert.equal(helpState.scrollWidth, helpState.clientWidth);
}
