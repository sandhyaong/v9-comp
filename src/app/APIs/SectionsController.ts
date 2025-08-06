
import { BaseURL } from '../../config';

export const SectionsController = {
  GetAllSections: BaseURL + `/api/Sections/GetAllSections`,
  GetSectionDetails: BaseURL + `/api/Sections/GetSectionDetails`,
  CreateSection: BaseURL + `/api/Sections/CreateSection`,
  UpdateSection: BaseURL + `/api/Sections/UpdateSection`,
  RemoveSection: BaseURL + `/api/Sections/RemoveSection`,
  DuplicateSection: BaseURL + `/api/Sections/DuplicateSection`,
}