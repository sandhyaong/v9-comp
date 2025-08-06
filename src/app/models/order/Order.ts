import { Auditable } from '../common/Auditable';
import { BaseFilter } from '../common/BaseFilter';
import { ProductSizeDto } from '../product/Product';

export class OrderDto extends Auditable{
  stripeOrderId: string = null;
  carnivalPeriodId: number = 0;
  revellerId?: number = null;
  couponId?: number = null;

  forReveller: boolean = true;
  name: string = null;
  phone: string = null;
  email: string = null;

  totalPrice: number = 0;
  vat: number = 0;
  totalExcludedVat: number = 0;
  couponDiscount: number = 0;
  net: number = 0;

  deliveryNoteCopyUrl: string = null;
  discount: number = 0;
  discountReason: string = null;
  isOnlineOrder: boolean = false;
  complimentary: boolean = false;

  totalDue: number = 0;
  totalPaid: number = 0;

  note: string = null;
  address: string = null;
  isMerch: boolean = false;
  orderStatusId: number = 0;

  fulfillmentStatus: string = null; // InQueue, Fulfilled 
  signedDate: string = null;

  orderProductDtos: OrderProductDto[] = [];
}

export class OrderProductDto extends Auditable{
  stripeSkuId: string = null;
  stripeOrderItemId: string = null;
  orderId: number = 0;
  revellerId: number = 0;
  productId?: number = null;
  costumeId?: number = null;

  size: string = null;
  status: string = null; // this means plus vat
  lineType: string = null; // front, back, ultra front [displayed as drop down if the gender is female]

  quantity: number = 0;
  unitPrice: number = 0;
  amount: number = 0;
  vatIncluded: boolean = false;
  totalPlusVat: number = 0;
  productType: string = null;

  // UI
  expanded: boolean = false;
  costumeName: string = null;
  revellerName: string = null;
  productName: string = null;
  sizes: ProductSizeDto[] = [];
  defaultProducts: OrderProductDto[] = [];
}


export class OrderFilterDto extends BaseFilter{
  getFromAllPeriods?: boolean = false;
  totalPrice?: number = null;
  orderStatusId?: number = null;
  carnivalPeriodId?: number = null;
  isOnlineOrder?: boolean = null;
  forReveller?: boolean = null;
  hasDeliveryNote?: boolean = null;
}