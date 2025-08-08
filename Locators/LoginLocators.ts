export const LoginLocators = {
  emailField: "//input[@id='email']",
  continueWithEmailButton: "Continue with Email",
  codeLocator: "//input[@data-slot='input-otp']",
  errorMessageOnWrongEmail : "//span[normalize-space(text())='No account exists from the provided email']",
  errorMessageOnWrongOTP : "//div[normalize-space(text())='The code you entered is incorrect. 2 attempts left.']",
  resendCodeHyperLinkLocator : "//a[normalize-space(text())='Resend code']",
};
