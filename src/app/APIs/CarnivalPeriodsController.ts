
import { BaseURL } from '../../config';

export const CarnivalPeriodsController = {
  GetAllCarnivalPeriods: BaseURL + `/api/CarnivalPeriods/GetAllCarnivalPeriods`,
  GetAllCarnivalPeriodsAsDrp: BaseURL + `/api/CarnivalPeriods/GetAllCarnivalPeriodsAsDrp`,
  GetCarnivalPeriodDetails: BaseURL + `/api/CarnivalPeriods/GetCarnivalPeriodDetails`,
  CreateCarnivalPeriod: BaseURL + `/api/CarnivalPeriods/CreateCarnivalPeriod`,
  UpdateCarnivalPeriod: BaseURL + `/api/CarnivalPeriods/UpdateCarnivalPeriod`,
  RemoveCarnivalPeriod: BaseURL + `/api/CarnivalPeriods/RemoveCarnivalPeriod`,
  RemoveMultipleCarnivalPeriods: BaseURL + `/api/CarnivalPeriods/RemoveMultipleCarnivalPeriods`
} 