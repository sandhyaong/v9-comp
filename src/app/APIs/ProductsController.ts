
import { BaseURL } from '../../config';

export const ProductsController = {
  GetAllProducts: BaseURL + `/api/Products/GetAllProducts`,
  GetAllProductsAsDrp: BaseURL + `/api/Products/GetAllProductsAsDrp`,
  GetProductDetails: BaseURL + `/api/Products/GetProductDetails`,
  CreateProduct: BaseURL + `/api/Products/CreateProduct`,
  UpdateProduct: BaseURL + `/api/Products/UpdateProduct`,
  RemoveProduct: BaseURL + `/api/Products/RemoveProduct`,
  DuplicateProduct: BaseURL + `/api/Products/DuplicateProduct`,
}