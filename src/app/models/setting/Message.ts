import { Auditable } from '../common/Auditable';
import { BaseFilter } from '../common/BaseFilter';

export class MessageDto extends Auditable{
  header: string = null;
  description: string = null;
  toAllUsers: boolean = true;

  userMessageDtos: UserMessageDto[] = [];
}

export class UserMessageDto extends Auditable{
  messageId: number = 0;
  userId: number = 0;
  seen: boolean = false;
}


export class MessageFilterDto extends BaseFilter{
  header?: string = null;
  toAllUsers?: boolean = null;
}