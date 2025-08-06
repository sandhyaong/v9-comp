import { Auditable } from '../common/Auditable';
import { BaseFilter } from '../common/BaseFilter';

export class RevellerDto extends Auditable{
  carnivalPeriodId: number = 0;
  parentRevallerId: number = null;
  revellerCategoryId: number = 0;
  registrationYear: number = 0;
  socialSecurity: string = null;
  referenceNumber: string = null;
  // Profile
  firstName: string = null;
  lastName: string = null;
  middleName: string = null;
  dateOfBirth: string = null;
  gender: string = null;
  // Address
  countryId: number = 0;
  cityId: number = 0;
  state: string = null;
  postalCode: string = null;
  addressLine1: string = null;
  addressLine2: string = null;
  //Coontacts
  email: string = null;
  phone: string = null;
  homePhone: string = null;
  workPhone: string = null;
  icePhone: string = null;
  iceName: string = null;

  shirtSizeId: number = null; // male
  waistSizeId: number = null; // male, female
  braSizeId: number = null; // female
  hipSizeId: number = null; // female

  revellerImageDtos: RevellerImageDto[] = [];
}

export class RevellerImageDto extends Auditable {
  revellerId: number = 0;
  attachmentUrl: string = null;
  attachmentSize: number = 0;
  attachmentName: string = null;
  extensionFormat: string = null;
}


export class RevellerFilterDto extends BaseFilter{
  getFromAllPeriods?: boolean = null;
  getMySubRevellers?: boolean = null;
  parentRevallerId: number = null;
  name?: string = null;
  email?: string = null;
}
