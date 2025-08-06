import { Component, OnInit, Injector, OnDestroy, Input } from '@angular/core';
import { BaseService } from '../../../../../services/base.service';
import { UserTransactionTypesEnum } from '../../../../../models/enum/Enums';
import { UserTarnsactionFilterDto } from '../../../../../models/security/UserTransaction';
import { Subscription } from 'rxjs';
// APIs
import { AccountController } from '../../../../../APIs/AccountController';

@Component({
  selector: 'kt-user-transactions',
  templateUrl: './user-transactions.component.html',
  styleUrls: []
})
export class UserTransactionsComponent extends BaseService implements OnInit {

  @Input() userId: number;

  clickedRecord: any;
  userTransactionTypesEnum = UserTransactionTypesEnum;
  
  constructor(public injector: Injector) {
    super(injector, { dataUrl: AccountController.UserTransactions_Account, filterDto: new UserTarnsactionFilterDto() });
  }

  ngOnInit() {

    if (this.userId) {
      this.filterDto.userId = Number(this.userId);
      this.dataUrl = AccountController.UserTransactions_Account;
    }

    this.getPage(1);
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
