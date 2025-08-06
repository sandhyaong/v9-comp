
import { BaseURL } from '../../config';

export const EventCategoriesController = {
  GetAllEventCategories: BaseURL + `/api/EventCategories/GetAllEventCategories`,
  GetAllEventCategoriesAsDrp: BaseURL + `/api/EventCategories/GetAllEventCategoriesAsDrp`,
  CreateEventCategory: BaseURL + `/api/EventCategories/CreateEventCategory`,
  UpdateEventCategory: BaseURL + `/api/EventCategories/UpdateEventCategory`,
  RemoveEventCategory: BaseURL + `/api/EventCategories/RemoveEventCategory`,
  RemoveMultipleEventCategories: BaseURL + `/api/EventCategories/RemoveMultipleEventCategories`,
}