import { Component, OnInit, Injector } from '@angular/core';
import { BaseService } from '../../../../../services/base.service';
import { CarnivalPeriodDto } from '../../../../../models/lookup/CarnivalPeriod';
import { CarnivalPeriodsController } from '../../../../../APIs/CarnivalPeriodsController';
import { FormGroup, FormBuilder, FormControl, Validators, AbstractControl } from '@angular/forms';
import { takeUntil } from 'rxjs/operators';
import * as moment from 'moment';

@Component({
  selector: 'kt-create-update-carnival-period',
  templateUrl: './create-update-carnival-period.component.html',
  styleUrls: ['./create-update-carnival-period.component.scss']
})
export class CreateUpdateCarnivalPeriodComponent extends BaseService implements OnInit {

  public tools: object = {
    items: [
           'Bold', 'Italic', 'Underline', 'StrikeThrough', '|',
           'FontName', 'FontSize', 'FontColor', 'BackgroundColor', '|',
           'LowerCase', 'UpperCase', '|', 'Undo', 'Redo', '|',
           'Formats', 'Alignments', '|', 'OrderedList', 'UnorderedList', '|',
           'Indent', 'Outdent', '|', 'CreateLink','CreateTable',
           '|', 'ClearFormat', 'Print', 'SourceCode', '|', 'FullScreen']
   };

  isUpdate: boolean = false;
  objectForm: FormGroup;
  carnivalPeriodDto: CarnivalPeriodDto = new CarnivalPeriodDto();
  clickedRecordId: number;
  singleDeletion: boolean = true;
  carnivalPeriodId: number;
  loadingPeriod: boolean = false;
  fileToUpload: File;
  // date validation
  minDate = new Date(1900, 0, 1);
  maxDate = new Date();
  
  constructor(public injector: Injector, private formBuilder: FormBuilder) {
    super(injector);

    if (this.router.url.includes('update')) {
      this.isUpdate = true;
      this.activatedRoute.paramMap.subscribe(params => {
        this.carnivalPeriodId = Number(params.get('carnivalPeriodId'));
        this.loadDataById(this.carnivalPeriodId);
      });
    }
    else if (this.router.url.includes('create')) {
      this.subheaderService.setSubheaderVars({
        addBtnUrl: null,
        addBtnPermission: [],
        title: 'New Carnival Period',
        objectDetails: null
      });
    }

  }

  ngOnInit() {

    this.objectForm =   this.formBuilder.group({
      isVideo: new FormControl(false, []),
      name: new FormControl(null, [Validators.required, Validators.maxLength(100)]),
      startDate:  new FormControl(null, [Validators.required]),
      endDate:    new FormControl(false, [Validators.required]),
      isDefault:  new FormControl({value: true, disabled: true}, [Validators.required]),
    });

  }

  loadDataById(id: number) {
    this.loadingPeriod = true;
    const url = CarnivalPeriodsController.GetCarnivalPeriodDetails + `?carnivalPeriodId=${id}`;
    this.httpService.GET(url)
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(res => {
        if(res.isPassed) {
          
          this.carnivalPeriodDto = res.data;
          this.loadingPeriod = false;
          this.setFormValue();

          this.subheaderService.setSubheaderVars({
            addBtnUrl: null,
            addBtnPermission: [],
            title: 'Edit Carnival Periods',
            objectDetails: {name: `${this.carnivalPeriodDto.name}`, logoPath: null}
          });

        } else {
          this.OnIsPassedFalse(res.message);
        }
      }, err => this.OnExceptionError());

  }

  setFormValue() {

    if(this.getFileType(this.carnivalPeriodDto.theme) == 'video') {
      this.objectForm.controls["isVideo"].patchValue(true);
    } else {
      this.objectForm.controls["isVideo"].patchValue(false);
    }

    this.objectForm.controls["name"].patchValue(this.carnivalPeriodDto.name);
    this.objectForm.controls["startDate"].patchValue(this.carnivalPeriodDto.startDate);
    this.objectForm.controls["endDate"].patchValue(this.carnivalPeriodDto.endDate);
    this.objectForm.controls["isDefault"].patchValue(this.carnivalPeriodDto.isDefault);
    this._ref.detectChanges();
  }


  previewImage(e, imageTag, isVideo: boolean = false) {

    // Check if the image greater than 6MB (6e+6 in bytes)
    if(e.target.files[0].size >= 800000 && !isVideo) {
      const msg = "Image size must be less than or equal 800KB";
      this.toastrService.error(msg);
    } else if(e.target.files[0].size >= 1e+7 && isVideo) {
      const msg = this.translate.instant('Video size must be less than or equal 10MB');
      this.toastrService.error(msg);
    } else {

      this.fileToUpload = e.target.files[0];
          
      var reader = new FileReader();
      reader.onloadend = () => {
        imageTag.src = reader.result;
      }
      reader.readAsDataURL(this.fileToUpload);
    }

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

    this.carnivalPeriodDto.name = this.objectForm.value.name;
    this.carnivalPeriodDto.startDate = moment(this.objectForm.value.startDate).add('d', 1).toISOString();
    this.carnivalPeriodDto.endDate   = moment(this.objectForm.value.endDate).add('d', 1).toISOString();
    this.carnivalPeriodDto.isDefault = this.objectForm.getRawValue().isDefault;

    let formData: FormData = new FormData();
    if (this.fileToUpload) {
      formData.append('file_upload', this.fileToUpload, this.fileToUpload.name);
    }
    formData.append('carnivalPeriodDto', JSON.stringify(this.carnivalPeriodDto));

    if(this.isUpdate) {

      this.httpService.PUT(CarnivalPeriodsController.UpdateCarnivalPeriod, formData, true)
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe(res => {
        
        if(res.isPassed) {
          this.router.navigate(['/lookups/carnival-periods']);
        } else {
          this.OnIsPassedFalse(res.message);
        }


      }, err => this.OnExceptionError());

    } else {

      this.carnivalPeriodDto.id = 0;
      this.httpService.POST(CarnivalPeriodsController.CreateCarnivalPeriod, formData, true)
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe(res => {
        
        if(res.isPassed) {
          this.router.navigate(['/lookups/carnival-periods']);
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
