import { test, expect } from "../fixtures/fixtures.js";
import { generateUniqueName } from "../testData/testData.js";
const merchantGroupData = {
  name: generateUniqueName(),
  newName: generateUniqueName(),
  searchName: "نسخة من الأقصى",
};
test("should search for an existing merchant group", async ({
  merchantGroup,
}) => {
  await merchantGroup.gotoMerchantGroupPage();
  await merchantGroup.searchMerchantGroup(merchantGroupData);
  await expect(
    merchantGroup.merchantGroupRow(merchantGroupData.searchName),
  ).toBeVisible();
});
test("create new merchant group ", async ({ merchantGroup }) => {
  await merchantGroup.gotoMerchantGroupPage();
  await merchantGroup.createNewMerchantGroup(merchantGroupData);
  await expect(merchantGroup.createSuccessToast).toBeVisible();
  await expect(
    merchantGroup.merchantGroupRow(merchantGroupData.name),
  ).toBeVisible();
});
test("edit existing merchant group", async ({ merchantGroup }) => {
  const existingName = generateUniqueName();
  const newName = generateUniqueName();

  await merchantGroup.gotoMerchantGroupPage();
  await merchantGroup.createNewMerchantGroup({ name: existingName });
  await expect(merchantGroup.createSuccessToast).toBeVisible();

  await merchantGroup.editMerchantGroup({ existingName, newName });
  await expect(merchantGroup.editSuccessToast).toBeVisible();
  await expect(merchantGroup.merchantGroupRow(newName)).toBeVisible();
});
test("delete empty merchant group", async ({ merchantGroup }) => {
  await merchantGroup.gotoMerchantGroupPage();
  await merchantGroup.deleteEmptyMerchantGroup();
  await expect(merchantGroup.deleteSuccessToast).toBeVisible();
});
test("creating merchant group with duplicate name", async ({
  merchantGroup,
  page,
}) => {
  const name = generateUniqueName();

  await merchantGroup.gotoMerchantGroupPage();
  await merchantGroup.createNewMerchantGroup({ name });
  await expect(merchantGroup.createSuccessToast).toBeVisible();
  await merchantGroup.createNewMerchantGroup({ name });
  //or
  // const name = merchantGroupData.searchName;
  // await merchantGroup.gotoMerchantGroupPage();
  // await merchantGroup.createNewMerchantGroup({name});
  await expect(merchantGroup.dublicateValidation).toBeVisible();
});
