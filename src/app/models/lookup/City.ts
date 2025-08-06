import { Lookup } from '../common/Lookup';
import { BaseFilter } from '../common/BaseFilter';

export class CityDto extends Lookup{
  code: string = null;
  countryId: number = 0;
}


export class CityFilterDto extends BaseFilter{
  name?: string = null;
  code?: string = null;
  countryId?: number = null;
}
