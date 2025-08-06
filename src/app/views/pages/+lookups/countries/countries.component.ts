import { Component, OnInit, Injector } from '@angular/core';
import { BaseService } from '../../../../services/base.service';
import { CountryFilterDto, CountryDto } from '../../../../models/lookup/Country';
import { Countries_API, CreateCountry_API, UpdateCountry_API, DeleteCountry_API, DeleteRangeCountry_API } from '../../../../APIs/APIs';
import { FormGroup, FormBuilder, FormControl, Validators, AbstractControl } from '@angular/forms';
import { takeUntil } from 'rxjs/operators';
 
@Component({
  selector: 'kt-countries',
  templateUrl: './countries.component.html',
  styleUrls: ['./countries.component.scss']
})
export class CountriesComponent extends BaseService implements OnInit {

  isUpdate: boolean = false;
  objectForm: FormGroup;
  countryDto: CountryDto = new CountryDto();
  clickedRecordId: number;
  singleDeletion: boolean = true;
  
  constructor(public injector: Injector, private formBuilder: FormBuilder) {
    super(injector, { dataUrl: Countries_API, filterDto: new CountryFilterDto() });
    this.subheaderService.setSubheaderVars({
      addBtnUrl: null,
      addBtnPermission: [],
      title: 'Countries',
      objectDetails: null
    });
  }

  ngOnInit() {
    this.getPage(1);

    this.objectForm =   this.formBuilder.group({
      name:             new FormControl(null, [Validators.required, Validators.maxLength(30)]),
      code:             new FormControl(null, [Validators.required, Validators.maxLength(5)]),
      description:      new FormControl(null),
    });

  }


  openModalInCreateMode(isCreateMode: boolean, record: any = null) {

    if(isCreateMode) {
      this.isUpdate = false;
      this.objectForm.controls['name'].patchValue(null);
      this.objectForm.controls['code'].patchValue(null);
      this.objectForm.controls['description'].patchValue(null);
      this.countryDto.id = 0;

    } else {
      this.isUpdate = true;
      this.objectForm.controls['name'].patchValue(record.name);
      this.objectForm.controls['code'].patchValue(record.code);
      this.objectForm.controls['description'].patchValue(record.description);
      this.countryDto = record;
    }

  }



  delete() {
    if(this.singleDeletion) {
      this.deleteSingle();
    } else {
      this.deleteRange();
    }
  }

  deleteSingle() {

    if(!this.singleDeletion && !this.clickedRecordId) {
      const msg  = this.translate.instant('VALIDATION.SELECT_ITEM_TO_DELETE');
     this.toastrService.error(msg);
      return;
    }

    const url = DeleteCountry_API + `?countryId=${this.clickedRecordId}`;
    this.loading = true;
    this.httpService.DELETE(url)
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(res => {
      if(res.isPassed) {
        this.loading = false;
        this.modalService.dismissAll();
        this.getPage(1);
      } else {
        this.modalService.dismissAll();
        this.OnIsPassedFalse(res.message);
      }
    }, err => this.OnExceptionError());

  }


  deleteRange() {

    if(this.singleDeletion && this.selectedIds.length == 0) {
      const msg  = this.translate.instant('VALIDATION.SELECT_ITEMS_TO_DELETE');
     this.toastrService.error(msg);
      return;
    }

    this.loading = true;
    this.httpService.DELETE(DeleteRangeCountry_API, this.selectedIds)
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(res => {
      if(res.isPassed) {
        this.loading = false;
        this.modalService.dismissAll();
        this.getPage(1);
      } else {
        this.modalService.dismissAll();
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

    this.countryDto.name         = this.objectForm.value.name;
    this.countryDto.code         = this.objectForm.value.code;
    this.countryDto.description  = this.objectForm.value.description;

    if(this.isUpdate) {

      this.httpService.PUT(UpdateCountry_API, this.countryDto)
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe(res => {
        
        if(res.isPassed) {
          this.objectForm.reset();
          this.modalService.dismissAll();
          this.getPage(this.currentPage);
          this.OnIsPassedTrue("Country is updated successfully");
          this._ref.detectChanges();
        } else {
          this.OnIsPassedFalse(res.message);
        }


      }, err => this.OnExceptionError());

    } else {

      this.countryDto.id = 0;

      this.httpService.POST(CreateCountry_API, this.countryDto)
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe(res => {
        
        if(res.isPassed) {
          this.modalService.dismissAll();
          this.objectForm.reset();
          this.getPage(1);
          this.OnIsPassedTrue("Country is created successfully");
          this._ref.detectChanges();
        } else {
          this.OnIsPassedFalse(res.message);
        }

      }, err => this.OnExceptionError());

    }

  }



  /**
	 * Checking control validation
	 *
	 * @param controlName: string => Equals to formControlName
	 * @param validationType: string => Equals to valitors name
	 */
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
