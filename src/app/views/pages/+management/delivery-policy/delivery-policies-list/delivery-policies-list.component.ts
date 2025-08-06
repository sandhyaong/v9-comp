import { Component, OnInit, Injector } from '@angular/core';
import { BaseService } from '../../../../../services/base.service';
import { DeliveryPolicyDto, DeliveryPolicyFilterDto } from '../../../../../models/setting/DeliveryPolicy';
import { DeliveryPoliciesController } from '../../../../../APIs/DeliveryPoliciesController';
import { FormGroup, FormBuilder, FormControl, Validators } from '@angular/forms';
import { takeUntil } from 'rxjs/operators';

@Component({
  selector: 'kt-delivery-policies-list',
  templateUrl: './delivery-policies-list.component.html',
  styleUrls: ['./delivery-policies-list.component.scss']
})
export class DeliveryPoliciesListComponent extends BaseService implements OnInit {

  isUpdate: boolean = false;
  objectForm: FormGroup;
  deliveryPolicyDto: DeliveryPolicyDto = new DeliveryPolicyDto();
  clickedRecordId: number;
  singleDeletion: boolean = true;
  
  constructor(public injector: Injector, private formBuilder: FormBuilder) {
    super(injector, { dataUrl: DeliveryPoliciesController.GetAllDeliveryPolicies, filterDto: new DeliveryPolicyFilterDto() });
    this.subheaderService.setSubheaderVars({
      addBtnUrl: '/management/delivery-policies/create',
      addBtnPermission: ['SuperAdmin', 'LocalAdmin'],
      title: 'Delivery Policies',
      objectDetails: null
    });
  }

  ngOnInit() {
    this.getPage(1);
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

    const url = DeliveryPoliciesController.RemoveDeliveryPolicy + `?deliveryPolicyId=${this.clickedRecordId}`;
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
    this.httpService.DELETE(DeliveryPoliciesController.RemoveMultipleDeliveryPolicy, this.selectedIds)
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

}
