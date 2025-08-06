import { Component, OnInit, Injector, Input } from '@angular/core';
import { BaseService } from '../../../../../services/base.service';
import { UserRoleHistoryFilterDto } from '../../../../../models/security/UserRoleHistory';
// APIs
import { UsersController } from '../../../../../APIs/UsersController';


@Component({
  selector: 'kt-user-role-history',
  templateUrl: './user-role-history.component.html',
  styleUrls: []
})
export class UserRoleHistoryComponent extends BaseService implements OnInit {

  @Input() userId: number;

  clickedRecord: any;
  
  constructor(public injector: Injector) {
    super(injector, { dataUrl: UsersController.UserRoleHistory, filterDto: new UserRoleHistoryFilterDto() });
  }

  ngOnInit() {

    if (this.userId) {
      this.filterDto.userId = Number(this.userId);
      this.dataUrl = UsersController.UserRoleHistory;
    }

    this.getPage(1);
  }


}
