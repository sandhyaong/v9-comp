import { Component, OnInit, Injector, ViewChild } from '@angular/core';
import { BaseService } from '../../../../../services/base.service';
import { takeUntil } from 'rxjs/operators';
import { UserComponent } from '../../../../../directives/user/user.component';

// APIs
import { UsersController } from '../../../../../APIs/UsersController';


@Component({
  selector: 'kt-create-update-user',
  templateUrl: './create-update-user.component.html',
  styleUrls: ['./create-update-user.component.scss']
})
export class CreateUpdateUserComponent extends BaseService implements OnInit {

  @ViewChild(UserComponent, {static: false}) userComponent: UserComponent;
  isUpdate: boolean = false;
  userId: number;


  constructor(public injector: Injector) {
    super(injector);

    this.subheaderService.setSubheaderVars({
      addBtnUrl: null,
      addBtnPermission: [],
      title: 'Add new user',
      objectDetails: null
    });

    if (this.router.url.includes('update')) {
      this.isUpdate = true;
      this.activatedRoute.paramMap.subscribe(params => {
        this.userId = Number(params.get('userId')); 
      });
    }

  }

  ngOnInit() {}

  ngAfterViewInit(): void {

  }



  async submitForm() {

    let result = this.userComponent.validate();
    if(!result.isPassed) {
      this.toastrService.error(result.message);
      return;
    }

    this.loading = true;

    if(!this.isUpdate) {

      let formData:FormData = new FormData();

      if(this.userComponent.imageToUpload) {
        formData.append('file_upload', this.userComponent.imageToUpload, this.userComponent.imageToUpload.name);
      }
      formData.append('userDto', JSON.stringify(this.userComponent.userDto));

      // create
      const url = UsersController.CreateUser;
      this.httpService.POST(url, formData, true)
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe(res => {

          if(res.isPassed) {
          
            this.router.navigateByUrl('/security/users');
  
          } else {
            this.OnIsPassedFalse(res.message);
          }

        }, err => this.OnExceptionError());

    } else {

      let location = await this.httpService.GetLocationInfo();

      const body = {
        userDto: this.userComponent.userDto,
        locationDto: location
      }

      let formData:FormData = new FormData();

      if(this.userComponent.imageToUpload) {
        formData.append('file_upload', this.userComponent.imageToUpload, this.userComponent.imageToUpload.name);
      }
      formData.append('updateProfileParams', JSON.stringify(body));

      // update
      this.httpService.PUT(UsersController.UpdateUser, formData, true)
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe(res => {
          if(res.isPassed) {

            this.router.navigateByUrl('/security/users');
  
          } else {
            this.OnIsPassedFalse(res.message);
          }
        }, err => this.OnExceptionError());

    }

  }



}
