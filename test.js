const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  const errors = [];
  page.on('console', msg => {
    if (msg.type() === 'error') errors.push(msg.text());
  });
  page.on('pageerror', err => errors.push(err.message));
  
  await page.goto('http://localhost:8080/index.html');
  await page.waitForTimeout(2000);
  
  const title = await page.title();
  const h1 = await page.textContent('h1');
  const startBtn = await page.isVisible('#startBtn');
  
  console.log('Title:', title);
  console.log('H1:', h1);
  console.log('Start button visible:', startBtn);
  console.log('Console errors:', errors.length > 0 ? errors : 'None');
  
  await browser.close();
})();
