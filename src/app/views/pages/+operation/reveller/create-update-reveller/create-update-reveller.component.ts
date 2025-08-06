import { Component, OnInit, Injector } from '@angular/core';
import { BaseService } from '../../../../../services/base.service';
import { RevellerImageDto, RevellerDto } from '../../../../../models/reveller/Reveller';
import { SizeTypeEnum } from '../../../../../models/enum/Enums';
import { takeUntil, map } from 'rxjs/operators';
import { FormGroup, FormBuilder, FormControl, Validators, AbstractControl } from '@angular/forms';
// APIs
import { RevellersController } from '../../../../../APIs/RevellersController';
import { RevellerCategoriesController } from '../../../../../APIs/RevellerCategoriesController';
import { Observable } from 'rxjs';
import { LookupController } from '../../../../../APIs/LookupController';
import { SizesController } from '../../../../../APIs/SizesController';
import { SettingDto } from '../../../../../models/setting/Setting';
import { SettingsController } from '../../../../../APIs/SettingsController';

@Component({
  selector: 'kt-create-update-reveller',
  templateUrl: './create-update-reveller.component.html',
  styleUrls: ['./create-update-reveller.component.scss']
})
export class CreateUpdateRevellerComponent extends BaseService implements OnInit {

  isUpdate: boolean = false;
  revellerId: number;
  loadingReveller: boolean = false;
  revellerDto: RevellerDto = new RevellerDto();
  objectForm: FormGroup;
  countries$: Observable<any[]>;
  cities$: Observable<any[]>;
  sizes$: Observable<any[]>;
  sizeTypeEnum = SizeTypeEnum;
  filesUpload: Array<File> = [];
  categories: any[];
  settingDto: SettingDto = new SettingDto();
  currentYear: number;


  // date validation
  minDate = new Date(1900, 0, 1);
  maxDate = new Date();

  constructor(public injector: Injector, private formBuilder: FormBuilder) {
    super(injector);

    if (this.router.url.includes('update')) {
      this.isUpdate = true;
      this.activatedRoute.paramMap.subscribe(params => {
        this.revellerId = Number(params.get('revellerId'));
        this.loadDataById(this.revellerId);
      });
    }
    else if (this.router.url.includes('create')) {
      this.subheaderService.setSubheaderVars({
        addBtnUrl: null,
        addBtnPermission: [],
        title: 'New Reveller',
        objectDetails: null
      });
    }

  }

  ngOnInit() {

    this.objectForm = this.formBuilder.group({
      registrationYear: new FormControl(null, [Validators.required]),
      socialSecurity: new FormControl(null, [Validators.maxLength(100)]),
      revellerCategoryId: new FormControl({ value: null, disabled: true }, []),
      gender: new FormControl('Male', [Validators.required]),
      shirtSizeId: new FormControl(null, []),
      waistSizeId: new FormControl(null, []),
      braSizeId: new FormControl(null, []),
      hipSizeId: new FormControl(null, []),
      // Profile
      firstName: new FormControl(null, [Validators.required, Validators.maxLength(100)]),
      lastName: new FormControl(null, [Validators.required, Validators.maxLength(100)]),
      middleName: new FormControl(null, [Validators.maxLength(100)]),
      dateOfBirth: new FormControl(null, [Validators.required]),
      // address
      countryId: new FormControl(null, [Validators.required]),
      cityId: new FormControl(null, []),
      state: new FormControl(null, [Validators.maxLength(100)]),
      postalCode: new FormControl(null, [Validators.maxLength(100)]),
      addressLine1: new FormControl(null, [Validators.required, Validators.maxLength(100)]),
      addressLine2: new FormControl(null, [Validators.maxLength(100)]),
      // contact
      email: new FormControl(null, [Validators.required, Validators.email, Validators.maxLength(320)]),
      phone: new FormControl(null, [Validators.maxLength(50)]),
      homePhone: new FormControl(null, [Validators.required, Validators.maxLength(50)]),
      workPhone: new FormControl(null, [Validators.maxLength(50)]),
      icePhone: new FormControl(null, [Validators.required, Validators.maxLength(50)]),
      iceName: new FormControl(null, [Validators.required, Validators.maxLength(100)]),
    });

    this.objectForm.controls['countryId'].valueChanges
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe(countryId => {
        this.objectForm.controls['cityId'].patchValue(null);
        if (countryId && countryId > 0) {
          this.loadCities(countryId);
        }
      });

    this.objectForm.controls['registrationYear'].valueChanges
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe(registrationYear => {
        if (this.categories && registrationYear) {
          let val = this.currentYear - registrationYear;
          let change: boolean = false;
          this.categories.forEach(x => {
            if (val >= x.minYear && val <= x.maxYear) {
              this.objectForm.controls['revellerCategoryId'].patchValue(x.id);
              change = true;
            }
          });
          if (!change) {
            this.objectForm.controls['revellerCategoryId'].patchValue(null);
          }
        } else {
          this.objectForm.controls['revellerCategoryId'].patchValue(null);
        }
      })

    this.loadCountries();
    this.loadCategories();
    this.loadCurrentYear();
    this.loadSizes();
  }

  loadCurrentYear() {
    const url = SettingsController.GetCurrentYear;
    this.httpService.GET(url)
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe(res => {
        if (res.isPassed) {
          this.currentYear = res.data;

          if (this.categories && !this.isUpdate) {
            let val = this.currentYear - this.objectForm.value.registrationYear;
            this.categories.forEach(x => {
              if (val >= x.minYear && val <= x.maxYear) {
                this.objectForm.controls['revellerCategoryId'].patchValue(x.id);
              }
            });
          }

        } else {
          this.OnIsPassedFalse(res.message);
        }
      }, err => this.OnExceptionError());

  }

  loadSetting() {
    this.loadingReveller = true;
    const url = SettingsController.GetSettingDetails;
    this.httpService.GET(url)
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe(res => {
        if (res.isPassed) {
          this.settingDto = res.data;
          this.loadingReveller = false;
        } else {
          this.OnIsPassedFalse(res.message);
        }
      }, err => this.OnExceptionError());

  }

  loadCategories() {
    this.loadingReveller = true;
    const url = RevellerCategoriesController.GetAllRevellerCategoriesAsDrp;
    this.httpService.GET(url)
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe(res => {
        if (res.isPassed) {
          this.categories = res.data;
          this.loadingReveller = false;
          this.objectForm.controls['registrationYear'].patchValue(new Date().getFullYear());
        } else {
          this.OnIsPassedFalse(res.message);
        }
      }, err => this.OnExceptionError());

  }
  loadSizes() {
    const url = SizesController.GetAllSizesAsDrp;
    this.sizes$ = this.httpService.GET(url).pipe(map((res:any) => res.data));
  }
  loadCountries() {
    this.countries$ = this.httpService.GET(LookupController.CountriesDropDown).pipe(map((res:any) => res.data));
  }
  loadCities(countryId: number) {
    this.cities$ = this.httpService.GET(LookupController.CitiesDropDown + `?countryId=${countryId}`).pipe(map((res:any) => res.data));
  }

  loadDataById(id: number) {
    this.loadingReveller = true;
    const url = RevellersController.GetRevellerDetails + `?revellerId=${id}`;
    this.httpService.GET(url)
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe(res => {
        if (res.isPassed) {

          this.revellerDto = res.data;
          this.loadingReveller = false;
          this.setFormValue();

          this.subheaderService.setSubheaderVars({
            addBtnUrl: null,
            addBtnPermission: [],
            title: 'Edit Reveller',
            objectDetails: { name: `${this.revellerDto.firstName} ${this.revellerDto.lastName}`, logoPath: null }
          });

        } else {
          this.OnIsPassedFalse(res.message);
        }
      }, err => this.OnExceptionError());

  }

  setFormValue() {
    this.objectForm.controls["registrationYear"].patchValue(this.revellerDto.registrationYear);
    this.objectForm.controls["socialSecurity"].patchValue(this.revellerDto.socialSecurity);
    this.objectForm.controls["revellerCategoryId"].patchValue(this.revellerDto.revellerCategoryId);
    this.objectForm.controls["gender"].patchValue(this.revellerDto.gender);
    this.objectForm.controls["shirtSizeId"].patchValue(this.revellerDto.shirtSizeId);
    this.objectForm.controls["waistSizeId"].patchValue(this.revellerDto.waistSizeId);
    this.objectForm.controls["braSizeId"].patchValue(this.revellerDto.braSizeId);
    this.objectForm.controls["hipSizeId"].patchValue(this.revellerDto.hipSizeId);
    this.objectForm.controls["firstName"].patchValue(this.revellerDto.firstName);
    this.objectForm.controls["lastName"].patchValue(this.revellerDto.lastName);
    this.objectForm.controls["middleName"].patchValue(this.revellerDto.middleName);
    this.objectForm.controls["dateOfBirth"].patchValue(this.revellerDto.dateOfBirth);
    this.objectForm.controls["countryId"].patchValue(this.revellerDto.countryId);
    this.objectForm.controls["cityId"].patchValue(this.revellerDto.cityId);
    this.objectForm.controls["state"].patchValue(this.revellerDto.state);
    this.objectForm.controls["postalCode"].patchValue(this.revellerDto.postalCode);
    this.objectForm.controls["addressLine1"].patchValue(this.revellerDto.addressLine1);
    this.objectForm.controls["addressLine2"].patchValue(this.revellerDto.addressLine2);
    this.objectForm.controls["email"].patchValue(this.revellerDto.email);
    this.objectForm.controls["phone"].patchValue(this.revellerDto.phone);
    this.objectForm.controls["homePhone"].patchValue(this.revellerDto.homePhone);
    this.objectForm.controls["workPhone"].patchValue(this.revellerDto.workPhone);
    this.objectForm.controls["icePhone"].patchValue(this.revellerDto.icePhone);
    this.objectForm.controls["iceName"].patchValue(this.revellerDto.iceName);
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

  submitForm() {

    if (!this.objectForm.value.countryId) {
      this.toastrService.error('Choose country first');
      return;
    }
    if (this.objectForm.value.gender == 'Male' && !this.objectForm.value.shirtSizeId) {
      this.toastrService.error('Choose shirt size first');
      return;
    }
    if (this.objectForm.value.gender == 'Female' && !this.objectForm.value.braSizeId) {
      this.toastrService.error('Choose bra size first');
      return;
    }
    if (this.objectForm.value.gender == 'Female' && !this.objectForm.value.hipSizeId) {
      this.toastrService.error('Choose hip size first');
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

    this.revellerDto.registrationYear = this.objectForm.value.registrationYear;
    this.revellerDto.socialSecurity = this.objectForm.value.socialSecurity;
    this.revellerDto.revellerCategoryId = this.objectForm.getRawValue().revellerCategoryId;
    this.revellerDto.gender = this.objectForm.value.gender;
    this.revellerDto.shirtSizeId = this.objectForm.value.shirtSizeId;
    this.revellerDto.waistSizeId = this.objectForm.value.waistSizeId;
    this.revellerDto.braSizeId = this.objectForm.value.braSizeId;
    this.revellerDto.hipSizeId = this.objectForm.value.hipSizeId;
    this.revellerDto.firstName = this.objectForm.value.firstName;
    this.revellerDto.lastName = this.objectForm.value.lastName;
    this.revellerDto.middleName = this.objectForm.value.middleName;
    this.revellerDto.dateOfBirth = this.objectForm.value.dateOfBirth;
    this.revellerDto.countryId = this.objectForm.value.countryId;
    this.revellerDto.cityId = this.objectForm.value.cityId;
    this.revellerDto.state = this.objectForm.value.state;
    this.revellerDto.postalCode = this.objectForm.value.postalCode;
    this.revellerDto.addressLine1 = this.objectForm.value.addressLine1;
    this.revellerDto.addressLine2 = this.objectForm.value.addressLine2;
    this.revellerDto.email = this.objectForm.value.email;
    this.revellerDto.phone = this.objectForm.value.phone;
    this.revellerDto.homePhone = this.objectForm.value.homePhone;
    this.revellerDto.workPhone = this.objectForm.value.workPhone;
    this.revellerDto.icePhone = this.objectForm.value.icePhone;
    this.revellerDto.iceName = this.objectForm.value.iceName;

    let formData: FormData = new FormData();
    if (this.filesUpload && this.filesUpload.length > 0) {
      for (let i = 0; i < this.filesUpload.length; i++)
        formData.append('file_upload' + i, this.filesUpload[i], this.filesUpload[i].name);
    }
    formData.append('revellerDto', JSON.stringify(this.revellerDto));

    if (this.isUpdate) {

      this.httpService.PUT(RevellersController.UpdateReveller, formData, true)
        .pipe(takeUntil(this.ngUnsubscribe))
        .subscribe(res => {

          if (res.isPassed) {
            this.router.navigate(['/operation/revellers']);
          } else {
            this.OnIsPassedFalse(res.message);
          }

        }, err => this.OnExceptionError());

    } else {

      this.revellerDto.id = 0;

      this.httpService.POST(RevellersController.CreateReveller, formData, true)
        .pipe(takeUntil(this.ngUnsubscribe))
        .subscribe(res => {

          if (res.isPassed) {
            this.router.navigate(['/operation/revellers']);
          } else {
            this.OnIsPassedFalse(res.message);
          }

        }, err => this.OnExceptionError());

    }

  }


  saveFilesToVariable(event) {

    // Check if the image greater than 800K (800000 in bytes)
    let exceedSize: boolean = false;
    for (var file of event.target.files) {
      if(file.size >= 800000) {
        exceedSize = true;
      }
    }

    if (exceedSize) {
      const msg = "Each media size must be less than or equal 800KB";
      this.toastrService.error(msg);
    } else {

      if (event.target.files && event.target.files[0]) {
        var filesAmount = event.target.files.length;
        for (let i = 0; i < filesAmount; i++) {

          this.filesUpload.unshift(event.target.files[i]);

          let attchDto: RevellerImageDto = new RevellerImageDto();
          attchDto.attachmentName = event.target.files[i].name;
          attchDto.extensionFormat = event.target.files[i].name.substr(event.target.files[i].name.lastIndexOf('.') + 1);
          attchDto.attachmentSize = event.target.files[i].size;
          this.revellerDto.revellerImageDtos.unshift(attchDto);
          this._ref.detectChanges();

        }
      }

    }
  }

  removeFileFromFileList(fileName) {
    this.filesUpload.forEach(file => {

      if (file.name == fileName) {
        const index = this.filesUpload.indexOf(file);
        this.filesUpload.splice(index, 1);
      }

    });
  }

  removeFile(file) {
    const index = this.revellerDto.revellerImageDtos.indexOf(file);

    if (this.revellerDto.revellerImageDtos[index].id && this.revellerDto.revellerImageDtos[index].id > 0) {
      this.revellerDto.revellerImageDtos[index].isDeleted = true;
    } else {
      this.revellerDto.revellerImageDtos.splice(index, 1);
      this.removeFileFromFileList(file.attachmentName);
    }
    this._ref.detectChanges();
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

  // Lookup
  onSizeNotify(message: string): void {
    this.modalService.dismissAll();
    this.loadSizes();
  }
  onCityNotify(message: string): void {
    this.modalService.dismissAll();
    if (this.objectForm.value.countryId) {
      this.loadCities(this.objectForm.value.countryId);
    }
  }

}
