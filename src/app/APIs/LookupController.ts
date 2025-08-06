import { BaseURL } from '../../config';

export const LookupController = {
  CountriesDropDown: BaseURL + `/api/Lookup/CountriesDropDown`,
  CountriesCallingCodesDropDown: BaseURL + `/api/Lookup/CountriesCallingCodesDropDown`,
  CitiesDropDown: BaseURL + `/api/Lookup/CitiesDropDown`,
  TimeZonesDropDown: BaseURL + `/api/Lookup/TimeZonesDropDown`,
  CurrenciesDropDown: BaseURL + `/api/Lookup/CurrenciesDropDown`,
  IndustryTypesDropDown: BaseURL + `/api/Lookup/IndustryTypesDropDown`,
  CompanyTypesDropDown: BaseURL + `/api/Lookup/CompanyTypesDropDown`,
}