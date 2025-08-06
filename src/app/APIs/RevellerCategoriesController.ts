
import { BaseURL } from '../../config';

export const RevellerCategoriesController = {
  GetAllRevellerCategories: BaseURL + `/api/RevellerCategories/GetAllRevellerCategories`,
  GetAllRevellerCategoriesAsDrp: BaseURL + `/api/RevellerCategories/GetAllRevellerCategoriesAsDrp`,
  CreateRevellerCategory: BaseURL + `/api/RevellerCategories/CreateRevellerCategory`,
  UpdateRevellerCategory: BaseURL + `/api/RevellerCategories/UpdateRevellerCategory`,
  RemoveRevellerCategory: BaseURL + `/api/RevellerCategories/RemoveRevellerCategory`,
  RemoveMultipleRevellerCategories: BaseURL + `/api/RevellerCategories/RemoveMultipleRevellerCategories`
}