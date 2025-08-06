import { Component, OnInit, Injector, ViewChild } from '@angular/core';
import { BaseService } from '../../../../../services/base.service';
import { OrderDto } from '../../../../../models/order/Order';
import { takeUntil, map, tap } from 'rxjs/operators';
// APIs
import { OrdersController } from '../../../../../APIs/OrdersController';
import { RevellersController } from '../../../../../APIs/RevellersController';
import { Observable } from 'rxjs';
import { FormGroup, FormBuilder, FormControl, Validators, AbstractControl } from '@angular/forms';
import { OrderProductComponent} from './order-product.component';

@Component({
  selector: 'kt-create-update-order',
  templateUrl: './create-update-order.component.html',
  styleUrls: ['./create-update-order.component.scss']
})
export class CreateUpdateOrderComponent extends BaseService implements OnInit {

  @ViewChild(OrderProductComponent, {static: false}) orderProductComponent: OrderProductComponent;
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
  orderId: number;
  loadingOrder: boolean = false;
  orderDto: OrderDto = new OrderDto();
  objectForm: FormGroup;

  // Drp
  revellers$: Observable<any[]>;

  constructor(public injector: Injector, private formBuilder: FormBuilder) {
    super(injector);

    if (this.router.url.includes('update')) {
      this.isUpdate = true;
      this.activatedRoute.paramMap.subscribe(params => {
        this.orderId = Number(params.get('orderId'));
        this.loadDataById(this.orderId);
      });
    }
    else if (this.router.url.includes('create')) {
      this.subheaderService.setSubheaderVars({
        addBtnUrl: null,
        addBtnPermission: [],
        title: 'New Order',
        objectDetails: null
      });
    }

  }

  ngOnInit() {

    this.objectForm = this.formBuilder.group({
      revellerId: new FormControl(null, []),
      couponId: new FormControl(null, []),

      forReveller: new FormControl(true, []),
      name: new FormControl(null, [Validators.maxLength(100)]),
      phone: new FormControl(null, [Validators.maxLength(20)]),
      email: new FormControl(null, [Validators.email, Validators.maxLength(320)]),

      totalPrice: new FormControl(0, []),
      vat: new FormControl(0, []),
      totalExcludedVat: new FormControl(0, []),
      couponDiscount: new FormControl(0, []),
      net: new FormControl(0, []),
      
      discount: new FormControl(0, []),
      discountReason: new FormControl(null, []),
      complimentary: new FormControl(false, [Validators.required]),
      address: new FormControl(null, []),

      // UI
      applyDiscount: new FormControl(false, [Validators.required]),
    });

    this.objectForm.controls['forReveller'].valueChanges
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(forReveller => {

      this.objectForm.controls['revellerId'].patchValue(null);
      this.objectForm.controls['name'].patchValue(null);
      this.objectForm.controls['phone'].patchValue(null);
      this.objectForm.controls['email'].patchValue(null);

      if(forReveller) {
        this.objectForm.controls['revellerId'].setValidators([Validators.required]);
        this.objectForm.controls['name'].clearValidators();
        this.objectForm.controls['phone'].clearValidators();
        this.objectForm.controls['email'].clearValidators();
      } else {
        this.objectForm.controls['revellerId'].clearValidators();
        this.objectForm.controls['name'].setValidators([Validators.required]);
        this.objectForm.controls['phone'].setValidators([Validators.required]);
        this.objectForm.controls['email'].setValidators([Validators.required]);
      }

      this.objectForm.controls['revellerId'].updateValueAndValidity();
      this.objectForm.controls['name'].updateValueAndValidity();
      this.objectForm.controls['phone'].updateValueAndValidity();
      this.objectForm.controls['email'].updateValueAndValidity();

    });

    this.objectForm.controls['discount'].valueChanges
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(discount => {
      if(this.orderProductComponent) {
        this.orderProductComponent.disscount = discount;
      }
    });


    this.loadRevellers();

  }

  loadRevellers() {
    const url = RevellersController.GetAllRevellersAsDrp;
    this.revellers$ = this.httpService.GET(url).pipe(map((res:any)=> res.data));
  }



  loadDataById(id: number) {
    this.loadingOrder = true;
    const url = OrdersController.GetOrderDetails + `?orderId=${id}`;
    this.httpService.GET(url)
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(res => {
        if(res.isPassed) {
          
          this.orderDto = res.data;
          this.loadingOrder = false;
          this.setFormValue();

          this.subheaderService.setSubheaderVars({
            addBtnUrl: null,
            addBtnPermission: [],
            title: 'Edit Order',
            objectDetails: {name: `${this.orderDto.name}`, logoPath: null}
          });

        } else {
          this.OnIsPassedFalse(res.message);
        }
      }, err => this.OnExceptionError());

  }

  setFormValue() {
    this.objectForm.controls["revellerId"].patchValue(this.orderDto.revellerId);
    this.objectForm.controls["couponId"].patchValue(this.orderDto.couponId);
    this.objectForm.controls["forReveller"].patchValue(this.orderDto.forReveller);
    this.objectForm.controls["name"].patchValue(this.orderDto.name);
    this.objectForm.controls["phone"].patchValue(this.orderDto.phone);
    this.objectForm.controls["email"].patchValue(this.orderDto.email);
    this.objectForm.controls["totalPrice"].patchValue(this.orderDto.totalPrice);
    this.objectForm.controls["vat"].patchValue(this.orderDto.vat);
    this.objectForm.controls["totalExcludedVat"].patchValue(this.orderDto.totalExcludedVat);
    this.objectForm.controls["couponDiscount"].patchValue(this.orderDto.couponDiscount);
    this.objectForm.controls["net"].patchValue(this.orderDto.net);
    this.objectForm.controls["discount"].patchValue(this.orderDto.discount);
    this.objectForm.controls["discountReason"].patchValue(this.orderDto.discountReason);
    this.objectForm.controls["complimentary"].patchValue(this.orderDto.complimentary);
    this.objectForm.controls["address"].patchValue(this.orderDto.address);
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

  submitForm() {
    
    if(this.objectForm.getRawValue().forReveller && !this.objectForm.getRawValue().revellerId) {
      this.toastrService.error('Choose reveller first');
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

    this.orderDto.revellerId    = this.objectForm.value.revellerId;
    this.orderDto.couponId  = this.objectForm.value.couponId;
    this.orderDto.forReveller = this.objectForm.value.forReveller;
    this.orderDto.name  = this.objectForm.value.name;
    this.orderDto.phone  = this.objectForm.value.phone;
    this.orderDto.email  = this.objectForm.value.email;
    this.orderDto.totalPrice  = this.objectForm.value.totalPrice;
    this.orderDto.vat  = this.objectForm.value.vat;
    this.orderDto.totalExcludedVat  = this.objectForm.value.totalExcludedVat;
    this.orderDto.couponDiscount  = this.objectForm.value.couponDiscount;
    this.orderDto.net  = this.objectForm.value.net;
    this.orderDto.discount  = this.objectForm.value.discount;
    this.orderDto.discountReason  = this.objectForm.value.discountReason;
    this.orderDto.isOnlineOrder  = false;
    this.orderDto.complimentary  = this.objectForm.value.complimentary;
    this.orderDto.address  = this.objectForm.value.address;
    this.orderDto.isMerch  = false;

    // Order products
    this.orderDto.orderProductDtos = this.orderProductComponent.selectedCostumes;
    this.orderDto.orderProductDtos = this.orderDto.orderProductDtos.concat(this.orderProductComponent.selectedAdditional);
    this.orderProductComponent.selectedCostumes.forEach(cos => {
      this.orderDto.orderProductDtos = this.orderDto.orderProductDtos.concat(cos.defaultProducts);
    });

    if(!this.isUpdate) {

      this.orderDto.id = 0;
      this.httpService.POST(OrdersController.CreateOrder, this.orderDto)
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe(res => {
        
        if(res.isPassed) {
          if(this.orderDto.complimentary) {
            this.router.navigate([`/operation/orders`]);
          } else {
            this.router.navigate([`/operation/orders/${res.data}/payments`]);
          }
        } else {
          this.OnIsPassedFalse(res.message);
        }

      }, err => this.OnExceptionError());

    }

  }


}
