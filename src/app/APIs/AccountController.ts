
import { BaseURL } from '../../config';

export const AccountController = {
  Login: BaseURL + `/api/Account/Login`,
  Register: BaseURL + `/api/Account/Register`,
  VerifyCodeThenLogin: BaseURL + `/api/Account/VerifyCodeThenLogin`,
  ForgetPassword: BaseURL + `/api/Account/ForgetPassword`,
  ResetPassword: BaseURL + `/api/Account/ResetPassword`,
  SendEmailConfirmation: BaseURL + `/api/Account/SendEmailConfirmation`,
  VerifyEmail: BaseURL + `/api/Account/VerifyEmail`,
  LoggedInUserProfile: BaseURL + `/api/Account/GetLoggedInUserProfile`,
  Update_Profile: BaseURL + `/api/Account/UpdateProfile`,
  UpdatePhone: BaseURL + `/api/Account/UpdatePhone`,
  UploadUserImage: BaseURL + `/api/Account/UploadUserImage`,
  ChangePassword: BaseURL + `/api/Account/ChangePassword`,
  ChangeEmail: BaseURL + `/api/Account/ChangeEmail`,
  UserTransactions_Account: BaseURL + `/api/Account/UserTransactions`,
  UserActivities: BaseURL + `/api/Account/UserActivities`,
  AddLogoutTransaction: BaseURL + `/api/Account/AddLogoutTransaction`,
  GetUserCompanyRoles: BaseURL + `/api/Account/GetUserCompanyRoles`,
  RefreshToken: BaseURL + `/api/Account/RefreshToken`,
  GetUserSettings: BaseURL + `/api/Account/GetUserSettings`,
  VerifyUserPassword: BaseURL + `/api/Account/VerifyUserPassword`,
  SendPhoneVerificationCode: BaseURL + `/api/Account/SendPhoneVerificationCode`,
  SendTwoFactorCodeEmail: BaseURL + `/api/Account/SendTwoFactorCodeEmail`,
  PhoneVerificationCheck: BaseURL + `/api/Account/PhoneVerificationCheck`,
  ConfirmEmailAddress: BaseURL + `/api/Account/ConfirmEmailAddress`
}