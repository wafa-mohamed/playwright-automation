export class MerchantGroup {
  constructor(page) {
    this.page = page;

    //table
    this.table = page.locator("tbody");
    this.merchantGroupRow = (merchantGroupName) => {
      return this.table.getByRole("row", { name: merchantGroupName });
    };
    this.emptyMerchantGroupRows = this.table
      .locator("tr")
      .filter({ has: this.page.locator("td").nth(3).filter({ hasText: "0" }) });

    //buttons
    this.addNewMerchantGroupButton = page.getByRole("button", {
      name: "إضافة مجموعة جديدة",
    });
    this.searchInput = page.getByPlaceholder("ابحث عن مجموعة");
    this.searchButton = page.getByRole("button", { name: "بحث" });
    this.deleteMerchantGroupButton = this.emptyMerchantGroupRows.getByRole(
      "button",
      { name: "حذف" },
    );
    this.deleteConfirmationButton = page.getByRole("button", {
      name: "تأكيد الحذف",
    });
    this.saveButton = page.getByRole("button", { name: "إضافة المجموعة" });
    this.saveEditsButton = page.getByRole("button", { name: "حفظ التعديلات" });
    this.editMerchantGroupButton = (merchantGroupName) =>
      this.merchantGroupRow(merchantGroupName).getByRole("button", {
        name: "تعديل",
      });
    // const count=await this.emptyMerchantGroupRow.count()
    //inputs
    this.deleteConfirmationInput = page.getByPlaceholder("حذف");
    this.merchantGroupNameInput = page.locator("#name");
    //toasts
    this.deleteSuccessToast = page.getByText("تم حذف 1 مجموعة بنجاح");
    this.createSuccessToast = page.getByText("تم إنشاء المجموعة بنجاح");
    this.editSuccessToast = page.getByText("تم تحديث المجموعة بنجاح");
    // inline validation
    this.dublicateValidation = page.getByText(
      `مجموعة التاجر بالاسم "${name}" موجودة بالفعل`,
    );
  }

  async gotoMerchantGroupPage() {
    await this.page.goto("https://aqsa-admin.7areefa.com/merchants/groups");
  }
  async searchMerchantGroup(merchantGroupData) {
    await this.searchInput.fill(merchantGroupData.searchName);
    await this.searchButton.click();
  }
  async editMerchantGroup(merchantGroupData) {
    await this.editMerchantGroupButton(merchantGroupData.existingName).click();
    await this.merchantGroupNameInput.fill(merchantGroupData.newName);
    await this.saveEditsButton.click();
  }
  async createNewMerchantGroup(merchantGroupData) {
    await this.addNewMerchantGroupButton.click();
    await this.merchantGroupNameInput.fill(merchantGroupData.name);
    await this.saveButton.click();
  }
  async deleteEmptyMerchantGroup() {
    await this.deleteMerchantGroupButton.first().click();
    await this.deleteConfirmationInput.fill("حذف");
    await this.deleteConfirmationButton.click();
  }
}
