import { Component, OnInit, Injector, ViewChildren, QueryList } from '@angular/core';
import { BaseService } from '../../../../../services/base.service';
import { SectionDto, SectionAttachmentDto } from '../../../../../models/section/Section';
import { FormGroup, FormBuilder, FormControl, Validators, AbstractControl } from '@angular/forms';
import { takeUntil, map } from 'rxjs/operators';
// APIs
import { SectionsController } from '../../../../../APIs/SectionsController';
import { SectionCategoriesController } from '../../../../../APIs/SectionCategoriesController';
import { Observable } from 'rxjs';
import { SettingDto } from '../../../../../models/setting/Setting';
import { SettingsController } from '../../../../../APIs/SettingsController';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'kt-create-update-section',
  templateUrl: './create-update-section.component.html',
  styleUrls: ['./create-update-section.component.scss']
})
export class CreateUpdateSectionComponent extends BaseService implements OnInit {

  @ViewChildren('confirmModal') public confirmModalCmd: QueryList<NgbModal>;
  private confirmModal: NgbModal;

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
  sectionId: number;
  loadingSection: boolean = false;
  sectionDto: SectionDto = new SectionDto();
  settingDto: SettingDto = new SettingDto();
  objectForm: FormGroup;
  filesUpload: Array<File> = [];
  categories$: Observable<any[]>;
  firstLoad: boolean = true;
  err: string = null;

  constructor(public injector: Injector, private formBuilder: FormBuilder) {
    super(injector);

    if (this.router.url.includes('update')) {
      this.isUpdate = true;
      this.activatedRoute.paramMap.subscribe(params => {
        this.sectionId = Number(params.get('sectionId'));
        this.loadDataById(this.sectionId);
      });
    }
    else if (this.router.url.includes('create')) {
      this.subheaderService.setSubheaderVars({
        addBtnUrl: null,
        addBtnPermission: [],
        title: 'New Section',
        objectDetails: null
      });
    }

  }

  ngOnInit() {

    this.loadSetting();
    this.loadCategories();

    this.objectForm = this.formBuilder.group({
      name: new FormControl(null, [Validators.required, Validators.maxLength(100)]),
      sectionCategoryId: new FormControl(null, []),
      total: new FormControl(0, [Validators.required]),
      isActive: new FormControl(true, [Validators.required]),
      gender: new FormControl('Male', [Validators.required]),
      frontLine: new FormControl(0, []),
      ultraFrontLine: new FormControl(0, []),
      backLine: new FormControl(0, []),
      showPrice: new FormControl(false, []),
      applyMinPayment: new FormControl(false, []),
      minPaymentValue: new FormControl(null, []),
      sectionCategoryValue: new FormControl(null, []),
      isFeatured: new FormControl(false, []),
      order: new FormControl(null, [Validators.required]),
      featuredOrder: new FormControl(null, []),
    });

    this.objectForm.controls['gender'].valueChanges
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(gender => {
      if(gender == 'Female') {
        let total = this.objectForm.value.frontLine + this.objectForm.value.ultraFrontLine + this.objectForm.value.backLine;
        this.objectForm.controls['total'].patchValue(total);
      }
      else {
        this.objectForm.controls['frontLine'].patchValue(0);
        this.objectForm.controls['ultraFrontLine'].patchValue(0);
        this.objectForm.controls['backLine'].patchValue(0);
        if(!this.firstLoad) {
          this.objectForm.controls['total'].patchValue(0);
        }
      }
    });
    this.objectForm.controls['frontLine'].valueChanges
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(frontLine => {
      if(this.objectForm.value.gender == 'Female') {
        let total = frontLine + this.objectForm.value.ultraFrontLine + this.objectForm.value.backLine;
        this.objectForm.controls['total'].patchValue(total);
      }
    });
    this.objectForm.controls['ultraFrontLine'].valueChanges
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(ultraFrontLine => {
      if(this.objectForm.value.gender == 'Female') {
        let total = this.objectForm.value.frontLine + ultraFrontLine + this.objectForm.value.backLine;
        this.objectForm.controls['total'].patchValue(total);
      }
    });
    this.objectForm.controls['backLine'].valueChanges
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(backLine => {
      if(this.objectForm.value.gender == 'Female') {
        let total = this.objectForm.value.frontLine + this.objectForm.value.ultraFrontLine + backLine;
        this.objectForm.controls['total'].patchValue(total);
      }
    });

    this.objectForm.controls['applyMinPayment'].valueChanges
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(applyMinPayment => {

      this.objectForm.controls['minPaymentValue'].patchValue(this.settingDto.minPaymentValue);

      if(applyMinPayment) {
        this.objectForm.controls['minPaymentValue'].setValidators([Validators.required]);
      } else {
        this.objectForm.controls['minPaymentValue'].clearValidators();
      }
      this.objectForm.controls['minPaymentValue'].updateValueAndValidity();
    });

    this.objectForm.controls['isFeatured'].valueChanges
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(isFeatured => {

      this.objectForm.controls['minPaymentValue'].patchValue(this.settingDto.minPaymentValue);

      if(isFeatured) {
        this.objectForm.controls['featuredOrder'].setValidators([Validators.required]);
      } else {
        this.objectForm.controls['featuredOrder'].clearValidators();
        this.objectForm.controls['featuredOrder'].patchValue(0);
      }
      this.objectForm.controls['featuredOrder'].updateValueAndValidity();
    });

  }

  public ngAfterViewInit(): void {
    this.confirmModalCmd.changes.subscribe((comps: QueryList <NgbModal>) => {
      this.confirmModal = comps.first;
    });
  }

  loadCategories() {
    const url = SectionCategoriesController.GetAllSectionCategoriesAsDrp;
    this.categories$ = this.httpService.GET(url).pipe(map((res:any) => res.data));
  }

  loadSetting() {
    const url = SettingsController.GetSettingDetails;
    this.httpService.GET(url)
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(res => {
        if(res.isPassed) {
          this.settingDto = res.data;
          if (!this.isUpdate) {
            this.objectForm.controls["showPrice"].patchValue(this.settingDto.showPrices);
            this.objectForm.controls["applyMinPayment"].patchValue(this.settingDto.applyMinPayment);
            if(!this.settingDto.showPrices) {
              this.objectForm.controls["showPrice"].disable();
            }
            if(!this.settingDto.applyMinPayment) {
              this.objectForm.controls["applyMinPayment"].disable();
            }
          }
        } else {
          this.OnIsPassedFalse(res.message);
        }
      }, err => this.OnExceptionError());

  }

  loadDataById(id: number) {
    this.loadingSection = true;
    const url = SectionsController.GetSectionDetails + `?sectionId=${id}`;
    this.httpService.GET(url)
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(res => {
        if(res.isPassed) {
          
          this.sectionDto = res.data;
          this.loadingSection = false;
          this.setFormValue();

          this.subheaderService.setSubheaderVars({
            addBtnUrl: null,
            addBtnPermission: [],
            title: 'Update section',
            objectDetails: {name: `${this.sectionDto.name}`, logoPath: null}
          });

        } else {
          this.OnIsPassedFalse(res.message);
        }
      }, err => this.OnExceptionError());

  }

  setFormValue() {
    this.objectForm.controls["sectionCategoryId"].patchValue(this.sectionDto.sectionCategoryId);
    this.objectForm.controls["name"].patchValue(this.sectionDto.name);
    this.objectForm.controls["total"].patchValue(this.sectionDto.total);
    this.objectForm.controls["gender"].patchValue(this.sectionDto.gender);
    this.objectForm.controls["frontLine"].patchValue(this.sectionDto.frontLine);
    this.objectForm.controls["ultraFrontLine"].patchValue(this.sectionDto.ultraFrontLine);
    this.objectForm.controls["backLine"].patchValue(this.sectionDto.backLine);
    this.objectForm.controls["showPrice"].patchValue(this.sectionDto.showPrice);
    this.objectForm.controls["applyMinPayment"].patchValue(this.sectionDto.applyMinPayment);
    this.objectForm.controls["minPaymentValue"].patchValue(this.sectionDto.minPaymentValue);
    this.objectForm.controls["sectionCategoryValue"].patchValue(this.sectionDto.sectionCategoryValue);
    this.objectForm.controls["isFeatured"].patchValue(this.sectionDto.isFeatured);
    this.objectForm.controls["isActive"].patchValue(this.sectionDto.isActive);
    this.objectForm.controls["order"].patchValue(this.sectionDto.order);
    this.objectForm.controls["featuredOrder"].patchValue(this.sectionDto.featuredOrder);
    this.firstLoad = false;
    this._ref.detectChanges();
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

          let attchDto: SectionAttachmentDto = new SectionAttachmentDto();
          attchDto.attachmentName = event.target.files[i].name;
          attchDto.extensionFormat = event.target.files[i].name.substr(event.target.files[i].name.lastIndexOf('.') + 1);
          attchDto.attachmentSize = event.target.files[i].size;
          this.sectionDto.sectionAttachmentDtos.unshift(attchDto);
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
    const index = this.sectionDto.sectionAttachmentDtos.indexOf(file);

    if(this.sectionDto.sectionAttachmentDtos[index].id && this.sectionDto.sectionAttachmentDtos[index].id > 0) {
      this.sectionDto.sectionAttachmentDtos[index].isDeleted = true;
    } else {
      this.sectionDto.sectionAttachmentDtos.splice(index, 1);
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

    this.sectionDto.name    = this.objectForm.value.name;
    this.sectionDto.sectionCategoryId    = this.objectForm.value.sectionCategoryId;
    this.sectionDto.total = this.objectForm.value.total || 0;
    this.sectionDto.isActive  = this.objectForm.value.isActive;
    this.sectionDto.gender  = this.objectForm.value.gender;
    this.sectionDto.frontLine  = this.objectForm.value.frontLine || 0;
    this.sectionDto.ultraFrontLine  = this.objectForm.value.ultraFrontLine || 0;
    this.sectionDto.backLine  = this.objectForm.value.backLine || 0;
    this.sectionDto.showPrice  = this.objectForm.getRawValue().showPrice;
    this.sectionDto.applyMinPayment  = this.objectForm.getRawValue().applyMinPayment;
    this.sectionDto.minPaymentValue  = this.objectForm.value.minPaymentValue;
    this.sectionDto.sectionCategoryValue  = this.objectForm.value.sectionCategoryValue;
    this.sectionDto.isFeatured  = this.objectForm.value.isFeatured;
    this.sectionDto.order  = this.objectForm.value.order;
    this.sectionDto.featuredOrder  = this.objectForm.value.featuredOrder;

    let formData:FormData = new FormData();
    if(this.filesUpload && this.filesUpload.length > 0) {
      for (let i = 0; i < this.filesUpload.length; i++)
        formData.append('file_upload' + i, this.filesUpload[i], this.filesUpload[i].name);
    }
    formData.append('sectionDto', JSON.stringify(this.sectionDto));

    if(this.isUpdate) {

      this.modalService.dismissAll();
      this.httpService.PUT(SectionsController.UpdateSection, formData, true)
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe(res => {
        
        if(res.isPassed) {
          this.router.navigate(['/operation/sections']);
        } else {
          if(res.message == 'confirm' || res.message == 'confirm2') {
            this.err = res.message == 'confirm' ? 
            `Section order is already used by '${res.data}' section.` : 
            `Section featured order is already used by '${res.data}' section.`;
            this.modalService.open(this.confirmModal, {backdrop: 'static', keyboard: false});
            this.loading = false;
            this._ref.detectChanges();
          }
          else {
            this.OnIsPassedFalse(res.message);
          }
        }

      }, err => this.OnExceptionError());

    } else {

      this.sectionDto.id = 0;

      this.httpService.POST(SectionsController.CreateSection, formData, true)
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe(res => {
        
        if(res.isPassed) {
          this.router.navigate(['/operation/sections']);
        } else {
          this.OnIsPassedFalse(res.message);
        }

      }, err => this.OnExceptionError());

    }

  }

  // Lookup
  onSectionCategoryNotify(message:string): void {
    this.modalService.dismissAll();
    this.loadCategories();
  }

}
