
import { BaseURL } from '../../config';

export const CostumesController = {
  GetAllCostumes: BaseURL + `/api/Costumes/GetAllCostumes`,
  GetCostumeDetails: BaseURL + `/api/Costumes/GetCostumeDetails`,
  CreateCostume: BaseURL + `/api/Costumes/CreateCostume`,
  UpdateCostume: BaseURL + `/api/Costumes/UpdateCostume`,
  RemoveCostume: BaseURL + `/api/Costumes/RemoveCostume`,
  DuplicateCostume: BaseURL + `/api/Costumes/DuplicateCostume`,
  ImportCostumes: BaseURL + `/api/Costumes/ImportCostumes`,
}