import { Component, OnInit, Injector } from '@angular/core';
import { BaseService } from '../../../../../services/base.service';
import { ProductDto, ProductAttachmentDto, ProductSizeDto } from '../../../../../models/product/Product';
import { FormGroup, FormBuilder, FormControl, Validators, AbstractControl } from '@angular/forms';
import { takeUntil, map } from 'rxjs/operators';
// APIs
import { ProductsController } from '../../../../../APIs/ProductsController';
import { ProductTypesController } from '../../../../../APIs/ProductTypesController';
import { SizesController } from '../../../../../APIs/SizesController';
import { ColorsController } from '../../../../../APIs/ColorsController';
import { Observable } from 'rxjs';

@Component({
  selector: 'kt-create-update-product',
  templateUrl: './create-update-product.component.html',
  styleUrls: ['./create-update-product.component.scss']
})
export class CreateUpdateProductComponent extends BaseService implements OnInit {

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
  productId: number;
  loadingProduct: boolean = false;
  productDto: ProductDto = new ProductDto();
  objectForm: FormGroup;
  filesUpload: Array<File> = [];
  productTypes: any[];
  sizes$: Observable<any[]>;
  colors$: Observable<any[]>;

  constructor(public injector: Injector, private formBuilder: FormBuilder) {
    super(injector);

    if (this.router.url.includes('update')) {
      this.isUpdate = true;
      this.activatedRoute.paramMap.subscribe(params => {
        this.productId = Number(params.get('productId'));
        this.loadDataById(this.productId);
      });
    }
    else if (this.router.url.includes('create')) {
      this.subheaderService.setSubheaderVars({
        addBtnUrl: null,
        addBtnPermission: [],
        title: 'New Product',
        objectDetails: null
      });
    }

  }

  ngOnInit() {

    this.objectForm = this.formBuilder.group({
      name: new FormControl(null, [Validators.required, Validators.maxLength(100)]),
      colorId: new FormControl(null, [Validators.required]),
      productTypeId: new FormControl(null, [Validators.required]),
      sizeIds: new FormControl(null, []),
      gender: new FormControl('Male', [Validators.required]),
      price: new FormControl(null, [Validators.required]),
      vatInclusion: new FormControl(false, []),
      isMerchanidise: new FormControl(false, []),
      isActive: new FormControl(true, [Validators.required]),
    });

    this.objectForm.controls['productTypeId'].valueChanges
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe(productTypeId => {
        this.objectForm.controls['sizeIds'].patchValue(null);
        if (productTypeId && productTypeId > 0 && this.productTypes) {
          let pType = this.productTypes.find(x => x.id == productTypeId);
          this.loadSizes(pType.sizeTypeId);
        }
      });

    this.loadProductTypes();
    this.loadColors();
  }

  loadProductTypes() {
    const url = ProductTypesController.GetAllProductTypesAsDrp;
    this.httpService.GET(url)    
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(res => {
        if(res.isPassed) {
          this.productTypes = res.data;
        } else {
          this.OnIsPassedFalse(res.message);
        }
      }, err => this.OnExceptionError());
  }
  loadSizes(sizeTypeId: number) {
    const url = SizesController.GetAllSizesAsDrp + `?sizeTypeId=${sizeTypeId}`;
    this.sizes$ = this.httpService.GET(url).pipe(map((res:any) => res.data));
  }
  loadColors() {
    const url = ColorsController.GetAllColorsAsDrp;
    this.colors$ = this.httpService.GET(url).pipe(map((res:any) => res.data));
  }

  loadDataById(id: number) {
    this.loadingProduct = true;
    const url = ProductsController.GetProductDetails + `?productId=${id}`;
    this.httpService.GET(url)
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(res => {
        if(res.isPassed) {
          
          this.productDto = res.data;
          this.loadingProduct = false;
          this.setFormValue();

          this.subheaderService.setSubheaderVars({
            addBtnUrl: null,
            addBtnPermission: [],
            title: 'Edit Product',
            objectDetails: {name: `${this.productDto.name}`, logoPath: null}
          });

        } else {
          this.OnIsPassedFalse(res.message);
        }
      }, err => this.OnExceptionError());

  }

  setFormValue() {
    this.objectForm.controls["name"].patchValue(this.productDto.name);
    this.objectForm.controls["gender"].patchValue(this.productDto.gender);
    this.objectForm.controls["colorId"].patchValue(this.productDto.colorId);
    this.objectForm.controls["productTypeId"].patchValue(this.productDto.productTypeId);
    this.objectForm.controls["price"].patchValue(this.productDto.price);
    this.objectForm.controls["vatInclusion"].patchValue(this.productDto.vatInclusion);
    this.objectForm.controls["isMerchanidise"].patchValue(this.productDto.isMerchanidise);
    this.objectForm.controls["isActive"].patchValue(this.productDto.isActive);
    let sizeIds = this.productDto.productSizeDtos.map(x => {
      return x.sizeId;
    })
    this.objectForm.controls["sizeIds"].patchValue(sizeIds);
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

          let attchDto: ProductAttachmentDto = new ProductAttachmentDto();
          attchDto.attachmentName = event.target.files[i].name;
          attchDto.extensionFormat = event.target.files[i].name.substr(event.target.files[i].name.lastIndexOf('.') + 1);
          attchDto.attachmentSize = event.target.files[i].size;
          this.productDto.productAttachmentDtos.unshift(attchDto);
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
    const index = this.productDto.productAttachmentDtos.indexOf(file);

    if(this.productDto.productAttachmentDtos[index].id && this.productDto.productAttachmentDtos[index].id > 0) {
      this.productDto.productAttachmentDtos[index].isDeleted = true;
    } else {
      this.productDto.productAttachmentDtos.splice(index, 1);
      this.removeFileFromFileList(file.attachmentName);
    }
    this._ref.detectChanges();
  }

  submitForm() {

    if(!this.objectForm.value.colorId) {
      this.toastrService.error('Choose color first');
      return;
    }
    if(!this.objectForm.value.productTypeId) {
      this.toastrService.error('Choose product type first');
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

    this.productDto.name    = this.objectForm.value.name;
    this.productDto.gender  = this.objectForm.value.gender;
    this.productDto.price = this.objectForm.value.price;
    this.productDto.productTypeId  = this.objectForm.value.productTypeId;
    this.productDto.colorId  = this.objectForm.value.colorId;
    this.productDto.isMerchanidise  = this.objectForm.value.isMerchanidise;
    this.productDto.vatInclusion  = this.objectForm.value.vatInclusion;
    this.productDto.isActive  = this.objectForm.value.isActive;
    if(this.objectForm.value.sizeIds) {
      this.productDto.productSizeDtos = this.objectForm.value.sizeIds.map(x => {
        let sizeDto: ProductSizeDto = new ProductSizeDto();
        sizeDto.sizeId = Number(x);
        return sizeDto;
      });
    }

    let formData:FormData = new FormData();
    if(this.filesUpload && this.filesUpload.length > 0) {
      for (let i = 0; i < this.filesUpload.length; i++)
        formData.append('file_upload' + i, this.filesUpload[i], this.filesUpload[i].name);
    }
    formData.append('productDto', JSON.stringify(this.productDto));

    if(this.isUpdate) {

      this.httpService.PUT(ProductsController.UpdateProduct, formData, true)
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe(res => {
        
        if(res.isPassed) {
          this.router.navigate(['/operation/products']);
        } else {
          this.OnIsPassedFalse(res.message);
        }

      }, err => this.OnExceptionError());

    } else {

      this.productDto.id = 0;

      this.httpService.POST(ProductsController.CreateProduct, formData, true)
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe(res => {
        
        if(res.isPassed) {
          this.router.navigate(['/operation/products']);
        } else {
          this.OnIsPassedFalse(res.message);
        }

      }, err => this.OnExceptionError());

    }

  }

  // Lookup
  onColorNotify(message:string): void {
    this.modalService.dismissAll();
    this.loadColors();
  }
  onProductTypeNotify(message:string): void {
    this.modalService.dismissAll();
    this.loadProductTypes();
  }

}
