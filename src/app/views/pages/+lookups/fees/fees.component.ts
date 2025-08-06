import { Component, OnInit, Injector } from '@angular/core';
import { BaseService } from '../../../../services/base.service';
import { FeeFilterDto, FeeDto } from '../../../../models/lookup/Fee';
import { FeeApplyToEnum } from '../../../../models/enum/Enums';
import { FeesController } from '../../../../APIs/FeesController';
import { FormGroup, FormBuilder, FormControl, Validators, AbstractControl } from '@angular/forms';
import { takeUntil } from 'rxjs/operators';

@Component({
  selector: 'kt-fees',
  templateUrl: './fees.component.html',
  styleUrls: ['./fees.component.scss']
})
export class FeesComponent extends BaseService implements OnInit {

  isUpdate: boolean = false;
  objectForm: FormGroup;
  feeDto: FeeDto = new FeeDto();
  clickedRecordId: number;
  singleDeletion: boolean = true;
  feeApplyToEnum = FeeApplyToEnum;
  
  constructor(public injector: Injector, private formBuilder: FormBuilder) {
    super(injector, { dataUrl: FeesController.GetAllFees, filterDto: new FeeFilterDto() });
    this.subheaderService.setSubheaderVars({
      addBtnUrl: null,
      addBtnPermission: [],
      title: 'Fees',
      objectDetails: null
    });
  }

  ngOnInit() {
    this.getPage(1);

    this.objectForm =   this.formBuilder.group({
      name:             new FormControl(null, [Validators.required, Validators.maxLength(30)]),
      isPercentage:     new FormControl(false, [Validators.required]),
      feeValue:         new FormControl(null, [Validators.required]),
      isActive:         new FormControl(false, [Validators.required]),
      applyTo:         new FormControl(null, [Validators.required]),
      description:      new FormControl(null),
    });

  }


  openModalInCreateMode(isCreateMode: boolean, record: FeeDto = null) {

    if(isCreateMode) {
      this.isUpdate = false;
      this.objectForm.controls['name'].patchValue(null);
      this.objectForm.controls['isPercentage'].patchValue(false);
      this.objectForm.controls['feeValue'].patchValue(null);
      this.objectForm.controls['isActive'].patchValue(false);
      this.objectForm.controls['description'].patchValue(null);
      this.objectForm.controls['applyTo'].patchValue(null);
      this.feeDto.id = 0;

    } else {
      this.isUpdate = true;
      this.objectForm.controls['name'].patchValue(record.name);
      this.objectForm.controls['isPercentage'].patchValue(record.isPercentage);
      this.objectForm.controls['feeValue'].patchValue(record.feeValue);
      this.objectForm.controls['isActive'].patchValue(record.isActive);
      this.objectForm.controls['description'].patchValue(record.description);
      this.objectForm.controls['applyTo'].patchValue(record.applyTo);
      this.feeDto = record;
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

    const url = FeesController.RemoveFee + `?feeId=${this.clickedRecordId}`;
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
    this.httpService.DELETE(FeesController.RemoveMultipleFees, this.selectedIds)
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
    
    if(!this.objectForm.value.applyTo) {
      this.toastrService.error('"Apply to" is required field');
      return;
    }

    if(this.objectForm.value.isPercentage && this.objectForm.value.feeValue > 100) {
      this.toastrService.error('The maximum percentage never exceeds 100%');
      return;
    }

    this.loading = true;

    this.feeDto.name         = this.objectForm.value.name;
    this.feeDto.isPercentage = this.objectForm.value.isPercentage;
    this.feeDto.feeValue     = this.objectForm.value.feeValue;
    this.feeDto.isActive     = this.objectForm.value.isActive;
    this.feeDto.description  = this.objectForm.value.description;
    this.feeDto.applyTo  = this.objectForm.value.applyTo;

    if(this.isUpdate) {

      this.httpService.PUT(FeesController.UpdateFee, this.feeDto)
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe(res => {
        
        if(res.isPassed) {
          this.objectForm.reset();
          this.modalService.dismissAll();
          this.getPage(this.currentPage);
          this.OnIsPassedTrue("Fee is updated successfully");
          this._ref.detectChanges();
        } else {
          this.OnIsPassedFalse(res.message);
        }


      }, err => this.OnExceptionError());

    } else {

      this.feeDto.id = 0;

      this.httpService.POST(FeesController.CreateFee, this.feeDto)
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe(res => {
        
        if(res.isPassed) {
          this.modalService.dismissAll();
          this.objectForm.reset();
          this.getPage(1);
          this.OnIsPassedTrue("Fee is created successfully");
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
