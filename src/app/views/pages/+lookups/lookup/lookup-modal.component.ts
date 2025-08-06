import { Component, OnInit, Injector, Input, Output, EventEmitter } from '@angular/core';
import { BaseService } from '../../../../services/base.service';
import { LookupObject, LookupDto, Lookups } from '../../../../models/lookup/Lookup';
import { FormGroup, FormBuilder, FormControl, Validators, AbstractControl } from '@angular/forms';
import { takeUntil } from 'rxjs/operators';
import { SizeTypeEnum } from '../../../../models/enum/Enums';

@Component({
  selector: 'kt-lookup-modal',
  templateUrl: './lookup-modal.component.html',
  styleUrls: ['./lookup.component.scss']
})
export class LookupModalComponent extends BaseService implements OnInit {

  @Input('lookupName')lookupName: string;
  @Input('isUpdate')isUpdate: boolean = false;
  @Input('lookupDto')lookupDto: LookupDto = new LookupDto();
  @Output() notify: EventEmitter<string> = new EventEmitter<string>();
  selectedLookup: LookupObject = new LookupObject();
  objectForm: FormGroup;
  imageToUpload: File;
  sizeTypeEnum = SizeTypeEnum;
  
  constructor(public injector: Injector, private formBuilder: FormBuilder) {
    super(injector);

    this.objectForm =   this.formBuilder.group({
      name:             new FormControl(null, [Validators.required, Validators.maxLength(30)]),
      url:             new FormControl(null, [Validators.maxLength(150)]),
      description:      new FormControl(null),
      sizeTypeId:     new FormControl(null, []),
    });

  }

  ngOnInit() {
    this.selectedLookup = new Lookups().getLookupByName(this.lookupName);
  }

  ngOnChanges() {

    if(!this.isUpdate) {
      this.objectForm.controls['name'].patchValue(null);
      this.objectForm.controls['url'].patchValue(null);
      this.objectForm.controls['description'].patchValue(null);
      this.objectForm.controls['sizeTypeId'].patchValue(null);
      this.lookupDto.id = 0;
    } else {
      this.objectForm.controls['name'].patchValue(this.lookupDto.name);
      this.objectForm.controls['url'].patchValue(this.lookupDto.url);
      this.objectForm.controls['sizeTypeId'].patchValue(String(this.lookupDto.sizeTypeId));
      this.objectForm.controls['description'].patchValue(this.lookupDto.description);
    }

  }


  previewImage(e, imageTag) {

    // Check if the image greater than 800K (800000 in bytes)
    if(e.target.files[0].size >= 800000) {
      const msg = this.translate.instant('VALIDATION.MEDIA_SIZE');
     this.toastrService.error(msg);
    } else {

      this.imageToUpload = e.target.files[0];
          
      var reader = new FileReader();
      reader.onloadend = () => {
        imageTag.src = reader.result;
      }
  
      reader.readAsDataURL(this.imageToUpload);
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

    this.lookupDto.name         = this.objectForm.value.name;
    this.lookupDto.url         = this.objectForm.value.url;
    this.lookupDto.description  = this.objectForm.value.description;
    this.lookupDto.sizeTypeId  = Number(this.objectForm.value.sizeTypeId);
    this.lookupDto.hasCarnivalPeriod  = Boolean(this.selectedLookup.hasCarnivalPeriod);

    let formData: FormData = new FormData();
    if (this.imageToUpload) {
      formData.append('file_upload', this.imageToUpload, this.imageToUpload.name);
    }
    formData.append('lookupDto', JSON.stringify(this.lookupDto));


    if(this.isUpdate) {

      this.httpService.PUT(this.selectedLookup.updateUrl, 
                this.selectedLookup.hasImage ? formData : this.lookupDto,
                this.selectedLookup.hasImage ? true : false)
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe(res => {
        
        if(res.isPassed) {
          this.notify.emit('updated');
        } else {
          this.OnIsPassedFalse(res.message);
        }


      }, err => this.OnExceptionError());

    } else {

      this.httpService.POST(this.selectedLookup.createUrl, 
          this.selectedLookup.hasImage ? formData : this.lookupDto, 
          this.selectedLookup.hasImage ? true : false)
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
