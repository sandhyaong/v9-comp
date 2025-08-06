import { Component, OnInit, Injector, Input } from '@angular/core';
import { BaseService } from '../../../../../services/base.service';
import { UserTransactionTypesEnum } from '../../../../../models/enum/Enums';
import { UserTarnsactionFilterDto } from '../../../../../models/security/UserTransaction';
// APIs
import { AccountController } from '../../../../../APIs/AccountController';

@Component({
  selector: 'kt-user-activities',
  templateUrl: './user-activities.component.html',
  styleUrls: ['./user-activities.component.scss']
})
export class UserActivitiesComponent extends BaseService implements OnInit {

  @Input() userId: number;

  clickedRecord: any;
  userTransactionTypesEnum = UserTransactionTypesEnum;
  
  constructor(public injector: Injector) {
    super(injector, { dataUrl: AccountController.UserActivities, filterDto: new UserTarnsactionFilterDto() });

    this.subheaderService.setSubheaderVars({
      addBtnUrl: null,
      addBtnPermission: [],
      title: 'Your activity logs',
      objectDetails: null
    });

  }

  ngOnInit() {

    if (this.loggedInUser) {
      this.filterDto.userId = this.loggedInUser.id;
      this.getPage(1);
    }

  }


  getTranactionType(typeId: number) : string {

    let type: string = null;

    if(typeId == UserTransactionTypesEnum.Login) {
      type = "Login";
    }
    else if(typeId == UserTransactionTypesEnum.Logout) {
      type = "Logout";
    }
    else if(typeId == UserTransactionTypesEnum.ForgetPassword) {
      type = "Forget Password";
    }
    else if(typeId == UserTransactionTypesEnum.ResetPassword) {
      type = "Reset Password";
    }
    else if(typeId == UserTransactionTypesEnum.AccountLock) {
      type = "Account Lock";
    }
    else if(typeId == UserTransactionTypesEnum.EmailChanging) {
      type = "Email Changed";
    }
    else if(typeId == UserTransactionTypesEnum.PasswordChanging) {
      type = "Password Changed";
    }
    else if(typeId == UserTransactionTypesEnum.PhoneChanging) {
      type = "Phone Changed";
    }
    else if(typeId == UserTransactionTypesEnum.NameChanging) {
      type = "Name Changed";
    }
    else if(typeId == UserTransactionTypesEnum.IsActiveChanging) {
      type = "Account Active Changed";
    }
    else if(typeId == UserTransactionTypesEnum.AddressChanging) {
      type = "Address Changed";
    }

    return type;

  }

}
