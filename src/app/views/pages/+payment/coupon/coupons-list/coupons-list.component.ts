import { Component, OnInit, Injector } from '@angular/core';
import { BaseService } from '../../../../../services/base.service';
import { takeUntil } from 'rxjs/operators';
import { FormGroup, FormBuilder, FormControl, Validators } from '@angular/forms';
import { map, tap } from 'rxjs/operators';
// APIs
import { CouponsController } from '../../../../../APIs/CouponsController';
import { Observable } from 'rxjs';
import { CouponCustomerDto, CouponDto } from '../../../../../models/payment/Coupon';
import { UsersController } from '../../../../../APIs/UsersController';

@Component({
  selector: 'kt-coupons-list',
  templateUrl: './coupons-list.component.html',
  styleUrls: ['./coupons-list.component.scss']
})
export class CouponsListComponent extends BaseService implements OnInit {

  users$: Observable<any[]>;
  objectForm: FormGroup;
  clickedCoupon: CouponDto = new CouponDto();
  clickedRecordId: number;
  singleDeletion: boolean = true;
  isSuperAdmin: boolean = false;
  loadingDetails: boolean = false;

  constructor(public injector: Injector, private formBuilder: FormBuilder) {
    super(injector);

    this.subheaderService.setSubheaderVars({
      addBtnUrl: '/payment/coupons/create',
      addBtnPermission: ['SuperAdmin', 'LocalAdmin'],
      title: 'Coupons',
      objectDetails: null
    });
    
  }

  ngOnInit() {

    this.loadCoupons();
    this.loadUsers();

    this.objectForm = this.formBuilder.group({
      name: new FormControl(null, [Validators.required]),
      // users
      forAllActiveUsers: new FormControl(true, [Validators.required]),
      customersIds: new FormControl(null, []),
    });

    this.objectForm.controls['forAllActiveUsers'].valueChanges.subscribe(forAllActiveUsers => {
      if (!forAllActiveUsers) {
        this.objectForm.controls['customersIds'].setValidators([Validators.required]);
      } else {
        this.objectForm.controls['customersIds'].setValidators(null);
      }
      this.objectForm.controls['customersIds'].patchValue(null);
      this.objectForm.controls['customersIds'].updateValueAndValidity();
    });

  }


  loadUsers() {
    this.users$ = this.httpService.GET(UsersController.Users_Drp).pipe(map((res:any) => res.data));
  }
  loadCoupons() {

    this.loadingData = true;
    let url: string;
    url = CouponsController.GetAllCoupons;

    this.httpService.GET(url)
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(res => {
      
      if(res.isPassed) {
        this.loadingData = false;
        this.data = res.data;
        this._ref.detectChanges();
      } else {
        this.OnIsPassedFalse(res.message);
      }

    }, err => this.OnExceptionError());

  }


  setFormValue(record: CouponDto) {
    this.loadingDetails = true;
    const url = CouponsController.GetCouponForUpdating + `?couponId=${record.id}`;
    this.httpService.GET(url)
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(res => {
      
      if(res.isPassed) {
        this.loadingDetails = false;
        this.clickedCoupon = res.data;

        this.objectForm.controls['name'].patchValue(this.clickedCoupon.name);
        this.objectForm.controls['forAllActiveUsers'].patchValue(this.clickedCoupon.forAllActiveUsers);
    
        if(!record.forAllActiveUsers) {
          if(this.clickedCoupon.couponCustomerDtos && this.clickedCoupon.couponCustomerDtos.length > 0) {
            let values = this.clickedCoupon.couponCustomerDtos.map(x => Number(x.customerId));
            this.objectForm.controls['customersIds'].patchValue(values);
            console.log(values)
          }
        }

        this._ref.detectChanges();
      } else {
        this.loadingDetails = false;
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


  deleteSingle() {

    if(!this.singleDeletion && !this.clickedRecordId) {
      const msg  = "Please select item to be deleted!."; 
     this.toastrService.error(msg);
      return;
    }

    const url = CouponsController.DeleteCoupon + `?couponId=${this.clickedRecordId}`;
    this.loading = true;
    this.httpService.DELETE(url)
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(res => {
      if(res.isPassed) {
        this.modalService.dismissAll();
        this.loadCoupons();
        this.OnIsPassedTrue('Coupon is deleted successfully');
      } else {
        this.modalService.dismissAll();
        this.OnIsPassedFalse(String(res.message));
      }
    }, err => this.OnExceptionError());

  }

  updateCoupon() {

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
    this.clickedCoupon.name = this.objectForm.value.name;
    this.clickedCoupon.forAllActiveUsers = this.objectForm.value.forAllActiveUsers;

    // Users
    if(!this.objectForm.value.forAllActiveUsers && this.objectForm.value.customersIds) {
      let customersIds = this.objectForm.value.customersIds as string[];
      this.clickedCoupon.couponCustomerDtos = customersIds.map(x => {
        let val: CouponCustomerDto = new CouponCustomerDto();
        val.couponId = 0;
        val.customerId = Number(x);
        return val;
      });
    }

    this.httpService.PUT(CouponsController.UpdateCoupon, this.clickedCoupon)
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe(res => {

        if (res.isPassed) {
          this.modalService.dismissAll();
          this.loadCoupons();
          this.OnIsPassedTrue('Coupon is updated successfully');
        } else {
          this.OnIsPassedFalse(res.message);
        }

      }, err => this.OnExceptionError());

  }


}
