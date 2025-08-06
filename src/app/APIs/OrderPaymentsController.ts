
import { BaseURL } from '../../config';

export const OrderPaymentsController = {
  GetAllOrderPayments: BaseURL + `/api/OrderPayments/GetAllOrderPayments`,
  CreateOrderPayment: BaseURL + `/api/OrderPayments/CreateOrderPayment`,
  RefundPayment: BaseURL + `/api/OrderPayments/RefundPayment`,
}