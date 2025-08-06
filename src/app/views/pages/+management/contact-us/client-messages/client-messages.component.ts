import { Component, OnInit, Injector } from '@angular/core';
import { BaseService } from '../../../../../services/base.service';
import { takeUntil, map } from 'rxjs/operators';
// APIs
import { ContactUsController } from '../../../../../APIs/ContactUsController';


@Component({
  selector: 'kt-client-messages',
  templateUrl: './client-messages.component.html',
  styleUrls: ['./client-messages.component.scss']
})
export class ClientMessagesComponent extends BaseService implements OnInit {

  clickedRecord: any;
  clickedRecordId: number;
  singleDeletion: boolean = true;

  constructor(public injector: Injector) {
    super(injector, { dataUrl: ContactUsController.GetAllClientMessages, filterDto: new Object() });

    this.subheaderService.setSubheaderVars({
      addBtnUrl: null,
      addBtnPermission: ['SuperAdmin', 'LocalAdmin'],
      title: 'Client Messages',
      objectDetails: null
    });
  }

  ngOnInit() {

    this.getPage(1);

  }


  delete() {
    if(this.singleDeletion) {
      this.deleteSingle();
    } else {
      this.deleteRange();
    }
  }

  deleteSingle() {

    if(!this.singleDeletion && !this.clickedRecordId) {
      const msg  = this.translate.instant('VALIDATION.SELECT_ITEM_TO_DELETE');
     this.toastrService.error(msg);
      return;
    }

    const url = ContactUsController.RemoveClientMessage + `?clientMessageId=${this.clickedRecordId}`;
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


  deleteRange() {

    if(this.singleDeletion && this.selectedIds.length == 0) {
      const msg  = this.translate.instant('VALIDATION.SELECT_ITEMS_TO_DELETE');
      this.toastrService.error(msg);
      return;
    }

    this.loading = true;
    this.httpService.DELETE(ContactUsController.RemoveClientMessage, this.selectedIds)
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


}
