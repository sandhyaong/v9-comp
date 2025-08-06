import { Component, OnInit, Injector } from '@angular/core';
import { BaseService } from '../../../../../services/base.service';
import { takeUntil } from 'rxjs/operators';
import { Observable } from 'rxjs';
import { map, tap } from 'rxjs/operators';
import { FormGroup, FormBuilder, FormControl, Validators, AbstractControl } from '@angular/forms';
import { CouponDto, CouponCustomerDto } from '../../../../../models/payment/Coupon';

// APIs
import { CouponsController } from '../../../../../APIs/CouponsController';
import { LookupController } from '../../../../../APIs/LookupController';
import { UsersController } from '../../../../../APIs/UsersController';

@Component({
  selector: 'kt-create-coupon',
  templateUrl: './create-coupon.component.html',
  styleUrls: ['./create-coupon.component.scss']
})
export class CreateCouponComponent extends BaseService implements OnInit {

  users$: Observable<any[]>;
  currencies$: Observable<any[]>;
  objectForm: FormGroup;
  couponDto: CouponDto = new CouponDto();
  durations: any[] = [
    { name: 'Forever', value: 'forever' },
    { name: 'Once', value: 'once' },
    { name: 'Multiple months', value: 'repeating' },
  ]


  constructor(public injector: Injector, private formBuilder: FormBuilder) {
    super(injector);

    this.subheaderService.setSubheaderVars({
      addBtnUrl: null,
      addBtnPermission: [],
      title: 'New Coupon',
      objectDetails: null
    });

  }

  ngOnInit() {
    this.loadCurrencies();
    this.loadUsers();

    this.objectForm = this.formBuilder.group({
      name: new FormControl(null, [Validators.required]),
      type: new FormControl('percentage', [Validators.required]), // percentage, fixedAmount
      percentOff: new FormControl(null, [Validators.required]), // in case percentage
      amountOff: new FormControl(null, []), // in case fixedAmount
      currency: new FormControl('USD', []), // in case fixedAmount
      duration: new FormControl('forever', [Validators.required]), // forever, once, repeating
      durationInMonths: new FormControl(null, []), // in case repeating

      limitDateRage: new FormControl(false, []), // in case repeating
      limitTotalNumber: new FormControl(false, []), // in case repeating

      redeemByDate: new FormControl(new Date().toISOString(), []), // in case repeating
      redeemByTime: new FormControl('12:00 am', []), // in case repeating
      maxRedemptions: new FormControl(null, []), // in case repeating

      // users
      forAllActiveUsers: new FormControl(true, [Validators.required]),
      customersIds: new FormControl(null, []),
    });

    this.objectForm.controls['type'].valueChanges
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(type => {
      if (type == 'percentage') {
        this.objectForm.controls['percentOff'].setValidators([Validators.required]);
        this.objectForm.controls['amountOff'].setValidators(null);
        this.objectForm.controls['currency'].setValidators(null);
      } else if (type == 'fixedAmount') {
        this.objectForm.controls['amountOff'].setValidators([Validators.required]);
        this.objectForm.controls['currency'].setValidators([Validators.required]);
        this.objectForm.controls['percentOff'].setValidators(null);
      }
      this.objectForm.controls['amountOff'].updateValueAndValidity();
      this.objectForm.controls['percentOff'].updateValueAndValidity();
      this.objectForm.controls['currency'].updateValueAndValidity();
    });

    this.objectForm.controls['duration'].valueChanges
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(duration => {
      if (duration == 'repeating') {
        this.objectForm.controls['durationInMonths'].setValidators([Validators.required]);
      } else {
        this.objectForm.controls['durationInMonths'].setValidators(null);
      }
      this.objectForm.controls['durationInMonths'].updateValueAndValidity();
    });

    this.objectForm.controls['limitDateRage'].valueChanges
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(limitDateRage => {
      if (limitDateRage) {
        this.objectForm.controls['redeemByDate'].setValidators([Validators.required]);
        this.objectForm.controls['redeemByTime'].setValidators([Validators.required]);
      } else {
        this.objectForm.controls['redeemByDate'].setValidators(null);
        this.objectForm.controls['redeemByTime'].setValidators(null);
      }
      this.objectForm.controls['redeemByDate'].updateValueAndValidity();
      this.objectForm.controls['redeemByTime'].updateValueAndValidity();
    });

    this.objectForm.controls['limitTotalNumber'].valueChanges
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(limitTotalNumber => {
      if (limitTotalNumber) {
        this.objectForm.controls['maxRedemptions'].setValidators([Validators.required]);
      } else {
        this.objectForm.controls['maxRedemptions'].setValidators(null);
      }
      this.objectForm.controls['maxRedemptions'].updateValueAndValidity();
    });

    this.objectForm.controls['forAllActiveUsers'].valueChanges
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(forAllActiveUsers => {
      if (!forAllActiveUsers) {
        this.objectForm.controls['customersIds'].setValidators([Validators.required]);
      } else {
        this.objectForm.controls['customersIds'].setValidators(null);
      }
      this.objectForm.controls['customersIds'].patchValue(null);
      this.objectForm.controls['customersIds'].updateValueAndValidity();
    });

  }

  loadCurrencies() {
    this.currencies$ = this.httpService.GET(LookupController.CurrenciesDropDown).pipe(map((res:any) => res.data));
  }
  loadUsers() {
    this.users$ = this.httpService.GET(UsersController.Users_Drp).pipe(map((res:any) => res.data));
  }


  submitForm() {

    if (this.objectForm.value.type == 'fixedAmount' && !this.objectForm.value.currency) {
      const msg = 'Select curreny first';
      this.toastrService.error(msg);
      return;
    }
    if (!this.objectForm.value.duration) {
      const msg = 'Select duration first';
      this.toastrService.error(msg);
      return;
    }
    
    let customers = this.objectForm.value.customersIds as string[];
    if (!this.objectForm.value.forAllActiveUsers) {
      if((customers && customers.length == 0) || !customers) {
        const msg = 'Select customers first';
        this.toastrService.error(msg);
        return;
      }
    }

    const controls = this.objectForm.controls;
    /** check form */
    if (this.objectForm.invalid) {
      Object.keys(controls).forEach(controlName =>
        controls[controlName].markAsTouched()
      );
      return;
    }

    this.loading = true;

    this.couponDto.name = this.objectForm.value.name;
    if (this.objectForm.value.type == 'percentage') {
      this.couponDto.percentOff = this.objectForm.value.percentOff;
      this.couponDto.amountOff = null;
      this.couponDto.currency = null
    }
    else if (this.objectForm.value.type == 'fixedAmount') {
      this.couponDto.percentOff = null;
      this.couponDto.amountOff = this.objectForm.value.amountOff;
      this.couponDto.currency = this.objectForm.value.currency;
    }

    // Duration
    this.couponDto.duration = this.objectForm.value.duration;
    if(this.objectForm.value.duration == 'repeating') {
      this.couponDto.durationInMonths = this.objectForm.value.durationInMonths;
    } else {
      this.couponDto.durationInMonths = null;
    }

    // limitation
    if(this.objectForm.value.limitDateRage) {
      this.couponDto.redeemByTime = this.convertTime12To24(this.objectForm.value.redeemByTime);
      this.couponDto.redeemBy = this.objectForm.value.redeemByDate;
    } else {
      this.couponDto.redeemBy = null;
    }

    if(this.objectForm.value.limitTotalNumber) {
      this.couponDto.maxRedemptions = this.objectForm.value.maxRedemptions;
    } else {
      this.couponDto.maxRedemptions = null;
    }

    // Users
    this.couponDto.forAllActiveUsers = this.objectForm.value.forAllActiveUsers;
    if(!this.objectForm.value.forAllActiveUsers && this.objectForm.value.customersIds) {
      let customersIds = this.objectForm.value.customersIds as string[];
      this.couponDto.couponCustomerDtos = customersIds.map(x => {
        let val: CouponCustomerDto = new CouponCustomerDto();
        val.couponId = 0;
        val.customerId = Number(x);
        return val;
      });
    }

    this.httpService.POST(CouponsController.CreateCoupon, this.couponDto)
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe(res => {

        if (res.isPassed) {
          this.loading = false;
          this.router.navigateByUrl('/payment/coupons');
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

  validator(control: string): boolean {
    const form_field = this.objectForm.get(control);
    if (!form_field.validator) {
      return false;
    }

    const validator = form_field.validator({} as AbstractControl);
    if (validator && validator.required) {
      return true;
    }
    return false;
  }
  
}
