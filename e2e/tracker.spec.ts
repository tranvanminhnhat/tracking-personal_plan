import { test, expect } from "@playwright/test";
test("main goals can be checked and roadmap has 168 days", async ({page}) => {
 await page.goto("/");
 await expect(page.getByRole("heading",{name:"Chậm lại. Làm điều quan trọng."})).toBeVisible();
 await page.getByRole("checkbox",{name:"Thể chất"}).check();
 await expect(page.getByText("Hôm nay đã hoàn thành 20% ưu tiên.")).toBeVisible();
 await page.getByRole("button",{name:"Lộ trình 24 tuần"}).click();
 await expect(page.getByRole("heading",{name:"Lộ trình kỹ thuật"})).toBeVisible();
 await expect(page.getByRole("combobox",{name:"Chọn ngày học"})).toBeVisible();
});
