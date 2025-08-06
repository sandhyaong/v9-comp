import { Component, OnInit, Injector } from '@angular/core';
import { BaseService } from '../../../../../services/base.service';
import { takeUntil } from 'rxjs/operators';
// APIs
import { CouponsController } from '../../../../../APIs/CouponsController';
import { CouponDto } from '../../../../../models/payment/Coupon';

@Component({
  selector: 'kt-coupon-details',
  templateUrl: './coupon-details.component.html',
  styleUrls: ['./coupon-details.component.scss']
})
export class CouponDetailsComponent extends BaseService implements OnInit {

  couponId: string;
  coupon: CouponDto = new CouponDto();

  constructor(public injector: Injector) {
    super(injector);

    this.subheaderService.setSubheaderVars({
      addBtnUrl: null,
      addBtnPermission: [],
      title: 'Coupon details',
      objectDetails: null
    });

    if (this.router.url.includes('details')) {
      this.activatedRoute.paramMap.subscribe(params => {
        this.couponId = params.get('couponId');
        this.loadCouponDetails();
      });
    }

  }

  ngOnInit() {
    
  }

  loadCouponDetails() {

    this.loadingData = true;
    const url = CouponsController.GetCouponInfo + `?couponId=${this.couponId}`;
    this.httpService.GET(url)
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(res => {
      
      if(res.isPassed) {
        this.loadingData = false;
        this.coupon = res.data;
        console.log(this.coupon)
        this._ref.detectChanges();
      } else {
        this.loadingData = false;
        this.OnIsPassedFalse(res.message);
      }

    }, err => this.OnExceptionError());

  }

}
