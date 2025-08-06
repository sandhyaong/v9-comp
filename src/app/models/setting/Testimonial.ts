import { Auditable } from '../common/Auditable';
import { BaseFilter } from '../common/BaseFilter';

export class TestimonialDto extends Auditable{
  carnivalPeriodId: number = 0;
  clientName: string = null;
  message: string = null;
  imagePath: string = null;
  isActive: boolean = true;
}


export class TestimonialFilterDto extends BaseFilter{
  getFromAllPeriods?: boolean = false;
  clientName?: string = null;
  carnivalPeriodId?: number = null;
}