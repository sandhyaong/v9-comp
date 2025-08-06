
import { BaseURL } from '../../config';

export const DeclineReasonsController = {
  GetAllDeclineReasons: BaseURL + `/api/DeclineReasons/GetAllDeclineReasons`,
  GetAllDeclineReasonsAsDrp: BaseURL + `/api/DeclineReasons/GetAllDeclineReasonsAsDrp`,
  CreateDeclineReason: BaseURL + `/api/DeclineReasons/CreateDeclineReason`,
  UpdateDeclineReason: BaseURL + `/api/DeclineReasons/UpdateDeclineReason`,
  RemoveDeclineReason: BaseURL + `/api/DeclineReasons/RemoveDeclineReason`,
  RemoveMultipleDeclineReasons: BaseURL + `/api/DeclineReasons/RemoveMultipleDeclineReasons`
}