import type { Page, TestInfo } from '@playwright/test';

export async function captureNamedScreenshot(page: Page, testInfo: TestInfo, fileName: string) {
  const path = testInfo.outputPath(fileName);
  await page.screenshot({ path, fullPage: true });
  await testInfo.attach(fileName, {
    path,
    contentType: 'image/png',
  });
}
