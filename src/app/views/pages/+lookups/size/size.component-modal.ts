import { Component, OnInit, Injector, Input, EventEmitter, Output } from '@angular/core';
import { BaseService } from '../../../../services/base.service';
import { SizeDto } from '../../../../models/lookup/Size';
import { SizeTypeEnum } from '../../../../models/enum/Enums';
import { SizesController } from '../../../../APIs/SizesController';
import { VendorSizesController } from '../../../../APIs/VendorSizesController';
import { FormGroup, FormBuilder, FormControl, Validators, AbstractControl } from '@angular/forms';
import { takeUntil, map } from 'rxjs/operators';
import { Observable } from 'rxjs';

@Component({
  selector: 'kt-size-modal',
  templateUrl: './size.component-modal.html',
  styleUrls: ['./size.component.scss']
})
export class SizeModalComponent extends BaseService implements OnInit {

  @Input('isUpdate')isUpdate: boolean = false;
  @Input('sizeDto')sizeDto: SizeDto = new SizeDto();
  @Input('sizeTypeId')sizeTypeId: number = null;
  @Output() notify: EventEmitter<string> = new EventEmitter<string>();
  objectForm: FormGroup;
  sizeTypeEnum = SizeTypeEnum;
  vendorSizes$: Observable<any[]>;

  constructor(public injector: Injector, private formBuilder: FormBuilder) {
    super(injector);

    this.objectForm =   this.formBuilder.group({
      name:           new FormControl(null, [Validators.required, Validators.maxLength(30)]),
      sizeTypeId:     new FormControl(null, [Validators.required]),
      vendorSizeId:     new FormControl(null, [Validators.required]),
      description:    new FormControl(null),
    });

  }

  ngOnInit() {
    this.loadVendorSizes();
    if(this.sizeTypeId) {
      this.objectForm.controls['sizeTypeId'].patchValue(String(this.sizeTypeId));
      this.objectForm.controls['sizeTypeId'].disable();
    }
  }

  loadVendorSizes() {
    this.vendorSizes$ = this.httpService.GET(VendorSizesController.GetAllVendorSizesAsDrp).pipe(map((res:any) => res.data));
  }

  ngOnChanges() {

    if(!this.isUpdate) {
      this.isUpdate = false;
      this.objectForm.controls['name'].patchValue(null);
      this.objectForm.controls['sizeTypeId'].patchValue(null);
      this.objectForm.controls['vendorSizeId'].patchValue(null);
      this.objectForm.controls['description'].patchValue(null);
      this.sizeDto.id = 0;

    } else {
      this.isUpdate = true;
      this.objectForm.controls['name'].patchValue(this.sizeDto.name);
      this.objectForm.controls['sizeTypeId'].patchValue(String(this.sizeDto.sizeTypeId));
      this.objectForm.controls['vendorSizeId'].patchValue(this.sizeDto.vendorSizeId);
      this.objectForm.controls['description'].patchValue(this.sizeDto.description);
    }

  }


  submitForm() {

    if(!this.objectForm.getRawValue().sizeTypeId) {
      this.toastrService.error('Choose size type first');
      return;
    }
    if(!this.objectForm.value.vendorSizeId) {
      this.toastrService.error('Choose vendor size first');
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

    this.sizeDto.name         = this.objectForm.value.name;
    this.sizeDto.sizeTypeId = this.objectForm.getRawValue().sizeTypeId;
    this.sizeDto.vendorSizeId = this.objectForm.value.vendorSizeId;
    this.sizeDto.description  = this.objectForm.value.description;

    if(this.isUpdate) {

      this.httpService.PUT(SizesController.UpdateSize, this.sizeDto)
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe(res => {
        
        if(res.isPassed) {
          this.notify.emit('updated');
        } else {
          this.OnIsPassedFalse(res.message);
        }


      }, err => this.OnExceptionError());

    } else {

      this.sizeDto.id = 0;

      this.httpService.POST(SizesController.CreateSize, this.sizeDto)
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
