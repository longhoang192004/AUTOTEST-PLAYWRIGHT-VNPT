import { test } from '@playwright/test';
const { readCsv } = require('./utils/readCsv');

const questions = readCsv('./data/searchbotduan.csv');
const wait = (ms) => new Promise(r => setTimeout(r, ms));

test('search chat csv', async ({ page }) => {
  test.setTimeout(0);

  await page.goto('https://thanhlapcongtygiare.vn/chat-bot');
  //HỎI TỪ CÂU BÊN PHẢI
  const quickQuestions = [
    'Thủ tục thành lập công ty nh',
    'Cần những giấy tờ gì để đăng',
    'Phí thành lập doanh nghiệp l',
    'Quy trình cấp giấy phép kinh',
    'Hỗ trợ tài chính cho doanh',
    'Cách đăng ký thuế cho công ty',
  ];

  for (const q of quickQuestions) {
    const btn = page.getByRole('button', { name: q });
    if (await btn.count()) {
      await btn.click();
      await wait(10000);
    }
  }

  const chatInput = page.getByRole('textbox', {
    name: 'Nhập câu hỏi của bạn...'
  });

  //HỎI THEO CSV
  for (const item of questions) {
    console.log(`💬 Ask: ${item.question}`);

    await chatInput.click();
    await chatInput.fill(item.question);

    await chatInput.press('Enter');

    console.log('Đợi chatbot trả lời');
    await wait(8000);
  }

  console.log('Hỏi xong toàn bộ câu hỏi trong csv');
  console.log('End');
  await page.pause();

});
