import { BaseFilter } from '../common/BaseFilter';
import { LocationDto } from '../common/Location';
import { Auditable } from '../common/Auditable';


export class UserRoleHistoryDto extends Auditable{
  userId: number = 0;
  description: string = null;
  from: string = null;
  to: string = null;

  locationDto?: LocationDto = new LocationDto();
}


export class UserRoleHistoryFilterDto extends BaseFilter{
  userId: number = 0;
  ip?: string = null;
  from?: string = null;
  to?: string = null;
}
