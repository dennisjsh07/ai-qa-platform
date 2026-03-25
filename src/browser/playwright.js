const { chromium } = require("playwright");

async function launchBrowser() {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  return { browser, page };
}

async function closeBrowser(browser) {
  await browser.close();
}

module.exports = { launchBrowser, closeBrowser };
