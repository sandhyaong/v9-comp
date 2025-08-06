import { Component, OnInit, Injector } from '@angular/core';
// Base
import { BaseService } from '../../../../services/base.service';
import { FormGroup, FormControl, AbstractControl, Validators, FormBuilder } from '@angular/forms';
import { DefaultSuperAdmin } from '../../../../../config';
import { takeUntil, map } from 'rxjs/operators';
// APIs
import { AccountController } from '../../../../APIs/AccountController';
import { RecoveryCodesController } from '../../../../APIs/RecoveryCodesController';
import { Observable } from 'rxjs';


@Component({
  selector: 'kt-recovery-codes',
  templateUrl: './recovery-codes.component.html',
  styleUrls: ['./recovery-codes.component.scss']
})
export class RecoveryCodesComponent extends BaseService implements OnInit {

  // two factr
  verifyPassForm: FormGroup;
  factorAuathForm: FormGroup;
  userSetting: any;
  loadingSetting: boolean = false;
  passwordVerified: boolean = false;
  loadingCodes: boolean = false;
  recoveryCodeDtos: any[];

  constructor(private formBuilder: FormBuilder, public injector: Injector) {
    super(injector);
  }


  ngOnInit() {

    this.getUserSettings();
    this.getCurrentRecoveryCodes();
    
    this.verifyPassForm = this.formBuilder.group({
      password: new FormControl(null, [ Validators.required])
    });

    this.factorAuathForm = this.formBuilder.group({
      allow2Fa: new FormControl(false, [ Validators.required]),
      type: new FormControl('sms', [ Validators.required])
    });

    this.factorAuathForm.controls['allow2Fa'].valueChanges.subscribe(allow2Fa => {
      this.factorAuathForm.controls['type'].patchValue('sms');
    });

  }

  verifyUserPassword(formValues) {

    const url = AccountController.VerifyUserPassword;
    let body = {
      userId: this.loggedInUser.id,
      password: formValues.password
    }

    this.httpService.POST(url, body)
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(res => {

        if(res.isPassed) {
          this.passwordVerified = true;
          this._ref.detectChanges();
        } else {
          this.OnIsPassedFalse(res.message);
        }

    }, err => { this.loadingSetting = false; this.OnExceptionError(); } );

  }

  getCurrentRecoveryCodes() {
    this.loadingCodes = true;
    const url = RecoveryCodesController.GetUserRecoveryCodes + `?userId=${this.loggedInUser.id}`;
    this.httpService.GET(url)
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(res => {

        if(res.isPassed) {
          this.recoveryCodeDtos = res.data;
          this.loadingCodes = false;
          this._ref.detectChanges();
        } else {
          this.loadingCodes = false;
          this.OnIsPassedFalse(res.message);
        }

    }, err => { this.loadingCodes = false; this.OnExceptionError(); } );
  }

  getUserSettings() {
    this.loadingSetting = true;
    const url = AccountController.GetUserSettings + `?userId=${this.loggedInUser.id}`;
    this.httpService.GET(url)
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(res => {

        if(res.isPassed) {
          this.userSetting = res.data;
          this.loadingSetting = false;
          
          // set form value
          this.factorAuathForm.controls['allow2Fa'].patchValue(this.userSetting.allow2Fa);
          if(this.userSetting.use2FaWithEmail && !this.userSetting.use2FaWithSms) {
            this.factorAuathForm.controls['type'].patchValue('email');
          } else {
            this.factorAuathForm.controls['type'].patchValue('sms');
          }

          this._ref.detectChanges();
        } else {
          this.loadingSetting = false;
          this.OnIsPassedFalse(res.message);
        }

    }, err => { this.loadingSetting = false; this.OnExceptionError(); } );
  }

  addNewRecoveryCodes() {
    this.loadingCodes = true;
    const url = RecoveryCodesController.AddNewRecoveryCodes + `?userId=${this.loggedInUser.id}`;
    this.httpService.POST(url)
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(res => {

        if(res.isPassed) {
          this.getCurrentRecoveryCodes();
          this._ref.detectChanges();
        } else {
          this.OnIsPassedFalse(res.message);
        }

    }, err => { this.OnExceptionError(); } );
  }

  update2FaSetting() {

    const controls = this.factorAuathForm.controls;
    /** check form */
    if (this.factorAuathForm.invalid) {
      Object.keys(controls).forEach(controlName =>
        controls[controlName].markAsTouched()
      );
      return;
    }

    this.loading = true;
    const url = RecoveryCodesController.Update2FaSetting;

    let body = {
      userId: this.loggedInUser.id,
      allow2Fa: this.factorAuathForm.value.allow2Fa,
      use2FaWithEmail: this.factorAuathForm.value.type == 'email' ? true : false,
      use2FaWithSms: this.factorAuathForm.value.type == 'sms' ? true : false
    }

    this.httpService.POST(url, body)
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(res => {

        if(res.isPassed) {
          this.OnIsPassedTrue('Setting is updated succesfully');
        } else {
          this.OnIsPassedFalse(res.message);
        }

    }, err => { this.OnExceptionError(); } );
  }

  isControlHasError(controlName: string, validationType: string): boolean {
    const control = this.factorAuathForm.controls[controlName];
    if (!control) {
      return false;
    }

    const result = control.hasError(validationType) && (control.dirty || control.touched);
    // const result = control.hasError(validationType) && (this.loginForm.dirty || this.loginForm.touched);
    return result;
  }

}
