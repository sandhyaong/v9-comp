import { Component, OnInit, Injector } from '@angular/core';
// Base
import { BaseService } from '../../../../services/base.service';
import { FormGroup, FormControl, AbstractControl, Validators, FormBuilder } from '@angular/forms';
import { Observable } from 'rxjs';
import { takeUntil, map } from 'rxjs/operators';
// APIs
import { AccountController } from '../../../../APIs/AccountController';
import { LookupController } from '../../../../APIs/LookupController';

@Component({
  selector: 'kt-update-phone',
  templateUrl: './update-phone.component.html',
  styleUrls: ['./profile.component.scss']
})
export class UpdatePhoneComponent extends BaseService implements OnInit {

  loadingUser: boolean = false;
  codeIsSent: boolean = false;
  user: any;
  // forms
  phoneForm: FormGroup;
  // load Drp
  callingCodes$: Observable<any[]>;
  
  
  constructor(public injector: Injector, private formBuilder: FormBuilder) {
    super(injector);
  }

  ngOnInit() {

    this.phoneForm = this.formBuilder.group({
      callingCode: new FormControl(null, [Validators.required]),
      phone: new FormControl(null, [Validators.required, Validators.minLength(5), Validators.maxLength(15), Validators.pattern("^[0-9]*$")]),
      verificationCode: new FormControl(null, [Validators.required, Validators.minLength(4)]),
    });

    this.loadCountriesCallingCodes();
    this.getUserDetails();
  }

  loadCountriesCallingCodes() {
    this.callingCodes$ = this.httpService.GET(LookupController.CountriesCallingCodesDropDown).pipe(map((res:any) => res.data));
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
            this.phoneForm.controls["phone"].patchValue(this.user.phoneNumber);
            this.phoneForm.controls["callingCode"].patchValue(this.user.callingCode);
            this.loadingUser = false;
            this._ref.detectChanges();
          } else {
            this.loadingUser = false;
            this.OnIsPassedFalse();
          }

      }, err => { this.loadingUser = false; this.OnExceptionError(); } );

    }

  }


  sendPhoneVerificationCode() {

    if (!this.phoneForm.value.callingCode || !this.phoneForm.value.phone) {
      const msg = 'Must select calling code and phone';
     	this.toastrService.error(msg);
			return;
    }

    this.loading = true;

    const phone = this.phoneForm.value.callingCode + this.phoneForm.value.phone;

    this.httpService.POST(AccountController.SendPhoneVerificationCode, phone)
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(res => {
      if(res.isPassed) {

        this.codeIsSent = true;
        const msg = "SMS is sent successfully";
        this.OnIsPassedTrue(msg);
        
      } else {
        this.OnIsPassedFalse(res.message)
      }
    }, err => this.OnExceptionError());

  }

  async updatePhone() {

    if (!this.phoneForm.value.callingCode) {
      const msg = 'Must select calling code';
     	this.toastrService.error(msg);
			return;
    }
    
    const controls = this.phoneForm.controls;
    /** check form */
    if (this.phoneForm.invalid) {
      Object.keys(controls).forEach(controlName =>
        controls[controlName].markAsTouched()
      );
      return;
    }
  
    this.loading = true;

    let location = await this.httpService.GetLocationInfo();

    const body = {
      userId: this.loggedInUser.id,
      newPhone: this.phoneForm.value.phone,
      newCallingCode: this.phoneForm.value.callingCode,
      verificationCode: this.phoneForm.value.verificationCode,
      locationDto: location
    }

    // update phone
    this.httpService.PUT(AccountController.UpdatePhone, body)
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(res => {
      if(res.isPassed) {
        
        this.codeIsSent = false;
        this.authService.updateStoredUserInfo(this.user);
        const msg = "Phone is updated successfully";
        this.user.phoneNumberConfirmed = true;
        this.OnIsPassedTrue(msg);
        
      } else {
        this.OnIsPassedFalse(res.message)
      }
    }, err => this.OnExceptionError());

  }

	isControlHasError(controlName: string, validationType: string): boolean {
    let control = this.phoneForm.controls[controlName];

		if (!control) {
			return false;
		}

		const result = control.hasError(validationType) && (control.dirty || control.touched);
		// const result = control.hasError(validationType) && (this.loginForm.dirty || this.loginForm.touched);
		return result;
	}

}
