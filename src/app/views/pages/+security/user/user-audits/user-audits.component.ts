import { Component, OnInit, Injector, OnDestroy } from '@angular/core';
import { BaseService } from '../../../../../services/base.service';
import { UserDto } from '../../../../../models/security/User';
import { takeUntil } from 'rxjs/operators';
// APIs
import { UsersController } from '../../../../../APIs/UsersController'; 

@Component({
  selector: 'kt-user-audits',
  templateUrl: './user-audits.component.html',
  styleUrls: []
})
export class UserAuditsComponent extends BaseService implements OnInit {

  userId: number;
  userDto: UserDto = new UserDto();
  loadingUser: boolean = false;

  constructor(public injector: Injector) {
    super(injector);

    this.subheaderService.setSubheaderVars({
      addBtnUrl: null,
      addBtnPermission: [],
      title: this.translate.instant('SUBHEADERS.USER_AUDITS'),
      objectDetails: null
    });
  }

  ngOnInit() {

    if (this.router.url.includes('users/audits')) {
      this.activatedRoute.paramMap
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe(params => {
        this.userId = Number(params.get('id'));
        this.getUserDetails(this.userId);
      });
    }

  }


  getUserDetails(userId: number) {
    this.loadingUser = true;
    const companyId = this.loggedInUser && this.loggedInUser.company ? this.loggedInUser.company.id : 0;
    const url = UsersController.GetUser + `?userId=${userId}&companyId=${companyId}`;
    this.httpService.GET(url)
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(res => {
        if(res.isPassed) {
          
          this.userDto = res.data;
          this.loadingUser = false;

          if(this.userDto && this.userDto.firstName && this.userDto.lastName) {

            this.subheaderService.setSubheaderVars({
              addBtnUrl: null,
              addBtnPermission: [],
              title: this.translate.instant('SUBHEADERS.USER_AUDITS'),
              objectDetails: {name: `${this.userDto.firstName} ${this.userDto.lastName}`, logoPath: null}
            });

          } else {
            
            this.subheaderService.setSubheaderVars({
              addBtnUrl: null,
addBtnPermission: [],
              title: this.translate.instant('SUBHEADERS.USER_AUDITS'),
              objectDetails: {name: this.userDto.email, logoPath: null}
            });

          }

          this._ref.detectChanges();

        } else {
          this.OnIsPassedFalse(res.message);
        }
      }, err => this.OnExceptionError());
  }

}
