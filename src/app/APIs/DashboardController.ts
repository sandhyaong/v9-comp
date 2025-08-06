import { BaseURL } from '../../config';

export const DashboardController = {
  GetCardNumbers: BaseURL + `/api/Dashboard/GetCardNumbers`,
  GetTrendingCostumes: BaseURL + `/api/Dashboard/GetTrendingCostumes`,
  GetSectionsStats: BaseURL + `/api/Dashboard/GetSectionsStats`,
  GetBestSellingCostumes: BaseURL + `/api/Dashboard/GetBestSellingCostumes`,
  GetDailyOrdersCosts: BaseURL + `/api/Dashboard/GetDailyOrdersCosts`,
  GetDailyOrders: BaseURL + `/api/Dashboard/GetDailyOrders`,
}