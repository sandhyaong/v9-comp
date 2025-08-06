
import { BaseURL } from '../../config';

export const SponsorsController = {
  GetAllSponsors: BaseURL + `/api/Sponsors/GetAllSponsors`,
  GetAllSponsorsAsDrp: BaseURL + `/api/Sponsors/GetAllSponsorsAsDrp`,
  CreateSponsor: BaseURL + `/api/Sponsors/CreateSponsor`,
  UpdateSponsor: BaseURL + `/api/Sponsors/UpdateSponsor`,
  RemoveSponsor: BaseURL + `/api/Sponsors/RemoveSponsor`,
  RemoveMultipleSponsors: BaseURL + `/api/Sponsors/RemoveMultipleSponsors`,
}