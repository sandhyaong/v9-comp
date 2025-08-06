import { BaseURL } from '../../config';


/***
 ************************************ Lookups
*/


// Countries
export const Countries_API              = BaseURL + `/api/Countries/GetAllCountries`;
export const CreateCountry_API          = BaseURL + `/api/Countries/CreateCountry`;
export const UpdateCountry_API          = BaseURL + `/api/Countries/UpdateCountry`;
export const DeleteCountry_API          = BaseURL + `/api/Countries/RemoveCountry`;
export const DeleteRangeCountry_API     = BaseURL + `/api/Countries/RemoveMultipleCountries`;


// Cites
export const Cites_API                = BaseURL + `/api/Cities/GetAllCities`;
export const CreateCite_API           = BaseURL + `/api/Cities/CreateCity`;
export const UpdateCite_API           = BaseURL + `/api/Cities/UpdateCity`;
export const DeleteCite_API           = BaseURL + `/api/Cities/RemoveCity`;
export const DeleteRangeCite_API      = BaseURL + `/api/Cities/RemoveMultipleCities`;

