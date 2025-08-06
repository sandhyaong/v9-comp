
import { BaseURL } from '../../config';

export const SectionCategoriesController = {
  GetAllSectionCategories: BaseURL + `/api/SectionCategories/GetAllSectionCategories`,
  GetAllSectionCategoriesAsDrp: BaseURL + `/api/SectionCategories/GetAllSectionCategoriesAsDrp`,
  CreateSectionCategory: BaseURL + `/api/SectionCategories/CreateSectionCategory`,
  UpdateSectionCategory: BaseURL + `/api/SectionCategories/UpdateSectionCategory`,
  RemoveSectionCategory: BaseURL + `/api/SectionCategories/RemoveSectionCategory`,
  RemoveMultipleSectionCategories: BaseURL + `/api/SectionCategories/RemoveMultipleSectionCategories`
}