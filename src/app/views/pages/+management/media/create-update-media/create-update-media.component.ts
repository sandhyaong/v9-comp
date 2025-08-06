import { Component, OnInit, Injector } from '@angular/core';
import { BaseService } from '../../../../../services/base.service';
import { MediaDto, MediaAttachmentDto } from '../../../../../models/setting/Media';
import { MediaTypeEnum } from '../../../../../models/enum/Enums';
import { FormGroup, FormBuilder, FormControl, Validators, AbstractControl } from '@angular/forms';
import { takeUntil, map } from 'rxjs/operators';
// APIs
import { MediaController } from '../../../../../APIs/MediaController';


@Component({
  selector: 'kt-create-update-media',
  templateUrl: './create-update-media.component.html',
  styleUrls: ['./create-update-media.component.scss']
})
export class CreateUpdateMediaComponent extends BaseService implements OnInit {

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
  mediaId: number;
  loadingMedia: boolean = false;
  mediaDto: MediaDto = new MediaDto();
  objectForm: FormGroup;
  filesUpload: Array<File> = [];
  mediaTypeEnum = MediaTypeEnum;
  supported: string = 'image/*';
  firstTimeLoad: boolean = false;

  constructor(public injector: Injector, private formBuilder: FormBuilder) {
    super(injector);

    if (this.router.url.includes('update')) {
      this.isUpdate = true;
      this.activatedRoute.paramMap.subscribe(params => {
        this.mediaId = Number(params.get('mediaId'));
        this.loadDataById(this.mediaId);
      });
    }
    else if (this.router.url.includes('create')) {
      this.subheaderService.setSubheaderVars({
        addBtnUrl: null,
        addBtnPermission: [],
        title: 'New Media',
        objectDetails: null
      });
    }

  }

  ngOnInit() {

    this.objectForm = this.formBuilder.group({
      name: new FormControl(null, [Validators.required, Validators.maxLength(100)]),
      embeddedUrl: new FormControl(false, [Validators.required]),
      url: new FormControl(null, []),
      type: new FormControl('Image', [Validators.required, Validators.maxLength(100)]),
      isActive: new FormControl(true, [Validators.required]),
    });


    this.objectForm.controls['embeddedUrl'].valueChanges
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(embeddedUrl => {

      if(!this.firstTimeLoad) {
        this.mediaDto.mediaAttachmentDtos = [];
        this.filesUpload = [];
        this.objectForm.controls['url'].patchValue(null);
      }

      if(embeddedUrl) {
        this.objectForm.controls['url'].setValidators([Validators.required]);
      }
      else {
        this.objectForm.controls['url'].clearValidators();
      }

      this.objectForm.controls['url'].updateValueAndValidity();
    });

    this.objectForm.controls['type'].valueChanges
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(type => {

      if(!this.firstTimeLoad) {
        this.mediaDto.mediaAttachmentDtos = [];
        this.filesUpload = [];
      }

      if(type && type == 'Image') {
        this.objectForm.controls['embeddedUrl'].enable();
        this.supported = 'image/*';
      } else if(type && type == 'Video') {
        this.objectForm.controls['embeddedUrl'].enable();
        this.supported = '.mp4, .webm, .ogg';
      } else if(type && type == 'Music') {
        this.objectForm.controls['embeddedUrl'].patchValue(true);
        this.objectForm.controls['embeddedUrl'].disable();
        this.supported = '.wav, .mp3, .ogg';
      }
    });

  }

  loadDataById(id: number) {
    this.loadingMedia = true;
    const url = MediaController.GetMediaDetails + `?mediaId=${id}`;
    this.httpService.GET(url)
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(res => {
        if(res.isPassed) {
          
          this.mediaDto = res.data;
          this.loadingMedia = false;
          this.setFormValue();

          this.subheaderService.setSubheaderVars({
            addBtnUrl: null,
            addBtnPermission: [],
            title: 'Edit Media',
            objectDetails: {name: `${this.mediaDto.name}`, logoPath: null}
          });

        } else {
          this.OnIsPassedFalse(res.message);
        }
      }, err => this.OnExceptionError());

  }

  setFormValue() {
    this.firstTimeLoad = true;
    this.objectForm.controls["name"].patchValue(this.mediaDto.name);
    this.objectForm.controls["embeddedUrl"].patchValue(this.mediaDto.embeddedUrl);
    this.objectForm.controls["url"].patchValue(this.mediaDto.url);
    this.objectForm.controls["type"].patchValue(this.mediaDto.type);
    this.objectForm.controls["isActive"].patchValue(this.mediaDto.isActive);
    this._ref.detectChanges();
    this.firstTimeLoad = false;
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

          let attchDto: MediaAttachmentDto = new MediaAttachmentDto();
          attchDto.attachmentName = event.target.files[i].name;
          attchDto.extensionFormat = event.target.files[i].name.substr(event.target.files[i].name.lastIndexOf('.') + 1);
          attchDto.attachmentSize = event.target.files[i].size;
          this.mediaDto.mediaAttachmentDtos.unshift(attchDto);
          this._ref.detectChanges();

        }
      }

    }
  }

  removeFileFromFileList(fileName) {
    this.filesUpload.forEach(file => {

      if(file.name == fileName) {
        const index = this.filesUpload.indexOf(file);
        this.filesUpload.splice(index, 1);
      }

    });
  }

  removeFile(file) {
    const index = this.mediaDto.mediaAttachmentDtos.indexOf(file);

    if(this.mediaDto.mediaAttachmentDtos[index].id && this.mediaDto.mediaAttachmentDtos[index].id > 0) {
      this.mediaDto.mediaAttachmentDtos[index].isDeleted = true;
    } else {
      this.mediaDto.mediaAttachmentDtos.splice(index, 1);
      this.removeFileFromFileList(file.attachmentName);
    }
    this._ref.detectChanges();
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

    this.mediaDto.name    = this.objectForm.value.name;
    this.mediaDto.embeddedUrl    = this.objectForm.getRawValue().embeddedUrl;
    this.mediaDto.url    = this.objectForm.value.url;
    this.mediaDto.type    = this.objectForm.value.type;
    this.mediaDto.isActive  = this.objectForm.value.isActive;

    let formData:FormData = new FormData();
    if(this.filesUpload && this.filesUpload.length > 0) {
      for (let i = 0; i < this.filesUpload.length; i++)
        formData.append('file_upload' + i, this.filesUpload[i], this.filesUpload[i].name);
    }
    formData.append('mediaDto', JSON.stringify(this.mediaDto));

    if(this.isUpdate) {

      this.httpService.PUT(MediaController.UpdateMedia, formData, true)
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe(res => {
        
        if(res.isPassed) {
          this.router.navigate(['/management/media']);
        } else {
          this.OnIsPassedFalse(res.message);
        }

      }, err => this.OnExceptionError());

    } else {

      this.mediaDto.id = 0;

      this.httpService.POST(MediaController.CreateMedia, formData, true)
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe(res => {
        
        if(res.isPassed) {
          this.router.navigate(['/management/media']);
        } else {
          this.OnIsPassedFalse(res.message);
        }

      }, err => this.OnExceptionError());

    }

  }

}
