import { Auditable } from '../common/Auditable';
import { BaseFilter } from '../common/BaseFilter';

export class ProductDto extends Auditable{
  stripeSkuId: string = null;
  stripeProductId: string = null;
  carnivalPeriodId: number = 0;
  colorId: number = 0;
  productTypeId: number = 0;
  name: string = null;
  description: string = null;
  price: number = 0;
  gender: string = null;
  vatInclusion: boolean = false;
  isMerchanidise: boolean = false;
  isActive: boolean = true;
  
  productAttachmentDtos: ProductAttachmentDto[] = [];
  productSizeDtos: ProductSizeDto[] = [];
}

export class ProductAttachmentDto extends Auditable{
  productId: number = 0;
  attachmentUrl: string = null;
  attachmentSize: number = 0;
  attachmentName: string = null;
  extensionFormat: string = null;
}
export class ProductSizeDto extends Auditable{
  productId: number = 0;
  sizeId: number = 0;

  // UI
  sizeName: string = null;
}


export class ProductFilterDto extends BaseFilter{
  getFromAllPeriods?: boolean = false;
  name?: string = null;
}