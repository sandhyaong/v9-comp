
import { BaseURL } from '../../config';

export const EventsController = {
  GetAllEvents: BaseURL + `/api/Events/GetAllEvents`,
  GetEventDetails: BaseURL + `/api/Events/GetEventDetails`,
  CreateEvent: BaseURL + `/api/Events/CreateEvent`,
  UpdateEvent: BaseURL + `/api/Events/UpdateEvent`,
  RemoveEvent: BaseURL + `/api/Events/RemoveEvent`
}