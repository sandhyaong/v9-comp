import { Component, OnInit, Injector } from '@angular/core';
import { BaseService } from '../../../../../services/base.service';
import { takeUntil } from 'rxjs/operators';
// APIs
import { PaymentController } from '../../../../../APIs/PaymentController';

@Component({
  selector: 'kt-payment-details',
  templateUrl: './payment-details.component.html',
  styleUrls: ['./payment-details.component.scss']
})
export class PaymentDetailsComponent extends BaseService implements OnInit {

  companyId: number;
  paymentId: string;
  payment: any;

  constructor(public injector: Injector) {
    super(injector);

    this.subheaderService.setSubheaderVars({
      addBtnUrl: null,
      addBtnPermission: [],
      title: 'Payment details',
      objectDetails: null
    });

    if (this.router.url.includes('details')) {
      this.activatedRoute.paramMap.subscribe(params => {
        this.paymentId = params.get('paymentId');
        this.loadPaymentDetails();
      });
    }

  }

  ngOnInit() {
    
  }

  loadPaymentDetails() {

    this.loadingData = true;
    const url = PaymentController.PaymentHistoryDetails + `?chargeId=${this.paymentId}`;
    this.httpService.GET(url)
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(res => {
      
      if(res.isPassed) {
        this.loadingData = false;
        this.payment = res.data;
        this._ref.detectChanges();
      } else {
        this.loadingData = false;
        this.OnIsPassedFalse(res.message);
      }

    }, err => this.OnExceptionError());

  }

}
