import puppeteer from 'puppeteer';
import fs from 'fs';
import path from 'path';

const browser = await puppeteer.launch({ headless: true });
const page = await browser.newPage();

const files = [
  { svg: 'logos/logo-dark.svg', png: 'logos/logo-dark.png', width: 800, height: 200 },
  { svg: 'logos/logo-light.svg', png: 'logos/logo-light.png', width: 800, height: 200 },
  { svg: 'logos/icon-v2.svg', png: 'logos/icon-v2.png', width: 512, height: 512 },
  { svg: 'banners/twitter-banner.svg', png: 'banners/twitter-banner.png', width: 1500, height: 500 },
  { svg: 'banners/discord-banner.svg', png: 'banners/discord-banner.png', width: 960, height: 540 },
];

for (const file of files) {
  const svgPath = path.resolve(file.svg);
  const svgContent = fs.readFileSync(svgPath, 'utf8');
  const html = `<!DOCTYPE html><html><head><style>body{margin:0;padding:0;}</style></head><body>${svgContent}</body></html>`;
  await page.setViewport({ width: file.width, height: file.height });
  await page.setContent(html);
  await page.screenshot({ path: file.png, omitBackground: false });
  console.log('Created: ' + file.png);
}

await browser.close();
console.log('Done!');
