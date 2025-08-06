import { Lookup } from '../common/Lookup';
import { BaseFilter } from '../common/BaseFilter';

export class RevellerCategoryDto extends Lookup {
  carnivalPeriodId: number = 0;
  minYear: number = 0;
  maxYear: number = 0;
}

export class RevellerCategoryFilterDto extends BaseFilter {
  carnivalPeriodId?: number = null;
  name?: string = null;
}