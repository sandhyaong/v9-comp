import { Auditable } from '../common/Auditable';
import { BaseFilter } from '../common/BaseFilter';

export class CouponDto extends Auditable {
  stripeCouponId: string = null;
  redeemBy: string = null; // Date after which the coupon can no longer be redeemed.
  percentOff: number = null;
  name: string = null;
  maxRedemptions: number = null;
  livemode: boolean = false;
  timesRedeemed: number = 0; // Number of times this coupon has been applied to a customer.
  durationInMonths: number = null;
  currency: string = null;
  amountOff: number = null;
  duration: string = null;
  valid: boolean = true;

  // Get from UI in cause you pass reedby time
  redeemByTime: string = null;
  
  // users
  forAllActiveUsers: boolean = true;
  couponCustomerDtos: CouponCustomerDto[] = [];
}

export class CouponCustomerDto extends Auditable {
  couponId: number = 0;
  customerId: number = 0;
}


export class CouponFilterDto extends BaseFilter{
  redeemBy: string = null;
  percentOff: number = 0;
  name: string = null;
  maxRedemptions: number = 0;
  livemode: boolean = false;
  timesRedeemed: number = 0;
  durationInMonths: number = 0;
  currency: string = null;
  amountOff: number = 0;
  duration: string = null;
  valid: boolean = true;
}

export class CouponCustomerFilterDto extends BaseFilter{
  stripeCouponId: string = null;
  name: string = null;
  email: string = null;
}

export class CouponSubscriptionFilterDto extends BaseFilter{
  stripeCouponId?: string = null;
  status?: string = null;
}