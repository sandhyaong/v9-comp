
import { BaseURL } from '../../config';

export const ContactUsController = {
  GetAllClientMessages: BaseURL + `/api/ContactUs/GetAllClientMessages`,
  CreateClientMessage: BaseURL + `/api/ContactUs/CreateClientMessage`,
  RemoveClientMessage: BaseURL + `/api/ContactUs/RemoveClientMessage`,
  GetAllCompanyMessages: BaseURL + `/api/ContactUs/GetAllCompanyMessages`,
  CreateCompanyMessage: BaseURL + `/api/ContactUs/CreateCompanyMessage`,
  RemoveCompanyMessage: BaseURL + `/api/ContactUs/RemoveCompanyMessage`,
}