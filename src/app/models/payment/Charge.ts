import { Auditable } from '../common/Auditable';
import { BaseFilter } from '../common/BaseFilter';

export class ChargeFilterDto extends BaseFilter {
  companyId?: string = null;
};