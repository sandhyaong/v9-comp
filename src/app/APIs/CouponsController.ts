import { BaseURL } from '../../config';

export const CouponsController = {
  GetAllCoupons: BaseURL + `/api/Coupons/GetAllCoupons`,
  GetCouponForUpdating: BaseURL + `/api/Coupons/GetCouponForUpdating`,
  GetCouponInfo: BaseURL + `/api/Coupons/GetCouponInfo`,
  GetCouponCustomers: BaseURL + `/api/Coupons/GetCouponCustomers`,
  GetCouponSubscriptions: BaseURL + `/api/Coupons/GetCouponSubscriptions`,
  CreateCoupon: BaseURL + `/api/Coupons/CreateCoupon`,
  UpdateCoupon: BaseURL + `/api/Coupons/UpdateCoupon`,
  DeleteCoupon: BaseURL + `/api/Coupons/DeleteCoupon`,
  ValidateCoupon: BaseURL + `/api/Coupons/ValidateCoupon`
}