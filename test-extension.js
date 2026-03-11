import puppeteer from 'puppeteer';
import path from 'path';

(async () => {
    const extensionPath = path.resolve('./dist');

    console.log(`Loading extension from: ${extensionPath}`);

    const browser = await puppeteer.launch({
        headless: false, // Must be false to load extensions
        args: [
            `--disable-extensions-except=${extensionPath}`,
            `--load-extension=${extensionPath}`
        ]
    });

    const page = await browser.newPage();

    // Go to our local mock Netflix observer page
    await page.goto('http://127.0.0.1:8080');

    // Wait for React extension to mount (our script checks every 1s for player view)
    await page.waitForTimeout(2000);

    // Click the mock button to trigger a subtitle mutation
    await page.click('button:nth-child(2)'); // "Show Korean Subtitle 1"

    // Wait for the React component to catch the mutation and render the overlay
    await page.waitForTimeout(1000);

    // Take a screenshot of the result
    await page.screenshot({ path: 'extension-demo.png' });
    console.log('Saved screenshot to extension-demo.png');

    await browser.close();
})();
