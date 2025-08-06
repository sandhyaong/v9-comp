import { Component, OnInit, Injector } from '@angular/core';
import { BaseService } from '../../../../../services/base.service';
import { VendorFilterDto } from '../../../../../models/product/Vendor';
import { takeUntil, map } from 'rxjs/operators';
// APIs
import { VendorsController } from '../../../../../APIs/VendorsController';
import { LookupController } from '../../../../../APIs/LookupController';
import { Observable } from 'rxjs';

@Component({
  selector: 'kt-vendors-list',
  templateUrl: './vendors-list.component.html',
  styleUrls: ['./vendors-list.component.scss']
})
export class VendorsListComponent extends BaseService implements OnInit {

  clickedRecordId: number;
  singleDeletion: boolean = true;
  // load Drp
  countries$: Observable<any[]>;
  
  constructor(public injector: Injector) {
    super(injector, { dataUrl: VendorsController.GetAllVendors, filterDto: new VendorFilterDto() });

    this.subheaderService.setSubheaderVars({
      addBtnUrl: '/operation/vendors/create',
      addBtnPermission: ['SuperAdmin', 'LocalAdmin'],
      title: 'Vendors',
      objectDetails: null
    });
  }

  ngOnInit() {
    this.getPage(1);
    this.loadCountries();
  }

  loadCountries() {
    this.countries$ = this.httpService.GET(LookupController.CountriesDropDown).pipe(map((res:any) => res.data));
  }

  delete() {
    if(this.singleDeletion) {
      this.deleteSingle();
    } else {
      // this.deleteRange();
    }
  }

  deleteSingle() {

    if(!this.singleDeletion && !this.clickedRecordId) {
      const msg  = this.translate.instant('VALIDATION.SELECT_ITEM_TO_DELETE');
     this.toastrService.error(msg);
      return;
    }

    const url = VendorsController.RemoveVendor + `?vendorId=${this.clickedRecordId}`;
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


}
