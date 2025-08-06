import { Auditable } from '../common/Auditable';
import { BaseFilter } from '../common/BaseFilter';

export class EventDto extends Auditable{
  carnivalPeriodId: number = 0;
  eventCategoryId: number = 0;
  name: string = null;
  description: string = null;
  isActive: boolean = true;
  eventDate: string = null;
  mainImagePath: string = null;

  eventAttachmentDtos: EventAttachmentDto[] = [];
}

export class EventAttachmentDto extends Auditable{
  eventId: number = 0;
  attachmentUrl: string = null;
  attachmentSize: number = 0;
  attachmentName: string = null;
  extensionFormat: string = null;
}


export class EventFilterDto extends BaseFilter{
  getFromAllPeriods?: boolean = false;
  name?: string = null;
  carnivalPeriodId?: number = null;
}