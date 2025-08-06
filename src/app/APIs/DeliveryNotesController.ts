
import { BaseURL } from '../../config';

export const DeliveryNotesController = {
  GetAllDeliveryNotes: BaseURL + `/api/DeliveryNotes/GetAllDeliveryNotes`,
  CreateDeliveryNotes: BaseURL + `/api/DeliveryNotes/CreateDeliveryNotes`,
  UpdateDeliveryNote: BaseURL + `/api/DeliveryNotes/UpdateDeliveryNote`,
  RemoveDeliveryNote: BaseURL + `/api/DeliveryNotes/RemoveDeliveryNote`,
}