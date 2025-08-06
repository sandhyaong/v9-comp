import { Component, OnInit, Injector } from '@angular/core';
import { BaseService } from '../../../../services/base.service';
import { OrderFilterDto, OrderDto } from '../../../../models/order/Order';
import { OrderStatusEnum } from '../../../../models/enum/Enums';
import { takeUntil, map } from 'rxjs/operators';
// APIs
import { OrdersController } from '../../../../APIs/OrdersController';
import { Observable } from 'rxjs';
import { CarnivalPeriodsController } from '../../../../APIs/CarnivalPeriodsController';

@Component({
  selector: 'kt-fulfillment',
  templateUrl: './fulfillment.component.html',
  styleUrls: ['./fulfillment.component.scss']
})
export class FulfillmentComponent extends BaseService implements OnInit {

  clickedRecord: OrderDto;
  clickedRecordId: number;
  carnivalPeriods$: Observable<any[]>;
  orderStatusEnum = OrderStatusEnum;
  fileToUpload: File;
  newStatus: string = null;

  constructor(public injector: Injector) {
    super(injector, { dataUrl: OrdersController.GetAllOrders, filterDto: new OrderFilterDto() });

    this.subheaderService.setSubheaderVars({
      addBtnUrl: null,
      addBtnPermission: [],
      title: 'Delivery Queue',
      objectDetails: null
    });
  }

  ngOnInit() {
    this.loadCarnivalPeriods();
    this.filterDto.orderStatusId = this.orderStatusEnum.Complete;
    this.filterDto.fulfillmentStatus = 'InQueue';
    this.getPage(1);
  }

  loadCarnivalPeriods() {
    this.carnivalPeriods$ = this.httpService.GET(CarnivalPeriodsController.GetAllCarnivalPeriodsAsDrp).pipe(map((res:any)=> res.data));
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


  submitForm() {
    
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


  clearFilter() {
    if(this.filterDto != null) {

      Object.keys(this.filterDto).forEach(key => {
        if(key != "orderStatusId" && key != "fulfillmentStatus") {
          this.filterDto[key] = null;
        }
      });

      this.currentPage = 1;
      this.getPage(1);

    }
  }


  changeOrderFulfillmentStatus() {

    if(!this.clickedRecordId) {
      this.toastrService.error('Select order first');
      return;
    }
    // if(!this.newStatus) {
    //   this.toastrService.error('Select order status first');
    //   return;
    // }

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

}
