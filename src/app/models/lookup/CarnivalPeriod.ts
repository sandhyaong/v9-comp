import { Lookup } from '../common/Lookup';
import { BaseFilter } from '../common/BaseFilter';

export class CarnivalPeriodDto extends Lookup {
  startDate: string = null;
  endDate: string = null;
  isDefault: boolean = false;
  theme: string = null;
}


export class CarnivalPeriodFilterDto extends BaseFilter{
  name?: string = null;
}