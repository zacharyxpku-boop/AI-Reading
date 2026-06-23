import { chromium } from "@playwright/test";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const baseUrl = process.env.DEMO_URL ?? "http://127.0.0.1:5173";
const outputsDir = path.resolve(process.cwd(), "..", "..", "outputs");

await mkdir(outputsDir, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  isMobile: true,
});

async function expectText(text) {
  await page.waitForFunction((expected) => document.body.innerText.includes(expected), text, { timeout: 8000 });
}

async function shot(name) {
  const screenshotPath = path.join(outputsDir, name);
  await page.screenshot({ path: screenshotPath, fullPage: false });
  return screenshotPath;
}

async function clickTab(label) {
  await page.getByRole("button", { name: label, exact: true }).click();
}

const results = [];

await page.goto(baseUrl, { waitUntil: "networkidle" });
await page.evaluate(() => {
  localStorage.removeItem("zc-wenshang-mvp-state-v1");
  localStorage.setItem("zc-wenshang-current-user-v1", JSON.stringify("user-member"));
});
await page.reload({ waitUntil: "networkidle" });

await expectText("中成文商书院 MVP 底座");
results.push(`home: PASS -> ${await shot("zhongcheng-phase3-home.png")}`);

await clickTab("学习");
await expectText("老板能读的书");
results.push(`learning: PASS -> ${await shot("zhongcheng-phase3-learning.png")}`);
await page.getByRole("button", { name: "标记学习" }).first().click();
await expectText("学习记录已更新");
await page.getByRole("button", { name: "生成分享" }).first().click();
await expectText("专属邀约链接已生成");
results.push(`learning-share: PASS -> ${await shot("zhongcheng-phase3-learning-share.png")}`);

await clickTab("活动");
await expectText("邀约、报名、签到都走服务层");
results.push(`events: PASS -> ${await shot("zhongcheng-phase3-events.png")}`);
await page.getByRole("button", { name: "提交报名" }).click();
await expectText("活动报名已提交");
await page.getByRole("button", { name: /标记签到|已签到/ }).first().click();
await expectText("签到已记录");
results.push(`event-checkin: PASS -> ${await shot("zhongcheng-phase3-event-checkin.png")}`);

await clickTab("课程");
await expectText("只做意向与人工成交");
results.push(`courses: PASS -> ${await shot("zhongcheng-phase3-courses.png")}`);
await page.getByRole("button", { name: "提交课程意向" }).click();
await expectText("课程意向已提交");
await page.getByRole("button", { name: "录入人工成交" }).click();
await expectText("人工成交已录入");
results.push(`course-conversion: PASS -> ${await shot("zhongcheng-phase3-course-conversion.png")}`);

await clickTab("文商台");
await expectText("贡献记录用于运营审核");
results.push(`mine: PASS -> ${await shot("zhongcheng-phase3-mine.png")}`);
await page.getByRole("button", { name: "提交/更新申请" }).click();
await expectText("共创官申请已提交");

await clickTab("运营");
await expectText("总部运营后台");
results.push(`admin: PASS -> ${await shot("zhongcheng-phase3-admin.png")}`);
await page.getByRole("button", { name: "通过" }).first().click();
await expectText("共创官审核已更新");
results.push(`admin-review: PASS -> ${await shot("zhongcheng-phase3-admin-review.png")}`);

await clickTab("PMF");
await expectText("这里只能展示 mock 状态变化");
results.push(`pmf: PASS -> ${await shot("zhongcheng-phase3-pmf.png")}`);

await browser.close();
console.log(results.join("\n"));
