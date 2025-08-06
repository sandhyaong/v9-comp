import { Component, OnInit, Injector } from '@angular/core';
import { BaseService } from '../../../../../services/base.service';
import { OrderDto } from '../../../../../models/order/Order';
import { takeUntil } from 'rxjs/operators';
// APIs
import { ReceiptsController } from '../../../../../APIs/ReceiptsController';
import { PaymentTypeEnum } from '../../../../../models/enum/Enums';

@Component({
  selector: 'kt-order-details',
  templateUrl: './order-details.component.html',
  styleUrls: ['./order-details.component.scss']
})
export class OrderDetailsComponent extends BaseService implements OnInit {

  orderId: number;
  loadingReceipt: boolean = false;
  orderDto: OrderDto = new OrderDto();
  receiptDto: any;
  paymentTypeEnum = PaymentTypeEnum;
  error: string = null;
  grouped: any[] = [];

  constructor(public injector: Injector) {
    super(injector);

    if (this.router.url.includes('details')) {
      this.activatedRoute.paramMap.subscribe(params => {
        this.orderId = Number(params.get('orderId'));
        this.loadDataById(this.orderId);
      });

      this.subheaderService.setSubheaderVars({
        addBtnUrl: null,
        addBtnPermission: [],
        title: `Order Details`,
        objectDetails: null
      });

    }

  }

  ngOnInit() {
  }


  loadDataById(id: number) {
    this.loadingReceipt = true;
    const url = ReceiptsController.GetOrderReceipt + `?orderId=${id}`;
    
    this.httpService.GET(url)
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe(res => {
        if (res.isPassed) {
          this.receiptDto = res.data.recipt;
          this.loadingReceipt = false;
          this.grouped = this.groupBy(this.receiptDto.receiptItemDtos, 'costumeName');
        } else {
          this.OnIsPassedFalse(res.message);
          this.loadingReceipt = false;
          this.error = res.message;
        }
      }, err => this.OnExceptionError());

  }
}
