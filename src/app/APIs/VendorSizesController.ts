
import { BaseURL } from '../../config';

export const VendorSizesController = {
  GetAllVendorSizes: BaseURL + `/api/VendorSizes/GetAllVendorSizes`,
  GetAllVendorSizesAsDrp: BaseURL + `/api/VendorSizes/GetAllVendorSizesAsDrp`,
  CreateVendorSize: BaseURL + `/api/VendorSizes/CreateVendorSize`,
  UpdateVendorSize: BaseURL + `/api/VendorSizes/UpdateVendorSize`,
  RemoveVendorSize: BaseURL + `/api/VendorSizes/RemoveVendorSize`,
  RemoveMultipleVendorSizes: BaseURL + `/api/VendorSizes/RemoveMultipleVendorSizes`,
}