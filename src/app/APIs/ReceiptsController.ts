
import { BaseURL } from '../../config';

export const ReceiptsController = {
  GetOrderReceipt: BaseURL + `/api/Receipts/GetOrderReceipt`,
  GetOrderPaymentReceipt: BaseURL + `/api/Receipts/GetOrderPaymentReceipt`,
  SendReceiptEmail: BaseURL + `/api/Receipts/SendReceiptEmail`,
}