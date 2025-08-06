import { Component, OnInit, Injector } from '@angular/core';
import { BaseService } from '../../../../../services/base.service';
import { TestimonialDto, TestimonialFilterDto } from '../../../../../models/setting/Testimonial';
import { TestimonialsController } from '../../../../../APIs/TestimonialsController';
import { FormGroup, FormBuilder, FormControl, Validators, AbstractControl } from '@angular/forms';
import { takeUntil } from 'rxjs/operators';


@Component({
  selector: 'kt-create-update-testimonial',
  templateUrl: './create-update-testimonial.component.html',
  styleUrls: ['./create-update-testimonial.component.scss']
})
export class CreateUpdateTestimonialComponent extends BaseService implements OnInit {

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
   testimonialDto: TestimonialDto = new TestimonialDto();
   testimonialId: number;
   loadingTestimonial: boolean = false;
   imageToUpload: File;
   
   constructor(public injector: Injector, private formBuilder: FormBuilder) {
     super(injector);

     if (this.router.url.includes('update')) {
      this.isUpdate = true;
      this.activatedRoute.paramMap.subscribe(params => {
        this.testimonialId = Number(params.get('testimonialId'));
        this.loadDataById(this.testimonialId);
      });
    }
    else if (this.router.url.includes('create')) {
      this.subheaderService.setSubheaderVars({
        addBtnUrl: null,
        addBtnPermission: [],
        title: 'New Testimonial',
        objectDetails: null
      });
    }

   }

  ngOnInit() {

    this.objectForm =   this.formBuilder.group({
      clientName:     new FormControl(null, [Validators.required, Validators.maxLength(100)]),
      isActive: new FormControl(true, [Validators.required]),
      message: new FormControl(null, [Validators.required]),
    });

  }

  loadDataById(id: number) {
    this.loadingTestimonial = true;
    const url = TestimonialsController.GetTestimonialDetails + `?testimonialId=${id}`;
    this.httpService.GET(url)
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(res => {
        if(res.isPassed) {
          
          this.testimonialDto = res.data;
          this.loadingTestimonial = false;
          this.setFormValue();

          this.subheaderService.setSubheaderVars({
            addBtnUrl: null,
            addBtnPermission: [],
            title: 'Edit Testimonial',
            objectDetails: {name: `${this.testimonialDto.clientName}`, logoPath: null}
          });

        } else {
          this.OnIsPassedFalse(res.message);
        }
      }, err => this.OnExceptionError());

  }

  setFormValue() {
    this.objectForm.controls["clientName"].patchValue(this.testimonialDto.clientName);
    this.objectForm.controls["isActive"].patchValue(this.testimonialDto.isActive);
    this.objectForm.controls["message"].patchValue(this.testimonialDto.message);
    this._ref.detectChanges();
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

    this.testimonialDto.clientName  = this.objectForm.value.clientName;
    this.testimonialDto.isActive  = this.objectForm.value.isActive;
    this.testimonialDto.message  = this.objectForm.value.message;

    let formData: FormData = new FormData();
    if (this.imageToUpload) {
      formData.append('file_upload', this.imageToUpload, this.imageToUpload.name);
    }
    formData.append('testimonialDto', JSON.stringify(this.testimonialDto));

    if(this.isUpdate) {

      this.httpService.PUT(TestimonialsController.UpdateTestimonial, formData, true)
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe(res => {
        
        if(res.isPassed) {
          this.router.navigate(['/management/testimonials']);
        } else {
          this.OnIsPassedFalse(res.message);
        }


      }, err => this.OnExceptionError());

    } else {

      this.testimonialDto.id = 0;

      this.httpService.POST(TestimonialsController.CreateTestimonial, formData, true)
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe(res => {
        
        if(res.isPassed) {
          this.router.navigate(['/management/testimonials']);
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
