import { Component, OnInit, Injector } from '@angular/core';
// Base
import { BaseService } from '../../../../services/base.service';
import { FormGroup, FormControl, AbstractControl, Validators, FormBuilder } from '@angular/forms';
import { DefaultSuperAdmin } from '../../../../../config';
import { Observable } from 'rxjs';
import { takeUntil, map } from 'rxjs/operators';
// APIs
import { AccountController } from '../../../../APIs/AccountController';
import { LookupController } from '../../../../APIs/LookupController';

@Component({
  selector: 'kt-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss']
})
export class ProfileComponent extends BaseService implements OnInit {

  loadingUser: boolean = false;
  defaultSuperAdmin = DefaultSuperAdmin;
  curTab = 'info';
  user: any;
  imageToUpload: any;

  // forms
  infoForm: FormGroup;
  emailForm: FormGroup;
  passwordForm: FormGroup;
  
  constructor(public injector: Injector, private formBuilder: FormBuilder) {
    super(injector);
    this.subheaderService.setSubheaderVars({
      addBtnUrl: null,
      addBtnPermission: [],
      title: this.translate.instant('SUBHEADERS.PROFILE'),
      objectDetails: null
    });
  }

  ngOnInit() {
    this.getUserDetails();

    this.infoForm = this.formBuilder.group({
      firstName: [null, Validators.compose([
        Validators.required, 
        Validators.maxLength(30)])], 
        lastName:  new FormControl(null, [
        Validators.required, 
        Validators.maxLength(30)]),
      address:   new FormControl(null, []),
    });

    this.emailForm = this.formBuilder.group({
      email: new FormControl(null, [
        Validators.required, 				
        Validators.email,
				Validators.minLength(3),
				Validators.maxLength(320)]),
    });

    this.passwordForm = this.formBuilder.group({
      oldPass:  new FormControl(null, [Validators.required]),
      newPass:  new FormControl(null, [
        Validators.required,
        Validators.minLength(3), 
        Validators.maxLength(100)]),
        
      newPass2: new FormControl(null, [Validators.required]),
    });

  }


  passwordConfirming(c: AbstractControl): { invalid: boolean } {
    if (c.get('newPass').value !== c.get('newPass2').value) {
      return {invalid: true};
    }
  }

  getUserDetails() {

    if(this.loggedInUser) {

      this.loadingUser = true;
      const url = AccountController.LoggedInUserProfile + `?userId=${this.loggedInUser.id}`;
      this.httpService.GET(url)
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe(res => {

          if(res.isPassed) {
            this.user = res.data;
            this.authService.updateStoredUserInfo(this.user);
            this.setFormValue();
            this.loadingUser = false;
          } else {
            this.loadingUser = false;
            this.OnIsPassedFalse();
          }

      }, err => { this.loadingUser = false; this.OnExceptionError(); } );

    }

  }

  setFormValue() {

    // infoForm
    this.infoForm.controls["firstName"].patchValue(this.user.firstName);
    this.infoForm.controls["lastName"].patchValue(this.user.lastName);
    this.infoForm.controls["address"].patchValue(this.user.address);

    // emailForm
    this.emailForm.controls["email"].patchValue(this.user.email);
    this._ref.detectChanges();
  }


  submit() {

    if(this.curTab == 'info') {
      const controls = this.infoForm.controls;
      /** check form */
      if (this.infoForm.invalid) {
        Object.keys(controls).forEach(controlName =>
          controls[controlName].markAsTouched()
        );
        return;
      }
      this.updateUserInfo();
    }

    else if(this.curTab == 'password') {

      const controls = this.passwordForm.controls;
      /** check form */
      if (this.passwordForm.invalid) {
        Object.keys(controls).forEach(controlName =>
          controls[controlName].markAsTouched()
        );
        return;
      }

      if(this.passwordForm.value.newPass != this.passwordForm.value.newPass2) {
        this.toastrService.error('New password and confirmation password do not match');
        return;
      }
      this.changePassword();
    }

    else if(this.curTab == 'email') {
      const controls = this.emailForm.controls;
      /** check form */
      if (this.emailForm.invalid) {
        Object.keys(controls).forEach(controlName =>
          controls[controlName].markAsTouched()
        );
        return;
      }
      this.changeEmail();
    }

  }

  async updateUserInfo() {

    this.loading = true;

    this.user.firstName = this.infoForm.value.firstName;
    this.user.lastName = this.infoForm.value.lastName;
    this.user.address = this.infoForm.value.address;

    let location = await this.httpService.GetLocationInfo();

    const body = {
      userDto: this.user,
      locationDto: location
    }


    let formData:FormData = new FormData();
    if(this.imageToUpload) {
      formData.append('file_upload', this.imageToUpload, this.imageToUpload.name);
    }
    formData.append('updateProfileParams', JSON.stringify(body));

    // update profile
    this.httpService.PUT(AccountController.Update_Profile, formData, true)
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(res => {
      if(res.isPassed) {
        this.getUserDetails();
        const msg = "Profile is updated successfully";
        this.OnIsPassedTrue(msg);
      } else {
        this.OnIsPassedFalse(res.message)
      }
    }, err => this.OnExceptionError());

  }

  async changePassword() {

    this.loading = true;

    let location = await this.httpService.GetLocationInfo();

    const body = {
      userId: this.user.id,
      email: this.user.email,
      currentPassword: this.passwordForm.value.oldPass,
      newPassword: this.passwordForm.value.newPass,
      locationDto: location
    };

    this.httpService.PUT(AccountController.ChangePassword, body)
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(res => {

      if(res.isPassed) {

        const msg = "Password is updated successfully";
        this.OnIsPassedTrue(msg);

        this.authService.logout();
        
      } else {
        this.OnIsPassedFalse(res.message)
      }

    }, err => this.OnExceptionError())

  }

  async changeEmail() {

    this.loading = true;

    let location = await this.httpService.GetLocationInfo();

    const body = {
      userId: this.user.id,
      oldEmail: this.user.email,
      newEmail: this.emailForm.value.email,
      locationDto: location
    };

    this.httpService.PUT(AccountController.ChangeEmail, body)
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(res => {

      if(res.isPassed) {
        
        const msg = "Email is updated successfully";
        this.OnIsPassedTrue(msg);

        this.authService.logout();

      } else {
        this.OnIsPassedFalse(res.message)
      }

    }, err => this.OnExceptionError());
  }



  previewImage(e, imageTag) {

    // Check if the image greater than 800K (800000 in bytes)
    if(e.target.files[0].size >= 800000) {
      const msg = this.translate.instant('VALIDATION.MEDIA_SIZE');
      this.toastrService.error(msg);
    } else {

      this.imageToUpload = e.target.files[0];
          
      var reader = new FileReader();
      reader.onloadend = () => {
        imageTag.src = reader.result;
      }
  
      reader.readAsDataURL(this.imageToUpload);
    }

  }


  	/**
	 * Checking control validation
	 *
	 * @param controlName: string => Equals to formControlName
	 * @param validationType: string => Equals to valitors name
	 */
	isControlHasError(controlName: string, validationType: string): boolean {
    let control;

    if(this.curTab == 'info')
      control = this.infoForm.controls[controlName];
    else if(this.curTab == 'password')
      control = this.passwordForm.controls[controlName];
    else if(this.curTab == 'email')
      control = this.emailForm.controls[controlName];
    
		if (!control) {
			return false;
		}

		const result = control.hasError(validationType) && (control.dirty || control.touched);
		// const result = control.hasError(validationType) && (this.loginForm.dirty || this.loginForm.touched);
		return result;
	}

}
