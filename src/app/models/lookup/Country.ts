import { Lookup } from '../common/Lookup';
import { BaseFilter } from '../common/BaseFilter';

export class CountryDto extends Lookup{
  code: string = null;
  isAllowed?: boolean = true;
  flag?: string = null;
  nativeName?: string = null;
  citiesCount?: number = 0;
}


export class CountryFilterDto extends BaseFilter{
  name?: string = null;
  code?: string = null;
  isAllowed?: boolean = true;
}