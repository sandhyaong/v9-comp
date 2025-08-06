export const SERVER = {
  SELECT_COMPANY: 'You must select a company first',
  // Global Validations
  NAME_EXIST: 'The name is already exist please try a new one',  
  EMAIL_EXIST: 'The email adress is already exist please try a new one',  
  PHONE_EXIST: 'The phone number is already exist please try a new one',
  PHONE2_EXIST: 'The phone number is already exist please try a new one',
  PHONE_INVALID: 'The phone must be in a valid format. For Example: 01122334455',
  EMAIL_INVALID: 'The email must be in a valid format. For Example: xyz@yahoo.com',
  
  // Country Validation
  COUNTRY_CODE_EXIST: 'The country code is already exist please try a new one',
  COUNTRY_HAS_CITIES: 'You Can\'t Remove the Country because it has a cities.',
  COUNTRY_HAS_COMPANIES: 'You Can\'t Remove the Country because there is a company is using it.',
  // City Validation
  CITY_CODE_EXIST: 'The city code is already exist please try a new one',
  CITY_HAS_COMPANIES: 'You Can\'t Remove the City because there is a company used it.',
  // Company Validations
  COMPANY_HAS_USERS: 'You Can\'t Remove the company because it has users.',
  // User Validations
  ASSIGN_USER_TO_COMPANY: 'You must assign the user to a company',
  ASSIGN_USER_TO_ROLE: 'You must assign the user to at least one role!',
  // Auth
  ACCESS_DENIED: 'Access Denied, You don\' thave permission to access!',
  EMAIL_NOT_FOUND: 'Email is not found',
  ACCOUNT_LOCKED: 'Your Account is locked. Please See Your System Administrator',
  ACCOUNT_DISABLED: 'Your Account is disabled. Please See Your System Administrator',
  EMAIL_NOT_CONFIRMED: 'Your Email is not Confirmed. Please Confirm your email first',
  INVALID_PASSWORD: 'Invalid password, you have {{NoRemainingAttempts}} Attempts then your account will be locked.',
}