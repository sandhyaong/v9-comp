import { Component, OnInit, Injector } from '@angular/core';
import { BaseService } from '../../../../../services/base.service';
import { MessageFilterDto } from '../../../../../models/setting/Message';
import { takeUntil, map } from 'rxjs/operators';
// APIs
import { MessagesController } from '../../../../../APIs/MessagesController';
import { Observable } from 'rxjs';

@Component({
  selector: 'kt-messages-list',
  templateUrl: './messages-list.component.html',
  styleUrls: ['./messages-list.component.scss']
})
export class MessagesListComponent extends BaseService implements OnInit {

  clickedRecord: any;
  actionForAll: boolean = false;
  activeValue: boolean = false;
  clickedRecordId: number;
  singleDeletion: boolean = true;
  carnivalPeriods$: Observable<any[]>;

  constructor(public injector: Injector) {
    super(injector, { dataUrl: MessagesController.GetAllMessages, filterDto: new MessageFilterDto() });

    this.subheaderService.setSubheaderVars({
      addBtnUrl: '/management/messages/create',
      addBtnPermission: ['SuperAdmin', 'LocalAdmin'],
      title: 'Inbox Messages',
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
      // this.deleteRange();
    }
  }

  deleteSingle() {

    if(!this.singleDeletion && !this.clickedRecordId) {
      const msg  = this.translate.instant('VALIDATION.SELECT_ITEM_TO_DELETE');
     this.toastrService.error(msg);
      return;
    }

    const url = MessagesController.RemoveMessage + `?messageId=${this.clickedRecordId}`;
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

}
