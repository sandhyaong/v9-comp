import { Auditable } from '../common/Auditable';
import { BaseFilter } from '../common/BaseFilter';

export class VendorDto extends Auditable{
  countryId: number = 0;
  cityId?: number = null;
  state: string = null;
  companyName: string = null;
  addressLine1: string = null;
  addressLine2: string = null;
}


export class VendorFilterDto extends BaseFilter{
  countryId?: number = null;
  companyName?: string = null;
}