import { Auditable } from '../common/Auditable';
import { BaseFilter } from '../common/BaseFilter';

export class OrderPaymentDto extends Auditable{
  orderId: number = 0;
  paymentTypeId: number = 0;
  relatedPaymentId?: number = null;

  balance: number = 0;
  totalDue: number = 0;
  totalPaid: number = 0;
  amount: number = 0;
  receiptNo: string = null;
}


export class OrderPaymentFilterDto extends BaseFilter{
  orderId?: number = null;
  paymentTypeId?: number =null;
}