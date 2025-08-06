import { Component, OnInit, Injector, ViewChild } from '@angular/core';
import { BaseService } from '../../../../../services/base.service';
import { CostumeDto, CostumeAttachmentDto } from '../../../../../models/costume/Costume';
import { FormGroup, FormBuilder, FormControl, Validators, AbstractControl } from '@angular/forms';
import { takeUntil, map } from 'rxjs/operators';
import { CostumeProductComponent } from './costume-product.component';
// APIs
import { ProductsController } from '../../../../../APIs/ProductsController';
import { CostumesController } from '../../../../../APIs/CostumesController';
import { SectionsController } from '../../../../../APIs/SectionsController';
import { SectionDto } from '../../../../../models/section/Section';
import { Observable } from 'rxjs';

@Component({
  selector: 'kt-create-update-costume',
  templateUrl: './create-update-costume.component.html',
  styleUrls: ['./create-update-costume.component.scss']
})
export class CreateUpdateCostumeComponent extends BaseService implements OnInit {
  @ViewChild(CostumeProductComponent, {static: false}) costumeProductComponent: CostumeProductComponent;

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
  costumeId: number;
  loadingCostume: boolean = false;
  costumeDto: CostumeDto = new CostumeDto();
  objectForm: FormGroup;
  filesUpload: Array<File> = [];
  products$: Observable<any[]>;
  sections: SectionDto[] = [];

  constructor(public injector: Injector, private formBuilder: FormBuilder) {
    super(injector);

    if (this.router.url.includes('update')) {
      this.isUpdate = true;
      this.activatedRoute.paramMap.subscribe(params => {
        this.costumeId = Number(params.get('costumeId'));
        this.loadDataById(this.costumeId);
      });
    }
    else if (this.router.url.includes('create')) {
      this.subheaderService.setSubheaderVars({
        addBtnUrl: null,
        addBtnPermission: [],
        title: 'Add new costume',
        objectDetails: null
      });
    }

  }

  ngOnInit() {

    this.objectForm = this.formBuilder.group({
      name: new FormControl(null, [Validators.required, Validators.maxLength(100)]),
      gender: new FormControl('Male', [Validators.required]),
      price: new FormControl(null, [Validators.required]),
      url: new FormControl(null, [Validators.required]),
      isActive: new FormControl(true, [Validators.required]),
      outOfStock: new FormControl(false, [Validators.required]),
      vatInclusion: new FormControl(false, [Validators.required]),
      sectionId: new FormControl(null, [Validators.required]),
      showPrice: new FormControl(false, []),
      applyMinPayment: new FormControl(false, []),
      minPaymentValue: new FormControl(null, []),
      lineType: new FormControl(null, []),
    });

    this.objectForm.controls['gender'].valueChanges
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(gender => {
      this.objectForm.controls['sectionId'].patchValue(null);
      this.objectForm.controls['lineType'].patchValue(null);
      this.loadSections(gender);
    });

    this.objectForm.controls['sectionId'].valueChanges
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(sectionId => {
      if(sectionId) {
        if (!this.isUpdate) {
          let section = this.sections.find(x => x.id == sectionId);
          this.objectForm.controls["applyMinPayment"].enable();
          this.objectForm.controls["showPrice"].enable();
          this.objectForm.controls["showPrice"].patchValue(section.showPrice);
          this.objectForm.controls["applyMinPayment"].patchValue(section.applyMinPayment);
          if(!section.showPrice) {
            this.objectForm.controls["showPrice"].disable();
          }
          if(!section.applyMinPayment) {
            this.objectForm.controls["applyMinPayment"].disable();
          }
        }
      }
    });

    this.objectForm.controls['applyMinPayment'].valueChanges
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(applyMinPayment => {

      if(!this.isUpdate) {
        if(this.objectForm.value.sectionId) {
          let selectedSection = this.sections.find(x => x.id == this.objectForm.value.sectionId);
          this.objectForm.controls['minPaymentValue'].patchValue(selectedSection.minPaymentValue);
        }
        else {
          this.objectForm.controls['minPaymentValue'].patchValue(null);
        }
      }

      if(applyMinPayment) {
        this.objectForm.controls['minPaymentValue'].setValidators([Validators.required]);
      } else {
        this.objectForm.controls['minPaymentValue'].clearValidators();
      }
      this.objectForm.controls['minPaymentValue'].updateValueAndValidity();
    });

    this.loadSections('Male');
    this.loadProducts();
  }

  loadSections(gender: string = '') { 
    const url = SectionsController.GetAllSections + `?gender=${gender}`;
    this.httpService.GET(url)
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(res => {
      if(res.isPassed) {
        this.sections = res.data.list;
      } else {
        this.OnIsPassedFalse(res.message);
      }
    }, err => this.OnExceptionError());
  }

  loadProducts() {
    const url = ProductsController.GetAllProducts;
    this.products$ = this.httpService.GET(url).pipe(map((res:any)=> res.data.list));
  }

  loadDataById(id: number) {
    this.loadingCostume = true;
    const url = CostumesController.GetCostumeDetails + `?costumeId=${id}`;
    this.httpService.GET(url)
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(res => {
        if(res.isPassed) {
          
          this.costumeDto = res.data;
          this.loadingCostume = false;
          this.setFormValue();

          this.subheaderService.setSubheaderVars({
            addBtnUrl: null,
            addBtnPermission: [],
            title: 'Update costume',
            objectDetails: {name: `${this.costumeDto.name}`, logoPath: null}
          });

        } else {
          this.OnIsPassedFalse(res.message);
        }
      }, err => this.OnExceptionError());

  }

  setFormValue() {
    this.objectForm.controls["name"].patchValue(this.costumeDto.name);
    this.objectForm.controls["gender"].patchValue(this.costumeDto.gender);
    this.objectForm.controls["price"].patchValue(this.costumeDto.price);
    this.objectForm.controls["url"].patchValue(this.costumeDto.url);
    this.objectForm.controls["vatInclusion"].patchValue(this.costumeDto.vatInclusion);
    this.objectForm.controls["isActive"].patchValue(this.costumeDto.isActive);
    this.objectForm.controls["sectionId"].patchValue(this.costumeDto.sectionId);
    this.objectForm.controls["showPrice"].patchValue(this.costumeDto.showPrice);
    this.objectForm.controls["applyMinPayment"].patchValue(this.costumeDto.applyMinPayment);
    this.objectForm.controls["minPaymentValue"].patchValue(this.costumeDto.minPaymentValue);
    this.objectForm.controls["lineType"].patchValue(this.costumeDto.lineType);
    this.objectForm.controls["outOfStock"].patchValue(this.costumeDto.outOfStock);
    this._ref.detectChanges();

    setTimeout(() => {
      this.costumeProductComponent.productDtos = this.costumeDto.costumeProductDtos;
      this._ref.detectChanges();
    }, 1000);
    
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

          let attchDto: CostumeAttachmentDto = new CostumeAttachmentDto();
          attchDto.attachmentName = event.target.files[i].name;
          attchDto.extensionFormat = event.target.files[i].name.substr(event.target.files[i].name.lastIndexOf('.') + 1);
          attchDto.attachmentSize = event.target.files[i].size;
          this.costumeDto.costumeAttachmentDtos.unshift(attchDto);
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
    const index = this.costumeDto.costumeAttachmentDtos.indexOf(file);

    if(this.costumeDto.costumeAttachmentDtos[index].id && this.costumeDto.costumeAttachmentDtos[index].id > 0) {
      this.costumeDto.costumeAttachmentDtos[index].isDeleted = true;
    } else {
      this.costumeDto.costumeAttachmentDtos.splice(index, 1);
      this.removeFileFromFileList(file.attachmentName);
    }
    this._ref.detectChanges();
  }

  submitForm() {

    if(!this.objectForm.value.sectionId) {
      this.toastrService.error('Choose section first');
      return;
    }
    if(this.objectForm.value.gender == 'Female' && !this.objectForm.value.lineType) {
      this.toastrService.error('Choose line type first');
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

    this.costumeDto.name    = this.objectForm.value.name;
    this.costumeDto.gender  = this.objectForm.value.gender;
    this.costumeDto.price = this.objectForm.value.price;
    this.costumeDto.url = this.objectForm.value.url;
    this.costumeDto.isActive  = this.objectForm.value.isActive;
    this.costumeDto.vatInclusion  = this.objectForm.value.vatInclusion;
    this.costumeDto.sectionId  = this.objectForm.value.sectionId;
    this.costumeDto.showPrice  = this.objectForm.value.showPrice;
    this.costumeDto.applyMinPayment  = this.objectForm.value.applyMinPayment;
    this.costumeDto.minPaymentValue  = this.objectForm.value.minPaymentValue;
    this.costumeDto.lineType = this.objectForm.value.lineType;
    this.costumeDto.outOfStock = this.objectForm.value.outOfStock;

    let prooductIdsRedun = this.costumeProductComponent.productDtos.filter(x => x.id == 0 && x.isDeleted).map(x => x.productId);
    this.costumeDto.costumeProductDtos = this.costumeProductComponent.productDtos.filter(x => !prooductIdsRedun.includes(x.productId));

    let formData:FormData = new FormData();
    if(this.filesUpload && this.filesUpload.length > 0) {
      for (let i = 0; i < this.filesUpload.length; i++)
        formData.append('file_upload' + i, this.filesUpload[i], this.filesUpload[i].name);
    }
    formData.append('costumeDto', JSON.stringify(this.costumeDto));

    if(this.isUpdate) {

      this.httpService.PUT(CostumesController.UpdateCostume, formData, true)
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe(res => {
        
        if(res.isPassed) {
          this.router.navigate(['/operation/costumes']);
        } else {
          this.OnIsPassedFalse(res.message);
        }

      }, err => this.OnExceptionError());

    } else {

      this.costumeDto.id = 0;

      this.httpService.POST(CostumesController.CreateCostume, formData, true)
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe(res => {
        
        if(res.isPassed) {
          this.router.navigate(['/operation/costumes']);
        } else {
          this.OnIsPassedFalse(res.message);
        }

      }, err => this.OnExceptionError());

    }

  }

}
