
import { BaseURL } from '../../config';

export const MessagesController = {
  GetAllMessages: BaseURL + `/api/Messages/GetAllMessages`,
  GetMessageDetails: BaseURL + `/api/Messages/GetMessageDetails`,
  CreateMessage: BaseURL + `/api/Messages/CreateMessage`,
  UpdateMessage: BaseURL + `/api/Messages/UpdateMessage`,
  RemoveMessage: BaseURL + `/api/Messages/RemoveMessage`,
}