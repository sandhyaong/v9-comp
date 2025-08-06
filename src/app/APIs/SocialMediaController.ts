
import { BaseURL } from '../../config';

export const SocialMediaController = {
  GetAllSocialMedia: BaseURL + `/api/SocialMedia/GetAllSocialMedia`,
  CreateSocialMedia: BaseURL + `/api/SocialMedia/CreateSocialMedia`,
  UpdateSocialMedia: BaseURL + `/api/SocialMedia/UpdateSocialMedia`,
  RemoveSocialMedia: BaseURL + `/api/SocialMedia/RemoveSocialMedia`,
  RemoveMultipleSocialMedia: BaseURL + `/api/SocialMedia/RemoveMultipleSocialMedia`
}