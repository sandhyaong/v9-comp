import { Auditable } from '../common/Auditable';
import { BaseFilter } from '../common/BaseFilter';

export class TicketDto extends Auditable {
	ticketInfo: string = null;
	ticketTypeId: number = null;
	refNumber: string = null;
	ticketAttachmentDtos: TicketAttachmentDto[] = [];
}

export class TicketDtoFilter extends BaseFilter {
	ticketTypeId?: number = null;
	ticketStatusId?: number = null;
	refNumber: string = null;
}

export class TicketAttachmentDto extends Auditable {
  ticketId: number = 0;
  attachmentUrl: string = null;
  attachmentSize: number = 0;
  extensionFormat: string = null;
  attachmentName: string = null;
}
