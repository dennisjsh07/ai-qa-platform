require("dotenv").config();
const { launchBrowser, closeBrowser } = require("./browser/playwright");

async function main() {
  const { browser, page } = await launchBrowser();

  await page.goto("https://schdev.yasref.com:3443/");

  console.log("Page title:", await page.title());

  await closeBrowser(browser);
}

main();
