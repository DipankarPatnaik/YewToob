const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  
  // Go to homepage
  await page.goto('http://localhost:49768');
  await page.waitForTimeout(1000);
  await page.screenshot({ path: 'home.png' });
  
  // Click first video card
  await page.click('.video-card');
  await page.waitForTimeout(2000);
  
  console.log('Current URL after click:', page.url());
  await page.screenshot({ path: 'watch.png' });

  // Get console logs
  page.on('console', msg => console.log('PAGE LOG:', msg.text()));
  
  await browser.close();
})();
