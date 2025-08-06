
import { BaseURL } from '../../config';

export const AuditsController = {
  GetVendorAudits: BaseURL + `/api/Audits/GetVendorAudits`,
  GetClientAudits: BaseURL + `/api/Audits/GetClientAudits`,
  GetServiceAudits: BaseURL + `/api/Audits/GetServiceAudits`,
  GetProductAudits: BaseURL + `/api/Audits/GetProductAudits`,
  GetRawMaterialAudits: BaseURL + `/api/Audits/GetRawMaterialAudits`,
  GetBrandAudits: BaseURL + `/api/Audits/GetBrandAudits`,
  GetCategoryAudits: BaseURL + `/api/Audits/GetCategoryAudits`,
  GetPricingListAudits: BaseURL + `/api/Audits/GetPricingListAudits`
}