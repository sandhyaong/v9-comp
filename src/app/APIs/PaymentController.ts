import { BaseURL } from '../../config';

export const PaymentController = {
  GetAllUserPaymentMethods: BaseURL + `/api/Payment/GetAllUserPaymentMethods`,
  AddCardToCustomer: BaseURL + `/api/Payment/AddCardToCustomer`,
  RemoveCardFromCustomer: BaseURL + `/api/Payment/RemoveCardFromCustomer`,

  GetAllPaymentHistory: BaseURL + `/api/Payment/GetAllPaymentHistory`,
  PaymentHistoryDetails: BaseURL + `/api/Payment/PaymentHistoryDetails`,

  GetAllInvoices: BaseURL + `/api/Payment/GetAllInvoices`,
  GetInvoiceDetails: BaseURL + `/api/Payment/GetInvoiceDetails`,
}