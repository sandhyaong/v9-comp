import { Component, OnInit, Injector } from '@angular/core';
import { BaseService } from '../../../../../services/base.service';
import { DeliveryPolicyDto } from '../../../../../models/setting/DeliveryPolicy';
import { FormGroup, FormBuilder, FormControl, Validators, AbstractControl } from '@angular/forms';
import { takeUntil, map } from 'rxjs/operators';
// APIs
import { DeliveryPoliciesController } from '../../../../../APIs/DeliveryPoliciesController';

@Component({
  selector: 'kt-create-update-delivery-policy',
  templateUrl: './create-update-delivery-policy.component.html',
  styleUrls: ['./create-update-delivery-policy.component.scss']
})
export class CreateUpdateDeliveryPolicyComponent extends BaseService implements OnInit {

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
  deliveryPolicyId: number;
  loadingDeliveryPolicy: boolean = false;
  deliveryPolicyDto: DeliveryPolicyDto = new DeliveryPolicyDto();
  objectForm: FormGroup;

  constructor(public injector: Injector, private formBuilder: FormBuilder) {
    super(injector);

    if (this.router.url.includes('update')) {
      this.isUpdate = true;
      this.activatedRoute.paramMap.subscribe(params => {
        this.deliveryPolicyId = Number(params.get('deliveryPolicyId'));
        this.loadDataById(this.deliveryPolicyId);
      });
    }
    else if (this.router.url.includes('create')) {
      this.subheaderService.setSubheaderVars({
        addBtnUrl: null,
        addBtnPermission: [],
        title: 'New Delivery Policy',
        objectDetails: null
      });
    }

  }

  ngOnInit() {

    this.objectForm = this.formBuilder.group({
      header: new FormControl(null, [Validators.required, Validators.maxLength(100)]),
    });

  }

  loadDataById(id: number) {
    this.loadingDeliveryPolicy = true;
    const url = DeliveryPoliciesController.GetDeliveryPolicyDetails + `?deliveryPolicyId=${id}`;
    this.httpService.GET(url)
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(res => {
        if(res.isPassed) {
          
          this.deliveryPolicyDto = res.data;
          this.loadingDeliveryPolicy = false;
          this.setFormValue();

          this.subheaderService.setSubheaderVars({
            addBtnUrl: null,
            addBtnPermission: [],
            title: 'Edit Delivery Policy',
            objectDetails: {name: `${this.deliveryPolicyDto.header}`, logoPath: null}
          });

        } else {
          this.OnIsPassedFalse(res.message);
        }
      }, err => this.OnExceptionError());

  }

  setFormValue() {
    this.objectForm.controls["header"].patchValue(this.deliveryPolicyDto.header);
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

    if(!this.deliveryPolicyDto.description) {
      this.toastrService.error('Description is required');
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

    this.deliveryPolicyDto.header    = this.objectForm.value.header;

    if(this.isUpdate) {

      this.httpService.PUT(DeliveryPoliciesController.UpdateDeliveryPolicy, this.deliveryPolicyDto)
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe(res => {
        
        if(res.isPassed) {
          this.router.navigate(['/management/delivery-policies']);
        } else {
          this.OnIsPassedFalse(res.message);
        }

      }, err => this.OnExceptionError());

    } else {

      this.deliveryPolicyDto.id = 0;

      this.httpService.POST(DeliveryPoliciesController.CreateDeliveryPolicy, this.deliveryPolicyDto)
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe(res => {
        
        if(res.isPassed) {
          this.router.navigate(['/management/delivery-policies']);
        } else {
          this.OnIsPassedFalse(res.message);
        }

      }, err => this.OnExceptionError());

    }

  }
}