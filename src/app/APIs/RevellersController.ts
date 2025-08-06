
import { BaseURL } from '../../config';

export const RevellersController = {
  GetAllRevellers: BaseURL + `/api/Revellers/GetAllRevellers`,
  GetAllRevellersAsDrp: BaseURL + `/api/Revellers/GetAllRevellersAsDrp`,
  GetRevellerDetails: BaseURL + `/api/Revellers/GetRevellerDetails`,
  CreateReveller: BaseURL + `/api/Revellers/CreateReveller`,
  UpdateReveller: BaseURL + `/api/Revellers/UpdateReveller`,
  RemoveReveller: BaseURL + `/api/Revellers/RemoveReveller`,
  CheckUserReveller: BaseURL + `/api/Revellers/CheckUserReveller`,
}