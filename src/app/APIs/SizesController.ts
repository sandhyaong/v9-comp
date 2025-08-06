
import { BaseURL } from '../../config';

export const SizesController = {
  GetAllSizes: BaseURL + `/api/Sizes/GetAllSizes`,
  GetAllSizesAsDrp: BaseURL + `/api/Sizes/GetAllSizesAsDrp`,
  CreateSize: BaseURL + `/api/Sizes/CreateSize`,
  UpdateSize: BaseURL + `/api/Sizes/UpdateSize`,
  RemoveSize: BaseURL + `/api/Sizes/RemoveSize`,
  RemoveMultipleSizes: BaseURL + `/api/Sizes/RemoveMultipleSizes`,
}