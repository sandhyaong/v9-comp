import { Component, OnInit, Injector } from '@angular/core';
import { BaseService } from '../../../../../services/base.service';
import { CarnivalPeriodFilterDto } from '../../../../../models/lookup/CarnivalPeriod';
import { CarnivalPeriodsController } from '../../../../../APIs/CarnivalPeriodsController';
import { takeUntil } from 'rxjs/operators';

@Component({
  selector: 'kt-carnival-periods-list',
  templateUrl: './carnival-periods-list.component.html',
  styleUrls: ['./carnival-periods-list.component.scss']
})
export class CarnivalPeriodsListComponent extends BaseService implements OnInit {

  clickedRecordId: number;
  singleDeletion: boolean = true;
  
  constructor(public injector: Injector) {
    super(injector, { dataUrl: CarnivalPeriodsController.GetAllCarnivalPeriods, filterDto: new CarnivalPeriodFilterDto() });
    this.subheaderService.setSubheaderVars({
      addBtnUrl: '/lookups/carnival-periods/create',
      addBtnPermission: ['SuperAdmin', 'LocalAdmin'],
      title: 'Carnival Periods',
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

    const url = CarnivalPeriodsController.RemoveCarnivalPeriod + `?carnivalPeriodId=${this.clickedRecordId}`;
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
    this.httpService.DELETE(CarnivalPeriodsController.RemoveMultipleCarnivalPeriods, this.selectedIds)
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
