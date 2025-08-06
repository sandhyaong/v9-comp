import { Component, OnInit, Injector } from '@angular/core';
import { BaseService } from '../../../../../services/base.service';
import { OrderFilterDto, OrderDto } from '../../../../../models/order/Order';
import { OrderStatusEnum } from '../../../../../models/enum/Enums';
import { takeUntil, map } from 'rxjs/operators';
// APIs
import { OrdersController } from '../../../../../APIs/OrdersController';
import { Observable } from 'rxjs';
import { CarnivalPeriodsController } from '../../../../../APIs/CarnivalPeriodsController';

@Component({
  selector: 'kt-orders-list',
  templateUrl: './orders-list.component.html',
  styleUrls: ['./orders-list.component.scss']
})
export class OrdersListComponent extends BaseService implements OnInit {

  clickedRecord: OrderDto;
  clickedRecordId: number;
  singleDeletion: boolean = true;
  carnivalPeriods$: Observable<any[]>;
  orderStatusEnum = OrderStatusEnum;
  newStatus: string = null;
  fileToUpload: File;
  
  constructor(public injector: Injector) {
    super(injector, { dataUrl: OrdersController.GetAllOrders, filterDto: new OrderFilterDto() });

    this.subheaderService.setSubheaderVars({
      addBtnUrl: '/operation/orders/create',
      addBtnPermission: ['SuperAdmin', 'LocalAdmin', 'StandardUser', 'Manager'],
      title: 'Orders',
      objectDetails: null
    });
  }

  ngOnInit() {
    this.loadCarnivalPeriods();
    this.getPage(1);
  }

  loadCarnivalPeriods() {
    this.carnivalPeriods$ = this.httpService.GET(CarnivalPeriodsController.GetAllCarnivalPeriodsAsDrp).pipe(map((res:any)=> res.data));
  }

  delete() {
    if(this.singleDeletion) {
      this.deleteSingle();
    } else {
      // this.deleteRange();
    }
  }

  deleteSingle() {

    if(!this.singleDeletion && !this.clickedRecordId) {
      const msg  = this.translate.instant('VALIDATION.SELECT_ITEM_TO_DELETE');
     this.toastrService.error(msg);
      return;
    }

    const url = OrdersController.RemoveOrder + `?orderId=${this.clickedRecordId}`;
    this.loading = true;
    this.httpService.DELETE(url)
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(res => {
      if(res.isPassed) {
        this.loading = false;
        this.modalService.dismissAll();
        this.getPage(1);
      } else {
        this.modalService.dismissAll();
        this.OnIsPassedFalse(res.message);
      }
    }, err => this.OnExceptionError());

  }

  cancelOrder() {

    if(!this.clickedRecordId) {
      this.toastrService.error('Select order first');
      return;
    }

    const url = OrdersController.CancelOrder + `?orderId=${this.clickedRecordId}`;
    this.loading = true;
    this.httpService.DELETE(url)
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(res => {
      if(res.isPassed) {
        this.loading = false;
        this.modalService.dismissAll();
        this.getPage(1);
      } else {
        this.modalService.dismissAll();
        this.OnIsPassedFalse(res.message);
      }
    }, err => this.OnExceptionError());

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

  changeOrderFulfillmentStatus() {

    if(!this.clickedRecordId) {
      this.toastrService.error('Select order first');
      return;
    }
    if(!this.newStatus) {
      this.toastrService.error('Select order status first');
      return;
    }

    const url = OrdersController.ChangeOrderFulfillmentStatus + `?orderId=${this.clickedRecordId}&fulfillmentStatus=${this.newStatus}`;
    this.loading = true;
    this.httpService.PUT(url)
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(res => {
      if(res.isPassed) {
        this.loading = false;
        this.newStatus = null;
        this.modalService.dismissAll();
        this.getPage(1);
      } else {
        this.modalService.dismissAll();
        this.OnIsPassedFalse(res.message);
      }
    }, err => this.OnExceptionError());

  }


  updateDeliveryNote() {
    
    this.loading = true;

    let formData: FormData = new FormData();
    if (this.fileToUpload) {
      formData.append('file_upload', this.fileToUpload, this.fileToUpload.name);
    }
    formData.append('orderId', JSON.stringify(this.clickedRecord.id));

    this.httpService.PUT(OrdersController.UpdateOrderDeliveryNote, formData, true)
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(res => {
      
      if(res.isPassed) {
        this.OnIsPassedTrue('File is uploaded successfully');
        this.fileToUpload = null;
        this.clickedRecord = null;
        this.modalService.dismissAll();
        this.getPage(1);
      } else {
        this.OnIsPassedFalse(res.message);
      }

    }, err => this.OnExceptionError());

  }


  saveFilesToVariable(event) {

    // Check if the image greater than 800K (800000 in bytes)
    let totalSize = 0;
    for(var file of event.target.files)
      totalSize += file.size;

    if(totalSize >= 8000000) {
      const msg = "Media size must be less than or equal 7M";
      this.toastrService.error(msg);
    } else {

      if (event.target.files && event.target.files[0]) {
        this.fileToUpload = event.target.files[0];
      }

    }
  }

}
