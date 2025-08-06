import { Component, OnInit, Injector } from '@angular/core';
import { BaseService } from '../../../../services/base.service';
import { RevellerCategoryDto, RevellerCategoryFilterDto } from '../../../../models/lookup/RevellerCategory';
import { RevellerCategoriesController } from '../../../../APIs/RevellerCategoriesController';
import { FormGroup, FormBuilder, FormControl, Validators, AbstractControl } from '@angular/forms';
import { takeUntil, map } from 'rxjs/operators';
import { CarnivalPeriodsController } from '../../../../APIs/CarnivalPeriodsController';
import { Observable } from 'rxjs';

@Component({
  selector: 'kt-reveller-category',
  templateUrl: './reveller-category.component.html',
  styleUrls: ['./reveller-category.component.scss']
})
export class RevellerCategoryComponent extends BaseService implements OnInit {

  isUpdate: boolean = false;
  objectForm: FormGroup;
  revellerCategoryDto: RevellerCategoryDto = new RevellerCategoryDto();
  clickedRecordId: number;
  singleDeletion: boolean = true;
  carnivalPeriods$: Observable<any[]>;

  constructor(public injector: Injector, private formBuilder: FormBuilder) {
    super(injector, { dataUrl: RevellerCategoriesController.GetAllRevellerCategories, filterDto: new RevellerCategoryFilterDto() });
    this.subheaderService.setSubheaderVars({
      addBtnUrl: null,
      addBtnPermission: [],
      title: 'Reveller Categories',
      objectDetails: null
    });
  }

  ngOnInit() {
    this.getPage(1);
    this.loadCarnivalPeriods();

    this.objectForm =   this.formBuilder.group({
      name:           new FormControl(null, [Validators.required, Validators.maxLength(30)]),
      minYear:     new FormControl(null, [Validators.required]),
      maxYear:     new FormControl(null, [Validators.required]),
      description:    new FormControl(null),
    });

  }

  loadCarnivalPeriods() {
    this.carnivalPeriods$ = this.httpService.GET(CarnivalPeriodsController.GetAllCarnivalPeriodsAsDrp).pipe(map((res:any)=> res.data));
  }

  openModalInCreateMode(isCreateMode: boolean, record: RevellerCategoryDto = null) {

    if(isCreateMode) {
      this.isUpdate = false;
      this.objectForm.controls['name'].patchValue(null);
      this.objectForm.controls['minYear'].patchValue(null);
      this.objectForm.controls['maxYear'].patchValue(null);
      this.objectForm.controls['description'].patchValue(null);
      this.revellerCategoryDto.id = 0;

    } else {
      this.isUpdate = true;
      this.objectForm.controls['name'].patchValue(record.name);
      this.objectForm.controls['minYear'].patchValue(record.minYear);
      this.objectForm.controls['maxYear'].patchValue(record.maxYear);
      this.objectForm.controls['description'].patchValue(record.description);
      this.revellerCategoryDto = record;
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

    const url = RevellerCategoriesController.RemoveRevellerCategory + `?revellerCategoryId=${this.clickedRecordId}`;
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
    this.httpService.DELETE(RevellerCategoriesController.RemoveMultipleRevellerCategories, this.selectedIds)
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

    this.revellerCategoryDto.name         = this.objectForm.value.name;
    this.revellerCategoryDto.minYear = this.objectForm.value.minYear;
    this.revellerCategoryDto.maxYear = this.objectForm.value.maxYear;
    this.revellerCategoryDto.description  = this.objectForm.value.description;

    if(this.isUpdate) {

      this.httpService.PUT(RevellerCategoriesController.UpdateRevellerCategory, this.revellerCategoryDto)
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe(res => {
        
        if(res.isPassed) {
          this.objectForm.reset();
          this.modalService.dismissAll();
          this.getPage(this.currentPage);
          this.OnIsPassedTrue("Reveller Category is updated successfully");
          this._ref.detectChanges();
        } else {
          this.OnIsPassedFalse(res.message);
        }


      }, err => this.OnExceptionError());

    } else {

      this.revellerCategoryDto.id = 0;

      this.httpService.POST(RevellerCategoriesController.CreateRevellerCategory, this.revellerCategoryDto)
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe(res => {
        
        if(res.isPassed) {
          this.modalService.dismissAll();
          this.objectForm.reset();
          this.getPage(1);
          this.OnIsPassedTrue("Reveller Category is created successfully");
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
