import { Auditable } from '../common/Auditable';
import { BaseFilter } from '../common/BaseFilter';

export class DeliveryPolicyDto extends Auditable{
  carnivalPeriodId: number = 0;
  header: string = null;
  description: string = null;
  isActive: boolean = true;
}


export class DeliveryPolicyFilterDto extends BaseFilter{
  getFromAllPeriods?: boolean = false;
  header?: string = null;
  carnivalPeriodId?: number = null;
}