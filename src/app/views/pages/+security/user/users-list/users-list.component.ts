import { Component, OnInit, Injector } from '@angular/core';
import { BaseService } from '../../../../../services/base.service';
import { UserFilterDto } from '../../../../../models/security/User';
import { ApplicationRolesEnum } from '../../../../../models/enum/Enums';
import { takeUntil } from 'rxjs/operators';
// APIs
import { UsersController } from '../../../../../APIs/UsersController';

@Component({
  selector: 'kt-users-list',
  templateUrl: './users-list.component.html',
  styleUrls: ['./users-list.component.scss']
})
export class UsersListComponent extends BaseService implements OnInit {
  
  clickedRecord: any;
  loading: boolean = false;
  applicationRolesEnum = ApplicationRolesEnum;

  actionForAll: boolean = false;
  activeValue: boolean = false;

  constructor(public injector: Injector) {
    super(injector, { dataUrl: UsersController.Users, filterDto: new UserFilterDto() });

    this.subheaderService.setSubheaderVars({
      addBtnUrl: '/security/users/create',
      addBtnPermission: ['SuperAdmin', 'LocalAdmin'],
      title: this.translate.instant('SUBHEADERS.USERS'),
      objectDetails: null
    });
  }

  ngOnInit() {

    this.getPage(1);

  }

  
  setActivateType(actionForAll: boolean, active) {
    this.actionForAll = actionForAll;
    this.activeValue = active;
  }

  async changeUserActiveTo() {

    this.loading = true;

    let location = await this.httpService.GetLocationInfo();

    let ids: number[] = this.actionForAll ? this.selectedIds : [this.clickedRecord.id];

    const body = {
      userIds: ids,
      active: this.activeValue,
      locationDto: location
    }

    this.httpService.PUT(UsersController.ChangeUserActive, body)
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(res => {
      if(res.isPassed) {
        this.modalService.dismissAll();
        this.selectedIds = [];
        this.checkAll = false;
        this.OnIsPassedTrue(`User is ${this.activeValue ? "activated" : "deactivated"} successfully`);
        this.getPage(1);
      } else {
        this.OnIsPassedFalse(res.message);
      }
    }, err => this.OnExceptionError());

  }
}
