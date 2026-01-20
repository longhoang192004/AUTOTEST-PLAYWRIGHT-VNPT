import { test, expect } from '@playwright/test';
const { readCsv } = require('./utils/readCsv');

const accounts = readCsv('./data/loginduan.csv');
// tọa độ menu
const USER_MENU = { x: 1670, y: 59 };

for (const acc of accounts) {
  test(`login web cdx csv - ${acc.username} - expected:${acc.expected}`, async ({ page }) => {
    await page.setViewportSize({ width: 1920, height: 1080 });

    await page.goto('https://thanhlapcongtygiare.vn/auth/login');

    await page.getByRole('textbox', { name: 'Tên đăng nhập' }).fill(acc.username);
    await page.getByRole('textbox', { name: 'Mật khẩu' }).fill(acc.password);
    await page.getByRole('button', { name: 'Đăng nhập' }).click();

    if (acc.expected === 'pass') {
      //login dc
      await page.waitForLoadState('networkidle');

      await page.mouse.click(USER_MENU.x, USER_MENU.y);
      await page.waitForTimeout(500);

      await page.getByRole('button', { name: 'Đăng xuất' }).click();

      await expect(
        page.getByRole('button', { name: 'Đăng nhập' })
      ).toBeVisible();
    } else {
      //login lỗi
      await page.waitForTimeout(2000);

      await expect(
        page.getByRole('button', { name: 'Đăng nhập' })
      ).toBeVisible();
    }
  });
}
