
import { BaseURL } from '../../config';

export const ColorsController = {
  GetAllColors: BaseURL + `/api/Colors/GetAllColors`,
  GetAllColorsAsDrp: BaseURL + `/api/Colors/GetAllColorsAsDrp`,
  CreateColor: BaseURL + `/api/Colors/CreateColor`,
  UpdateColor: BaseURL + `/api/Colors/UpdateColor`,
  RemoveColor: BaseURL + `/api/Colors/RemoveColor`,
  RemoveMultipleColors: BaseURL + `/api/Colors/RemoveMultipleColors`
}