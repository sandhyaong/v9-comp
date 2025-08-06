export class StoredUser {
  id: number;
  changePassword: boolean;
  firstName: string;
  lastName: string;
  email: string;
  emailConfirmed: boolean;
  expiration: string;
  isActive: boolean;
  is_token_expired: boolean;
  personalImagePath: string;
  phoneNumber: string;
  token: string;
  userRoles: string[];
  company?: StoredUserCompany;
}


export class StoredUserCompany {
  id?: number;
  name?: string;
  logoPath?: string; 
}