import { Auditable } from '../common/Auditable';

export class ReceiptDto extends Auditable {
  orderId: number = null;
  orderPaymentId: number = null;

  revellerReferenceNumber: string = null;
  revellerName: string = null;
  revellerSizes: string = null;
  receiptDate: string = null;
  receiptNo: string = null;
  subTotal: number = null;
  taxPercentage: number = null;
  taxValue: number = null;
  discountPercentage: number = null;
  discountValue: number = null;
  total: number = null;
  paidAmount: number = null;
  balanceDue: number = null;
  processingFee: number = null;

  receiptItemDtos: ReceiptItemDto[] = [];
}

export class ReceiptItemDto extends Auditable {
  receiptId: number = 0;

  description: string = null;
  lineType: string = null;
  isCostume: boolean = null;
  productName: string = null;
  costumeName: string = null;
  itemType: string = null;
  quantity: number = 0;
  amount: number = 0;
  productType: string = null;
  revellerName: string = null;
}