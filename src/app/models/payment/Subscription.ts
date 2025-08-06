import { Auditable } from '../common/Auditable';
import { BaseFilter } from '../common/BaseFilter';

export class SubscriptionFilterDto extends BaseFilter {
  companyId?: string = null;
  status?: string = 'all';
};