import { Auditable } from '../common/Auditable';
import { BaseFilter } from '../common/BaseFilter';

export class SectionDto extends Auditable{
  carnivalPeriodId: number = 0;
  sectionCategoryId: number = 0;
  name: string = null;
  description: string = null;
  total: number = 0;
  isActive: boolean = true;
  gender: string = null;
  frontLine: number = 0;
  ultraFrontLine: number = 0;
  backLine: number = 0;
  showPrice: boolean = false;
  applyMinPayment: boolean = false;
  minPaymentValue: number = 0;
  sectionCategoryValue: string = null;
  isFeatured: boolean = false;

  totalRegistred: number = 0;
  frontLineRegistred: number = 0;
  ultraFrontLineRegistred: number = 0;
  backLineRegistred: number = 0;

  order: number = 0;
  featuredOrder: number = 0;
  
  sectionAttachmentDtos: SectionAttachmentDto[] = [];

  // UI
  swapOrders: boolean = false;
}

export class SectionAttachmentDto extends Auditable{
  sectionId: number = 0;
  attachmentUrl: string = null;
  attachmentSize: number = 0;
  attachmentName: string = null;
  extensionFormat: string = null;
}


export class SectionFilterDto extends BaseFilter{
  getFromAllPeriods?: boolean = false;
  name?: string = null;
  isFeatured?: boolean = null;
  gender?: string = null;
  carnivalPeriodId?: number = null;
}