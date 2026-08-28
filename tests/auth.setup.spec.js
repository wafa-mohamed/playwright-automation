import { test as setup, expect } from "@playwright/test";
const admin = {
  mobile: process.env.ADMIN_MOBILE,
  password: process.env.ADMIN_PASSWORD,
};
setup("login setup", async ({ request }) => {
  const mobilePasswordAuthResponse = await request.post(
    "/api/v1/admin/auth/sign-in/phone-number",
    { data: { phoneNumber: admin.mobile, password: admin.password } },
  );
  expect(
    mobilePasswordAuthResponse.ok(),
    "Admin mobile/password authentication failed",
  ).toBeTruthy();
  console.log("admin authenticated successfully");
  const generateQRTokenResponse = await request.post(
    "/api/v1/admin/qr-auth/generate",
  );
  expect(generateQRTokenResponse.ok()).toBeTruthy();

  const generatedToken = await generateQRTokenResponse.json();
  expect(generatedToken.token, "QR token was not returned").toBeTruthy();
  const token = generatedToken.token;
  const verifyTokenResponse = await request.post(
    "/api/v1/admin/qr-auth/validate-token",
    {
      data: { token },
    },
  );
  const generatedOTP = await verifyTokenResponse.json();
  expect(generatedOTP.code, "OTP code was not returned").toBeTruthy();

  const otp = generatedOTP.code;
  const loginResponse = await request.post(
    "/api/v1/admin/qr-auth/verify-code",
    {
      data: {
        token: token,
        code: otp,
      },
    },
  );
  expect(loginResponse.ok()).toBeTruthy();
  console.log("Admin login completed successfully");
  await request.storageState({ path: "auth.json" });
});
