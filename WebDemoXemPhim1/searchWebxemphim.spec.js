import { test, expect } from '@playwright/test';
const { readCsv } = require('./utils/readCsv');

const searches = readCsv('./data/searchphim.csv');
const wait = (ms) => new Promise(r => setTimeout(r, ms));

test.describe('search phim csv', () => {
  test.setTimeout(0);

  for (const item of searches) {
    test(`Search movie - ${item.keyword}`, async ({ context }) => {
      console.log(`Searching: ${item.keyword}`);

      const page = await context.newPage();

      await page.goto(
        'https://debs-obrien.github.io/playwright-movies-app?category=Top+Rated&page=1'
      );

      console.log('Đợi sau khi mở trang');
      await wait(23_000);

      const searchBox = page.getByRole('textbox', { name: 'Search Input' });

      await page.getByRole('search').click();
      await wait(5_000);

      await searchBox.fill('');
      await wait(5_000);

      await searchBox.fill(item.keyword);
      await wait(5_000);

      await searchBox.press('Enter');

      console.log('⏳ Đợi kết quả');
      await wait(5_000);
      
      // Nếu muốn check URL
      // await expect(page).toHaveURL(new RegExp(item.keyword, 'i'));

      // Nếu muốn đóng tab sau mỗi test
      // await page.close();
    });
  }
});





// import { test, expect } from '@playwright/test';
// const { readCsv } = require('./utils/readCsv');

// const searches = readCsv('./data/searchphim.csv');
// const wait = (ms) => new Promise(r => setTimeout(r, ms));

// test('Search movies csv', async ({ context }) => {
//   test.setTimeout(0);

//   for (const item of searches) {
//     console.log(`Open tab for: ${item.keyword}`);

//     const page = await context.newPage();

//     await page.goto(
//       'https://debs-obrien.github.io/playwright-movies-app?category=Top+Rated&page=1'
//     );

//     console.log('Đợi 30s sau khi mở tab');
//     await wait(25_000);

//     const searchBox = page.getByRole('textbox', { name: 'Search Input' });

//     // thao tác giống codegen
//     await page.getByRole('search').click();
//     await wait(5_000);

//     await searchBox.fill('');
//     await wait(5_000);

//     await searchBox.fill(item.keyword);
//     await wait(5_000);

//     await searchBox.press('Enter');

//     console.log('Đợi kết quả...');
//     await wait(5_000);

//     // await expect(page).toHaveURL(new RegExp(item.keyword, 'i'));

//     // await page.close(); 
//   }
// });
