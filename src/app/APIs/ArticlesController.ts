
import { BaseURL } from '../../config';

export const ArticlesController = {
  GetAllArticles: BaseURL + `/api/Articles/GetAllArticles`,
  GetArticleDetails: BaseURL + `/api/Articles/GetArticleDetails`,
  CreateArticle: BaseURL + `/api/Articles/CreateArticle`,
  UpdateArticle: BaseURL + `/api/Articles/UpdateArticle`,
  RemoveArticle: BaseURL + `/api/Articles/RemoveArticle`
}