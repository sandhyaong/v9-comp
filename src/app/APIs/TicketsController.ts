
import { BaseURL } from '../../config';

export const TicketsController = {
  Tickets: BaseURL + `/api/Tickets/GetAllTickets`,
  CreateTicket: BaseURL + `/api/Tickets/CreateTicket`,
  UpdateTicket: BaseURL + `/api/Tickets/UpdateTicket`,
  DeleteTicket: BaseURL + `/api/Tickets/RemoveTicket`,
  DeleteRangeTickets: BaseURL + `/api/Tickets/RemoveMultipleTickets`,
  CreateTicketReply: BaseURL + `/api/Tickets/CreateReply`,
  TicketDetails: BaseURL + `/api/Tickets/GetTicketDetails`,
  GetTicketReplies: BaseURL + `/api/Tickets/GetTicketReplies`,
  CloseTicket: BaseURL + `/api/Tickets/CloseTicket`,
}