
import { BaseURL } from '../../config';

export const VendorsController = {
  GetAllVendors: BaseURL + `/api/Vendors/GetAllVendors`,
  GetVendorDetails: BaseURL + `/api/Vendors/GetVendorDetails`,
  CreateVendor: BaseURL + `/api/Vendors/CreateVendor`,
  UpdateVendor: BaseURL + `/api/Vendors/UpdateVendor`,
  RemoveVendor: BaseURL + `/api/Vendors/RemoveVendor`,
}