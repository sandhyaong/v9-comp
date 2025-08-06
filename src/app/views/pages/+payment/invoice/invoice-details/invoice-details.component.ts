import { Component, OnInit, Injector } from '@angular/core';
import { BaseService } from '../../../../../services/base.service';
import { takeUntil } from 'rxjs/operators';
// APIs
import { PaymentController } from '../../../../../APIs/PaymentController';

@Component({
  selector: 'kt-invoice-details',
  templateUrl: './invoice-details.component.html',
  styleUrls: ['./invoice-details.component.scss']
})
export class InvoiceDetailsComponent extends BaseService implements OnInit {

  companyId: number;
  invoiceId: string;
  invoice: any;

  constructor(public injector: Injector) {
    super(injector);

    this.subheaderService.setSubheaderVars({
      addBtnUrl: null,
      addBtnPermission: [],
      title: 'Invoice details',
      objectDetails: null
    });

    if (this.router.url.includes('details')) {
      this.activatedRoute.paramMap.subscribe(params => {
        this.invoiceId = params.get('invoiceId');
        this.loadInvoiceDetails();
      });
    }

  }

  ngOnInit() {
    
  }

  loadInvoiceDetails() {

    this.loadingData = true;
    const url = PaymentController.GetInvoiceDetails + `?invoiceId=${this.invoiceId}`;
    this.httpService.GET(url)
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(res => {
      
      if(res.isPassed) {
        this.loadingData = false;
        this.invoice = res.data;
        console.log(this.invoice)
        this._ref.detectChanges();
      } else {
        this.loadingData = false;
        this.OnIsPassedFalse(res.message);
      }

    }, err => this.OnExceptionError());

  }

}
