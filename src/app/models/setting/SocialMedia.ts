import { Auditable } from '../common/Auditable';
import { BaseFilter } from '../common/BaseFilter';

export class SocialMediaDto extends Auditable{
  carnivalPeriodId: number = 0;
  name: string = null;
  url: string = null;
  isActive: boolean = true;
}


export class SocialMediaFilterDto extends BaseFilter{
  getFromAllPeriods?: boolean = false;
  name?: string = null;
  carnivalPeriodId?: number = null;
}