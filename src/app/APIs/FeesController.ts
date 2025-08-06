
import { BaseURL } from '../../config';

export const FeesController = {
  GetAllFees: BaseURL + `/api/Fees/GetAllFees`,
  CreateFee: BaseURL + `/api/Fees/CreateFee`,
  UpdateFee: BaseURL + `/api/Fees/UpdateFee`,
  RemoveFee: BaseURL + `/api/Fees/RemoveFee`,
  RemoveMultipleFees: BaseURL + `/api/Fees/RemoveMultipleFees`
}