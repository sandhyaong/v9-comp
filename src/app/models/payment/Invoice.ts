import { Auditable } from '../common/Auditable';
import { BaseFilter } from '../common/BaseFilter';

export class InvoiceFilterDto extends BaseFilter {
  companyId?: string = null;
  paid?: boolean = null;
};