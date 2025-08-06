
import { BaseURL } from '../../config';

export const MediaController = {
  GetAllMedia: BaseURL + `/api/Media/GetAllMedia`,
  GetMediaDetails: BaseURL + `/api/Media/GetMediaDetails`,
  CreateMedia: BaseURL + `/api/Media/CreateMedia`,
  UpdateMedia: BaseURL + `/api/Media/UpdateMedia`,
  RemoveMedia: BaseURL + `/api/Media/RemoveMedia`
}