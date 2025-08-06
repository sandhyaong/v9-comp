
import { BaseURL } from '../../config';

export const OrdersController = {
  GetAllOrders: BaseURL + `/api/Orders/GetAllOrders`,
  GetOrderDetails: BaseURL + `/api/Orders/GetOrderDetails`,
  CreateOrder: BaseURL + `/api/Orders/CreateOrder`,
  RemoveOrder: BaseURL + `/api/Orders/RemoveOrder`,
  CancelOrder: BaseURL + `/api/Orders/CancelOrder`,
  UpdateOrderDeliveryNote: BaseURL + `/api/Orders/UpdateOrderDeliveryNote`,
  ChangeOrderFulfillmentStatus: BaseURL + `/api/Orders/ChangeOrderFulfillmentStatus`,
}