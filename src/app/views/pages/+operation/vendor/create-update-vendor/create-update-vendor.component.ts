import { Component, OnInit, Injector } from '@angular/core';
import { BaseService } from '../../../../../services/base.service';
import { VendorDto } from '../../../../../models/product/Vendor';
import { takeUntil, map } from 'rxjs/operators';
import { FormGroup, FormBuilder, FormControl, Validators, AbstractControl } from '@angular/forms';
// APIs
import { VendorsController } from '../../../../../APIs/VendorsController';
import { LookupController } from '../../../../../APIs/LookupController';
import { Observable } from 'rxjs';

@Component({
  selector: 'kt-create-update-vendor',
  templateUrl: './create-update-vendor.component.html',
  styleUrls: ['./create-update-vendor.component.scss']
})
export class CreateUpdateVendorComponent extends BaseService implements OnInit {

  isUpdate: boolean = false;
  vendorId: number;
  loadingVendor: boolean = false;
  vendorDto: VendorDto = new VendorDto();
  objectForm: FormGroup;
  countries$: Observable<any[]>;
  cities$: Observable<any[]>;

  constructor(public injector: Injector, private formBuilder: FormBuilder) {
    super(injector);

    if (this.router.url.includes('update')) {
      this.isUpdate = true;
      this.activatedRoute.paramMap.subscribe(params => {
        this.vendorId = Number(params.get('vendorId'));
        this.loadDataById(this.vendorId);
      });
    }
    else if (this.router.url.includes('create')) {
      this.subheaderService.setSubheaderVars({
        addBtnUrl: null,
        addBtnPermission: [],
        title: 'New Vendor',
        objectDetails: null
      });
    }

  }

  ngOnInit() {

    this.objectForm = this.formBuilder.group({
      countryId: new FormControl(null, [Validators.required]),
      cityId: new FormControl(null, []),
      state: new FormControl(null, [Validators.required, Validators.maxLength(100)]),
      companyName: new FormControl(null, [Validators.required, Validators.maxLength(100)]),
      addressLine1: new FormControl(null, [Validators.required, Validators.maxLength(100)]),
      addressLine2: new FormControl(null, [Validators.maxLength(100)]),
    });

    this.objectForm.controls['countryId'].valueChanges
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(countryId => {
      this.objectForm.controls['cityId'].patchValue(null);
      if(countryId && countryId > 0) {
        this.loadCities(countryId);
      }
    })

    this.loadCountries();
  }

  loadCountries() {
    this.countries$ = this.httpService.GET(LookupController.CountriesDropDown).pipe(map((res:any) => res.data));
  }
  loadCities(countryId: number) {
    this.cities$ = this.httpService.GET(LookupController.CitiesDropDown+`?countryId=${countryId}`).pipe(map((res:any) => res.data));
  }

  loadDataById(id: number) {
    this.loadingVendor = true;
    const url = VendorsController.GetVendorDetails + `?vendorId=${id}`;
    this.httpService.GET(url)
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(res => {
        if(res.isPassed) {
          
          this.vendorDto = res.data;
          this.loadingVendor = false;
          this.setFormValue();

          this.subheaderService.setSubheaderVars({
            addBtnUrl: null,
            addBtnPermission: [],
            title: 'Edit Vendor',
            objectDetails: {name: `${this.vendorDto.companyName}`, logoPath: null}
          });

        } else {
          this.OnIsPassedFalse(res.message);
        }
      }, err => this.OnExceptionError());

  }

  setFormValue() {
    this.objectForm.controls["countryId"].patchValue(this.vendorDto.countryId);
    this.objectForm.controls["cityId"].patchValue(this.vendorDto.cityId);
    this.objectForm.controls["state"].patchValue(this.vendorDto.state);
    this.objectForm.controls["companyName"].patchValue(this.vendorDto.companyName);
    this.objectForm.controls["addressLine1"].patchValue(this.vendorDto.addressLine1);
    this.objectForm.controls["addressLine2"].patchValue(this.vendorDto.addressLine2);
    this._ref.detectChanges();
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

  submitForm() {

    if(!this.objectForm.value.countryId) {
      this.toastrService.error('Choose country first');
      return;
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

    this.vendorDto.countryId    = this.objectForm.value.countryId;
    this.vendorDto.cityId  = this.objectForm.value.cityId;
    this.vendorDto.state = this.objectForm.value.state;
    this.vendorDto.companyName  = this.objectForm.value.companyName;
    this.vendorDto.addressLine1  = this.objectForm.value.addressLine1;
    this.vendorDto.addressLine2  = this.objectForm.value.addressLine2;

    if(this.isUpdate) {

      this.httpService.PUT(VendorsController.UpdateVendor, this.vendorDto)
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe(res => {
        
        if(res.isPassed) {
          this.router.navigate(['/operation/vendors']);
        } else {
          this.OnIsPassedFalse(res.message);
        }

      }, err => this.OnExceptionError());

    } else {

      this.vendorDto.id = 0;

      this.httpService.POST(VendorsController.CreateVendor, this.vendorDto)
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe(res => {
        
        if(res.isPassed) {
          this.router.navigate(['/operation/vendors']);
        } else {
          this.OnIsPassedFalse(res.message);
        }

      }, err => this.OnExceptionError());

    }

  }

  // Lookup
  onCityNotify(message:string): void {
    this.modalService.dismissAll();
    if(this.objectForm.value.countryId) {
      this.loadCities(this.objectForm.value.countryId);
    }
  }

}
