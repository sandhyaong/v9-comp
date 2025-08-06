import { Component, OnInit, Injector } from '@angular/core';
import { BaseService } from '../../../../../services/base.service';
import { EventFilterDto } from '../../../../../models/setting/Event';
import { takeUntil, map } from 'rxjs/operators';
// APIs
import { EventsController } from '../../../../../APIs/EventsController';
import { CarnivalPeriodsController } from '../../../../../APIs/CarnivalPeriodsController';
import { Observable } from 'rxjs';

@Component({
  selector: 'kt-event-list',
  templateUrl: './event-list.component.html',
  styleUrls: ['./event-list.component.scss']
})
export class EventListComponent extends BaseService implements OnInit {

  clickedRecord: any;
  actionForAll: boolean = false;
  activeValue: boolean = false;
  clickedRecordId: number;
  singleDeletion: boolean = true;
  carnivalPeriods$: Observable<any[]>;

  constructor(public injector: Injector) {
    super(injector, { dataUrl: EventsController.GetAllEvents, filterDto: new EventFilterDto() });

    this.subheaderService.setSubheaderVars({
      addBtnUrl: '/management/events/create',
      addBtnPermission: ['SuperAdmin', 'LocalAdmin'],
      title: 'Events',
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

  setActivateType(actionForAll: boolean, active) {
    this.actionForAll = actionForAll;
    this.activeValue = active;
  }

  async changeActiveTo() {

    this.loading = true;

    let location = await this.httpService.GetLocationInfo();

    let ids: number[] = this.actionForAll ? this.selectedIds : [this.clickedRecord.id];

    const body = {
      userIds: ids,
      active: this.activeValue,
      locationDto: location
    }

    this.httpService.PUT(EventsController.RemoveEvent, body)
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(res => {
      if(res.isPassed) {
        this.modalService.dismissAll();
        this.selectedIds = [];
        this.checkAll = false;
        this.OnIsPassedTrue(`Event is ${this.activeValue ? "activated" : "deactivated"} successfully`);
        this.getPage(1);
      } else {
        this.OnIsPassedFalse(res.message);
      }
    }, err => this.OnExceptionError());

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

    const url = EventsController.RemoveEvent + `?eventId=${this.clickedRecordId}`;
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
