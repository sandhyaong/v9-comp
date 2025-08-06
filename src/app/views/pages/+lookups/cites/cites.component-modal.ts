import { Component, OnInit, Injector, Input, EventEmitter, Output } from '@angular/core';
import { BaseService } from '../../../../services/base.service';
import { FormGroup, FormBuilder, FormControl, Validators, AbstractControl } from '@angular/forms';
import { CityDto } from '../../../../models/lookup/City';
import { takeUntil } from 'rxjs/operators';
import { map } from 'rxjs/operators';
import { Observable } from 'rxjs';
// APIs
import { CreateCite_API, UpdateCite_API } from '../../../../APIs/APIs';
import { LookupController } from '../../../../APIs/LookupController';


@Component({
  selector: 'kt-cites-modal',
  templateUrl: './cites.component-modal.html',
  styleUrls: ['./cites.component.scss']
})
export class CitesModalComponent extends BaseService implements OnInit {

	@Input('isUpdate')isUpdate: boolean = false;
	@Input('countryId')countryId: number = null;
	@Input('cityDto')cityDto: CityDto = new CityDto();
	@Output() notify: EventEmitter<string> = new EventEmitter<string>();
	objectForm: FormGroup;

  // load Drp
  countries$: Observable<any[]>;

	constructor(public injector: Injector, private formBuilder: FormBuilder) {
		super(injector);

		this.objectForm =   this.formBuilder.group({
			name:             new FormControl(null, [Validators.required, Validators.maxLength(30)]),
			code:             new FormControl(null, [Validators.required, Validators.maxLength(5)]),
			description:      new FormControl(null),
			countryId:        new FormControl(null, [Validators.required]),
		});
		

	}

	ngOnInit() {
		this.loadCountries();

		if(this.countryId) {
      this.objectForm.controls['countryId'].patchValue(this.countryId);
      this.objectForm.controls['countryId'].disable();
		}
		
	}


  loadCountries() {
    this.countries$ = this.httpService.GET(LookupController.CountriesDropDown).pipe(map((res:any) => res.data));
  }

	ngOnChanges() {

	  if(!this.isUpdate) {

			this.isUpdate = false;
			this.objectForm.controls['name'].patchValue(null);
			this.objectForm.controls['code'].patchValue(null);
			this.objectForm.controls['description'].patchValue(null);
			this.objectForm.controls['countryId'].patchValue(null);

			this.cityDto.id = 0;

	  } else {

			this.isUpdate = true;
			this.objectForm.controls['name'].patchValue(this.cityDto.name);
			this.objectForm.controls['code'].patchValue(this.cityDto.code);
			this.objectForm.controls['description'].patchValue(this.cityDto.description);
			this.objectForm.controls['countryId'].patchValue(this.cityDto.countryId);
	  }

	}


	submitForm() {


		if (!this.objectForm.getRawValue().countryId) {
      const msg = this.translate.instant('VALIDATION.SELECT_COUNTRY');
     	this.toastrService.error(msg);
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

		this.cityDto.name         = this.objectForm.value.name;
		this.cityDto.code         = this.objectForm.value.code;
		this.cityDto.description  = this.objectForm.value.description;
		this.cityDto.countryId 		= this.objectForm.getRawValue().countryId;

		if(this.isUpdate) {

			this.httpService.PUT(UpdateCite_API, this.cityDto)
			.pipe(takeUntil(this.ngUnsubscribe))
			.subscribe(res => {

				if(res.isPassed) {
					this.notify.emit('updated');
				} else {
					this.OnIsPassedFalse(res.message);
				}


			}, err => this.OnExceptionError());

		} else {


			this.cityDto.id = 0;

			this.httpService.POST(CreateCite_API, this.cityDto)
			.pipe(takeUntil(this.ngUnsubscribe))
			.subscribe(res => {

				if(res.isPassed) {
          this.notify.emit('created');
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
