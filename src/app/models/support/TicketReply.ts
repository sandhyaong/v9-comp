import { Auditable } from '../common/Auditable';
import { BaseFilter } from '../common/BaseFilter';

export class TicketReplyDto extends Auditable {
	ticketId?: number = 0;
	replyInfo?: string = null;
	repliedBySupport?: boolean = false;
	ticketReplyAttachmentDtos: TicketReplyAttachmentDto[] = [];
}

export class TicketReplyDtoFilter extends BaseFilter {
	ticketId?: number = 0;
	replyInfo?: string = null;
	repliedBySupport?: boolean = false;
}

export class TicketReplyAttachmentDto extends Auditable {
  ticketReplyId: number = 0;
  attachmentUrl: string = null;
  attachmentSize: number = 0;
  extensionFormat: string = null;
  attachmentName: string = null;
}