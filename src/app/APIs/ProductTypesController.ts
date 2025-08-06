
import { BaseURL } from '../../config';

export const ProductTypesController = {
  GetAllProductTypes: BaseURL + `/api/ProductTypes/GetAllProductTypes`,
  GetAllProductTypesAsDrp: BaseURL + `/api/ProductTypes/GetAllProductTypesAsDrp`,
  CreateProductType: BaseURL + `/api/ProductTypes/CreateProductType`,
  UpdateProductType: BaseURL + `/api/ProductTypes/UpdateProductType`,
  RemoveProductType: BaseURL + `/api/ProductTypes/RemoveProductType`,
  RemoveMultipleProductTypes: BaseURL + `/api/ProductTypes/RemoveMultipleProductTypes`
}