import { Lookup } from '../common/Lookup';
import { BaseFilter } from '../common/BaseFilter';

export class FeeDto extends Lookup{
  isPercentage: boolean = false;
  feeValue: number = 0;
  isActive: boolean = false;
  applyTo: string = null;
}


export class FeeFilterDto extends BaseFilter{
  name?: string = null;
  isActive?: boolean = null;
  applyTo?: string = null;
}