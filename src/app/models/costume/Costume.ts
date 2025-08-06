import { Auditable } from '../common/Auditable';
import { BaseFilter } from '../common/BaseFilter';
import { ProductAttachmentDto, ProductSizeDto } from '../product/Product';

export class CostumeDto extends Auditable{
  stripeSkuId: string = null;
  stripeProductId: string = null;
  carnivalPeriodId: number = 0;
  name: string = null;
  description: string = null;
  gender: string = null;
  price: number = 0;
  isActive: boolean = true;
  vatInclusion: boolean = false;
  sectionId: number = 0;
  showPrice: boolean = false;
  applyMinPayment: boolean = false;
  minPaymentValue: number = 0;
  lineType: string = null;
  outOfStock: boolean = false;
  url: string = null;
  
  costumeAttachmentDtos: CostumeAttachmentDto[] = [];
  costumeProductDtos: CostumeProductDto[] = [];
}

export class CostumeAttachmentDto extends Auditable{
  costumeId: number = 0;
  attachmentUrl: string = null;
  attachmentSize: number = 0;
  attachmentName: string = null;
  extensionFormat: string = null;
}

export class CostumeProductDto extends Auditable{
  costumeId: number = 0;
  productId: number = 0;
  type: string = 'Default';

  // UI
  productName: string = null;
  productPrice: number = null;
  productProductAttachments: ProductAttachmentDto[] = [];
  productProductSizes: ProductSizeDto[] = [];
}


export class CostumeFilterDto extends BaseFilter{
  getFromAllPeriods?: boolean = false;
  name?: string = null;
  gender?: string = null;
  carnivalPeriodId?: number = null;
}