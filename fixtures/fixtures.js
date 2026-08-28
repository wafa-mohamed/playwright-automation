import { test as base, expect } from "@playwright/test";
import { MerchantGroup } from "../pages/merchantGroup.js";
export const test = base.extend({
  merchantGroup: async ({ page }, use) => {
    const merchantGroupPage = new MerchantGroup(page);
    await merchantGroupPage.gotoMerchantGroupPage();
    await use(merchantGroupPage);
  },
});
export { expect };
