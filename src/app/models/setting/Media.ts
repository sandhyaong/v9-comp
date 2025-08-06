import { Auditable } from '../common/Auditable';
import { BaseFilter } from '../common/BaseFilter';

export class MediaDto extends Auditable{
  carnivalPeriodId: number = 0;
  name: string = null;
  description: string = null;
  embeddedUrl: boolean = false;
  url: string = null;
  type: string = null;  // Music, Video, Image 
  isActive: boolean = true;

  mediaAttachmentDtos: MediaAttachmentDto[] = [];
}

export class MediaAttachmentDto extends Auditable{
  mediaId: number = 0;
  attachmentUrl: string = null;
  attachmentSize: number = 0;
  attachmentName: string = null;
  extensionFormat: string = null;
}


export class MediaFilterDto extends BaseFilter{
  getFromAllPeriods?: boolean = false;
  name?: string = null;
  carnivalPeriodId?: number = null;
}