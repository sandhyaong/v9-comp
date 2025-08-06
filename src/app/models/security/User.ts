import { Auditable } from '../common/Auditable';
import { BaseFilter } from '../common/BaseFilter';

export class UserDto extends Auditable {
    email: string = null;
    password: string = null;
    firstName: string = null;
    lastName: string = null;
    phoneNumber: string = null;
    callingCode: string = null;
    address: string = null;
    changePassword: boolean = true;
    isActive: boolean = true;
    roleId: number = null;
    countryId: number = null;
    gender: string = 'Male';
}

export class UserDetailsDto extends Auditable {
    id?: number;
    firstName: string = null; 
    lastName: string = null;
    address: string = null;
    userName?: string = null;
    phoneNumber: string = null; 
    callingCode: string = null;
    email: string = null;
    token?: string = null;
    expiration?: any = null; 
    changePassword?: boolean;
    personalImagePath?: string; 
    userRoles?: string[]; 
    countryId: number = null;
}

export class UserFilterDto extends BaseFilter{
    isActive?: boolean = null;
    name?: string = null;
    phoneNumber?: string = null;
    email?: string = null;
    roleId?: number = null;
    countryId?: number = null;
}



