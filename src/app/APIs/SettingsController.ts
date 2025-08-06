
import { BaseURL } from '../../config';

export const SettingsController = {
  GetSettingDetails: BaseURL + `/api/Settings/GetSettingDetails`,
  UpdateSetting: BaseURL + `/api/Settings/UpdateSetting`,
  GetCurrentYear: BaseURL + `/api/Settings/GetCurrentYear`,
}