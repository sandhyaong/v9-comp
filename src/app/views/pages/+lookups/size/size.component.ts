import { Component, OnInit, Injector } from '@angular/core';
import { BaseService } from '../../../../services/base.service';
import { SizeFilterDto, SizeDto } from '../../../../models/lookup/Size';
import { SizeTypeEnum } from '../../../../models/enum/Enums';
import { SizesController } from '../../../../APIs/SizesController';
import { VendorSizesController } from '../../../../APIs/VendorSizesController';
import { takeUntil, map } from 'rxjs/operators';
import { Observable } from 'rxjs';

@Component({
  selector: 'kt-size',
  templateUrl: './size.component.html',
  styleUrls: ['./size.component.scss']
})
export class SizeComponent extends BaseService implements OnInit {

  isUpdate: boolean = false;
  sizeDto: SizeDto = new SizeDto();
  clickedRecordId: number;
  singleDeletion: boolean = true;
  sizeTypeEnum = SizeTypeEnum;
  vendorSizes$: Observable<any[]>;

  constructor(public injector: Injector) {
    super(injector, { dataUrl: SizesController.GetAllSizes, filterDto: new SizeFilterDto() });
    this.subheaderService.setSubheaderVars({
      addBtnUrl: null,
      addBtnPermission: [],
      title: 'Sizes',
      objectDetails: null
    });
  }

  ngOnInit() {
    this.getPage(1);
    this.loadVendorSizes();
  }

  loadVendorSizes() {
    this.vendorSizes$ = this.httpService.GET(VendorSizesController.GetAllVendorSizesAsDrp).pipe(map((res:any) => res.data));
  }


  openModalInCreateMode(isCreateMode: boolean, record: SizeDto = null) {

    if(isCreateMode) {
      this.isUpdate = false;
      this.sizeDto = new SizeDto();
    } else {
      this.isUpdate = true;
      this.sizeDto = record;
    }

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

    const url = SizesController.RemoveSize + `?sizeId=${this.clickedRecordId}`;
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
    this.httpService.DELETE(SizesController.RemoveMultipleSizes, this.selectedIds)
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

  onSizeNotify(message:string): void {
    this.modalService.dismissAll();
    this.getPage(1);
  }

}
