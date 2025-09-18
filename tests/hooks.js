//  tests/hooks.js
// import { test } from '@playwright/test';

// test.afterEach(async ({ page }, testInfo) => {
//   // If test failed (or was flaky), attach screenshot into the report
//   if (testInfo.status !== testInfo.expectedStatus) {
//     const screenshot = await page.screenshot({ fullPage: true });
//     await testInfo.attach('screenshot', {
//       body: screenshot,
//       contentType: 'image/png',
//     });
//   }
// });
// // import { test } from '@playwright/test';

// // test.afterEach(async ({page,loggedInPage}, testInfo) => {
// //   // Capture screenshot for both success and failure
// //   const screenshot = await page.screenshot({ fullPage: true });
  
// //   await testInfo.attach('screenshot', {
// //     body: screenshot,
// //     contentType: 'image/png',
// //   });

// //   // Attach video if it exists (for failures)
// //   if (testInfo.video) {
// //     await testInfo.attach('video', {
// //       path: testInfo.video.path(),
// //       contentType: 'video/webm',
// //     });
// //   }
// // });

