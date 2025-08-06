import { Component, OnInit, Injector } from '@angular/core';
import { BaseService } from '../../../../services/base.service';
import { OrderFilterDto, OrderDto } from '../../../../models/order/Order';
import { OrderStatusEnum } from '../../../../models/enum/Enums';
import { takeUntil, map } from 'rxjs/operators';
// APIs
import { OrdersController } from '../../../../APIs/OrdersController';
import { Observable } from 'rxjs';
import { CarnivalPeriodsController } from '../../../../APIs/CarnivalPeriodsController';
import * as JSZip from 'jszip';
import * as JSZipUtils from 'jszip-utils';
import * as FileSaver from 'file-saver';

@Component({
  selector: 'kt-delivery-notes',
  templateUrl: './delivery-notes.component.html',
  styleUrls: ['./delivery-notes.component.scss']
})
export class DeliveryNotesComponent extends BaseService implements OnInit {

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
      title: 'Delivery Notes',
      objectDetails: null
    });
  }

  ngOnInit() {
    this.loadCarnivalPeriods();
    this.filterDto.orderStatusId = this.orderStatusEnum.Complete;
    this.filterDto.fulfillmentStatus = 'Signed';
    this.getPage(1);
  }

  loadCarnivalPeriods() {
    this.carnivalPeriods$ = this.httpService.GET(CarnivalPeriodsController.GetAllCarnivalPeriodsAsDrp).pipe(map((res:any) => res.data));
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

  downloadList() {
    var zip = new JSZip();
    var count = 0;
    var urls = this.data.filter(x => this.selectedIds.includes(x.id)).map(x => x.deliveryNoteCopyUrl);

    urls.forEach((url) => {
      // loading a file and add it in a zip file
      JSZipUtils.getBinaryContent(url, function (err, data) {
        if(err) {
          throw err; // or handle the error
        }
        var name = url.substr(url.lastIndexOf('\\') + 1);
        zip.file(name, data, {binary:true});
        count++;
        if (count == urls.length) {
          zip.generateAsync({ type: 'blob' }).then((content) => {
            FileSaver.saveAs(content, 'delivery-notes.zip');
          });
        }
      });
    });
  }

}
