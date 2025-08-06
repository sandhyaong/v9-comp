import { Component, OnInit, Injector, Input } from '@angular/core';
import { BaseService } from '../../../../../services/base.service';
import { CouponCustomerFilterDto } from '../../../../../models/payment/Coupon';
import { takeUntil } from 'rxjs/operators';
// APIs
import { CouponsController } from '../../../../../APIs/CouponsController';

@Component({
  selector: 'kt-coupon-customers',
  templateUrl: './coupon-customers.component.html',
  styleUrls: ['./coupon-details.component.scss']
})
export class CouponCustomersComponent extends BaseService implements OnInit {

  @Input('couponId') couponId: string;
  customers: any[];

  constructor(public injector: Injector) {
    super(injector, { dataUrl: CouponsController.GetCouponCustomers, filterDto: new CouponCustomerFilterDto() });
  }

  ngOnInit() {
    this.filterDto.stripeCouponId = this.couponId;
    this.getPage(1);
  }

}
