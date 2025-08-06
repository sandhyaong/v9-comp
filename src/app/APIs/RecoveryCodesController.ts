
import { BaseURL } from '../../config';

export const RecoveryCodesController = {
  GetUserRecoveryCodes: BaseURL + `/api/RecoveryCodes/GetUserRecoveryCodes`,
  AddNewRecoveryCodes: BaseURL + `/api/RecoveryCodes/AddNewRecoveryCodes`,
  Update2FaSetting: BaseURL + `/api/RecoveryCodes/Update2FaSetting`
}