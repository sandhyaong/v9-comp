import { Auditable } from '../common/Auditable';
import { BaseFilter } from '../common/BaseFilter';

export class ArticleDto extends Auditable{
  carnivalPeriodId: number = 0;
  title: string = null;
  message: string = null;
  isActive: boolean = true;
  mainImagePath: string = null;
  articleAttachmentDtos: ArticleAttachmentDto[] = [];
}

export class ArticleAttachmentDto extends Auditable{
  articleId: number = 0;
  attachmentUrl: string = null;
  attachmentSize: number = 0;
  attachmentName: string = null;
  extensionFormat: string = null;
}


export class ArticleFilterDto extends BaseFilter{
  getFromAllPeriods?: boolean = false;
  title?: string = null;
  carnivalPeriodId?: number = null;
}