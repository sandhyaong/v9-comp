import { Lookup } from '../common/Lookup';
import { BaseFilter } from '../common/BaseFilter';

export class SizeDto extends Lookup{
  sizeTypeId: number = null;
  vendorSizeId: number = null;
}


export class SizeFilterDto extends BaseFilter{
  name?: string = null;
  sizeTypeId?: number = null;
}