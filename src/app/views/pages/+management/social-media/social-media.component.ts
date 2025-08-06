import { Component, OnInit, Injector } from '@angular/core';
import { BaseService } from '../../../../services/base.service';
import { SocialMediaDto, SocialMediaFilterDto } from '../../../../models/setting/SocialMedia';
import { SocialMediaController } from '../../../../APIs/SocialMediaController';
import { FormGroup, FormBuilder, FormControl, Validators, AbstractControl } from '@angular/forms';
import { takeUntil, map } from 'rxjs/operators';
import { CarnivalPeriodsController } from '../../../../APIs/CarnivalPeriodsController';
import { Observable } from 'rxjs';

@Component({
  selector: 'kt-social-media',
  templateUrl: './social-media.component.html',
  styleUrls: ['./social-media.component.scss']
})
export class SocialMediaComponent extends BaseService implements OnInit {

  isUpdate: boolean = false;
  objectForm: FormGroup;
  socialMediaDto: SocialMediaDto = new SocialMediaDto();
  clickedRecordId: number;
  singleDeletion: boolean = true;
  carnivalPeriods$: Observable<any[]>;
  
  constructor(public injector: Injector, private formBuilder: FormBuilder) {
    super(injector, { dataUrl: SocialMediaController.GetAllSocialMedia, filterDto: new SocialMediaFilterDto() });
    this.subheaderService.setSubheaderVars({
      addBtnUrl: null,
      addBtnPermission: [],
      title: 'Social Media',
      objectDetails: null
    });
  }

  ngOnInit() {
    this.loadCarnivalPeriods();
    this.getPage(1);

    this.objectForm =   this.formBuilder.group({
      name:     new FormControl(null, [Validators.required, Validators.maxLength(100)]),
      url:      new FormControl(null, [Validators.required]),
      isActive: new FormControl(true, [Validators.required]),
    });

  }

  loadCarnivalPeriods() {
    this.carnivalPeriods$ = this.httpService.GET(CarnivalPeriodsController.GetAllCarnivalPeriodsAsDrp).pipe(map((res:any)=> res.data));
  }

  openModalInCreateMode(isCreateMode: boolean, record: SocialMediaDto = null) {

    if(isCreateMode) {
      this.isUpdate = false;
      this.objectForm.controls['name'].patchValue(null);
      this.objectForm.controls['url'].patchValue(null);
      this.objectForm.controls['isActive'].patchValue(true);
      this.socialMediaDto.id = 0;

    } else {
      this.isUpdate = true;
      this.objectForm.controls['name'].patchValue(record.name);
      this.objectForm.controls['url'].patchValue(record.url);
      this.objectForm.controls['isActive'].patchValue(record.isActive);
      this.socialMediaDto = record;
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

    const url = SocialMediaController.RemoveSocialMedia + `?socialMediaId=${this.clickedRecordId}`;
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
    this.httpService.DELETE(SocialMediaController.RemoveMultipleSocialMedia, this.selectedIds)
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

    this.socialMediaDto.name         = this.objectForm.value.name;
    this.socialMediaDto.url         = this.objectForm.value.url;
    this.socialMediaDto.isActive  = this.objectForm.value.isActive;

    if(this.isUpdate) {

      this.httpService.PUT(SocialMediaController.UpdateSocialMedia, this.socialMediaDto)
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe(res => {
        
        if(res.isPassed) {
          this.objectForm.reset();
          this.modalService.dismissAll();
          this.getPage(this.currentPage);
          this.OnIsPassedTrue("SocialMedia is updated successfully");
          this._ref.detectChanges();
        } else {
          this.OnIsPassedFalse(res.message);
        }


      }, err => this.OnExceptionError());

    } else {

      this.socialMediaDto.id = 0;

      this.httpService.POST(SocialMediaController.CreateSocialMedia, this.socialMediaDto)
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe(res => {
        
        if(res.isPassed) {
          this.modalService.dismissAll();
          this.objectForm.reset();
          this.getPage(1);
          this.OnIsPassedTrue("SocialMedia is created successfully");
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
