import { Component, OnInit, Injector } from '@angular/core';
import { BaseService } from '../../../../../services/base.service';
import { OrderDto } from '../../../../../models/order/Order';
import { OrderPaymentDto, OrderPaymentFilterDto } from '../../../../../models/order/OrderPayment';
import { OrderStatusEnum, PaymentTypeEnum } from '../../../../../models/enum/Enums';
import { takeUntil, map } from 'rxjs/operators';
// APIs
import { OrdersController } from '../../../../../APIs/OrdersController';
import { OrderPaymentsController } from '../../../../../APIs/OrderPaymentsController';
import { Observable } from 'rxjs';

@Component({
  selector: 'kt-order-payment',
  templateUrl: './order-payment.component.html',
  styleUrls: ['./order-payment.component.scss']
})
export class OrderPaymentComponent extends BaseService implements OnInit {

  clickedRecord: OrderPaymentDto;
  carnivalPeriods$: Observable<any[]>;
  orderStatusEnum = OrderStatusEnum;
  paymentTypeEnum = PaymentTypeEnum;
  orderPaymentDto: OrderPaymentDto = new OrderPaymentDto();
  orderDto: OrderDto = new OrderDto();
  orderId: number;
  loadingOrder: boolean = false;

  // Add payment
  paymentTypeId: number = null;
  paymentAmount: number = null;
  // Refund payment
  paymentTypeId_r: number = null;
  paymentAmount_r: number = null;
  
  constructor(public injector: Injector) {
    super(injector, { dataUrl: OrderPaymentsController.GetAllOrderPayments, filterDto: new OrderPaymentFilterDto() });

    this.subheaderService.setSubheaderVars({
      addBtnUrl: null,
      addBtnPermission: ['SuperAdmin', 'LocalAdmin'],
      title: 'Order Payments',
      objectDetails: null
    });

    if (this.router.url.includes('payments')) {
      this.activatedRoute.paramMap.subscribe(params => {
        this.orderId = Number(params.get('orderId'));
        this.loadOrderById(this.orderId);
      });
    }

  }

  ngOnInit() {
    this.filterDto.orderId = this.orderId;
    this.getPage(1);
  }

  loadOrderById(id: number) {
    this.loadingOrder = true;
    const url = OrdersController.GetOrderDetails + `?orderId=${id}`;
    this.httpService.GET(url)
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(res => {
        if(res.isPassed) {
          this.orderDto = res.data;
          this.loadingOrder = false;
        } else {
          this.OnIsPassedFalse(res.message);
        }
      }, err => this.OnExceptionError());

  }


  refundPayment() {

    if(!this.clickedRecord) {
      this.toastrService.error('Select a valid payment first');
      return;
    }
    if(!this.paymentTypeId_r) {
      this.toastrService.error('Choose payment method first');
      return;
    }
    if(!this.paymentAmount_r || this.paymentAmount_r <= 0) {
      this.toastrService.error('Payment amount should be greater than zero');
      return;
    }
    if(this.paymentAmount_r > this.clickedRecord.amount) {
      this.toastrService.error('You can\'t refund payment greater than what is aleardy paid');
      return;
    }

    this.loading = true;
    this.orderPaymentDto.amount = this.paymentAmount_r;
    this.orderPaymentDto.paymentTypeId = this.paymentTypeId_r;
    this.orderPaymentDto.relatedPaymentId = this.clickedRecord.id;
    this.orderPaymentDto.orderId = this.orderId;

    const url = OrderPaymentsController.RefundPayment;
    this.loading = true;
    this.httpService.POST(url, this.orderPaymentDto)
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(res => {
      if(res.isPassed) {
        this.paymentTypeId_r = null;
        this.paymentAmount_r = null;
        this.loading = false;
        this.OnIsPassedTrue('Transaction is added successfully');
        this.modalService.dismissAll();
        this.loadOrderById(this.orderId);
        this.getPage(1);
      } else {
        this.modalService.dismissAll();
        this.OnIsPassedFalse(res.message);
      }
    }, err => this.OnExceptionError());

  }

  openRefundModal(payment: OrderPaymentDto, type: string = 'refund') {
    this.paymentTypeId_r = type == 'refund' ? this.paymentTypeEnum.Refund : this.paymentTypeEnum.Reverse; 
    this.clickedRecord = payment;
  }

  getOrderStatusClass(statusId: number): string {
    let result: string = 'info';
    switch(statusId) {
      case this.orderStatusEnum.Complete:
        result = 'success';
        break;
      case this.orderStatusEnum.InComplete:
        result = 'danger';
        break;
      case this.orderStatusEnum.Pending:
        result = 'info';
        break;
      case this.orderStatusEnum.Canceled:
        result = 'warning';
        break;
      default:
        result = 'info';
        break;
    }
      
    return result;
  }

  addPayment() {
    if(!this.paymentTypeId) {
      this.toastrService.error('Choose payment method first');
      return;
    }
    if(!this.paymentAmount || this.paymentAmount <= 0) {
      this.toastrService.error('Payment amount should be greater than zero');
      return;
    }

    this.loading = true;
    this.orderPaymentDto.amount = this.paymentAmount;
    this.orderPaymentDto.paymentTypeId = this.paymentTypeId;
    this.orderPaymentDto.orderId = this.orderId;
    
    this.httpService.POST(OrderPaymentsController.CreateOrderPayment, this.orderPaymentDto)
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe(res => {
        
        if(res.isPassed) {
          this.paymentTypeId = null;
          this.paymentAmount = null;
          this.OnIsPassedTrue('Transaction is added successfully');

          if(this.data.length == 0) {
           this.router.navigate([`/operation/receipt/${this.orderId}/order`], {queryParams: {firstPayment: true}});
          }
          else {
            this.loadOrderById(this.orderId);
            this.getPage(1);
          }

        } else {
          this.OnIsPassedFalse(res.message);
        }

      }, err => this.OnExceptionError());

  }

}
