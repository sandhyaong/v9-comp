import { Component, OnInit, Injector } from '@angular/core';
import { BaseService } from '../../../../services/base.service';
import { SettingDto } from '../../../../models/setting/Setting';
import { SettingsController } from '../../../../APIs/SettingsController';
import { FormGroup, FormBuilder, FormControl, Validators } from '@angular/forms';
import { takeUntil, map } from 'rxjs/operators';

@Component({
  selector: 'kt-setting',
  templateUrl: './setting.component.html',
  styleUrls: ['./setting.component.scss']
})
export class SettingComponent extends BaseService implements OnInit {

  loadingSetting: boolean = false;
  objectForm: FormGroup;
  settingDto: SettingDto = new SettingDto();
  
  constructor(public injector: Injector, private formBuilder: FormBuilder) {
    super(injector);
    this.subheaderService.setSubheaderVars({
      addBtnUrl: null,
      addBtnPermission: [],
      title: 'Settings',
      objectDetails: null
    });
  }

  ngOnInit() {

    this.objectForm =   this.formBuilder.group({
      incorporationYear:     new FormControl(null, [Validators.required]),
      showPrices:      new FormControl(false, [Validators.required]),
      applyMinPayment:      new FormControl(false, [Validators.required]),
      minPaymentValue: new FormControl(null, []),
      applyFees: new FormControl(false, [Validators.required]),
    });

    this.objectForm.controls['applyMinPayment'].valueChanges
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(applyMinPayment => {
      if(applyMinPayment) {
        this.objectForm.controls['minPaymentValue'].setValidators([Validators.required]);
      } else {
        this.objectForm.controls['minPaymentValue'].clearValidators();
      }
      this.objectForm.controls['minPaymentValue'].updateValueAndValidity();
    });

    this.loadDataById();
  }

  loadDataById() {
    this.loadingSetting = true;
    const url = SettingsController.GetSettingDetails;
    this.httpService.GET(url)
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(res => {
        if(res.isPassed) {
          
          this.settingDto = res.data;
          this.loadingSetting = false;

          this.objectForm.controls["incorporationYear"].patchValue(this.settingDto.incorporationYear);
          this.objectForm.controls["showPrices"].patchValue(this.settingDto.showPrices);
          this.objectForm.controls["applyMinPayment"].patchValue(this.settingDto.applyMinPayment);
          this.objectForm.controls["minPaymentValue"].patchValue(this.settingDto.minPaymentValue);
          this.objectForm.controls["applyFees"].patchValue(this.settingDto.applyFees);
          this._ref.detectChanges();

        } else {
          this.OnIsPassedFalse(res.message);
        }
      }, err => this.OnExceptionError());

  }


  submitForm() {

		const controls = this.objectForm.controls;
		/** check form */
		if (this.objectForm.invalid) {
			Object.keys(controls).forEach(controlName =>
				controls[controlName].markAsTouched()
			);
			return;
    }
    

    this.loading = true;

    this.settingDto.incorporationYear    = this.objectForm.value.incorporationYear;
    this.settingDto.showPrices = this.objectForm.value.showPrices;
    this.settingDto.applyMinPayment = this.objectForm.value.applyMinPayment;
    this.settingDto.minPaymentValue  = this.objectForm.value.minPaymentValue;
    this.settingDto.applyFees  = this.objectForm.value.applyFees;


    this.httpService.PUT(SettingsController.UpdateSetting, this.settingDto)
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(res => {
      
      if(res.isPassed) {
        this.OnIsPassedTrue('Setting is updated successfully');
      } else {
        this.OnIsPassedFalse(res.message);
      }

    }, err => this.OnExceptionError());

  }

  isControlHasError(controlName: string, validationType: string): boolean {

    const control = this.objectForm.controls[controlName];
      
      if (!control) {
        return false;
      }

      const result = control.hasError(validationType) && (control.dirty || control.touched);
      // const result = control.hasError(validationType) && (this.loginForm.dirty || this.loginForm.touched);
      return result;
  }

  cancel() {
    this.objectForm.controls["incorporationYear"].patchValue(this.settingDto.incorporationYear);
    this.objectForm.controls["showPrices"].patchValue(this.settingDto.showPrices);
    this.objectForm.controls["applyMinPayment"].patchValue(this.settingDto.applyMinPayment);
    this.objectForm.controls["applyFees"].patchValue(this.settingDto.applyFees);
    this._ref.detectChanges();
  }

}
