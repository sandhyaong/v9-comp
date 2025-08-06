import { Component, OnInit, Injector } from '@angular/core';
import { BaseService } from '../../../../../services/base.service';
import { ProductFilterDto, ProductDto } from '../../../../../models/product/Product';
import { takeUntil, map } from 'rxjs/operators';
// APIs
import { ProductsController } from '../../../../../APIs/ProductsController';
import { ProductTypesController } from '../../../../../APIs/ProductTypesController';
import { CarnivalPeriodsController } from '../../../../../APIs/CarnivalPeriodsController';
import { Observable } from 'rxjs';

@Component({
  selector: 'kt-products-list',
  templateUrl: './products-list.component.html',
  styleUrls: ['./products-list.component.scss']
})
export class ProductsListComponent extends BaseService implements OnInit {

  clickedRecord: ProductDto = new ProductDto();
  singleDeletion: boolean = true;
  productTypes$: Observable<any[]>;
  carnivalPeriods$: Observable<any[]>;
  newName: string = null;
  newGender: string = null;

  constructor(public injector: Injector) {
    super(injector, { dataUrl: ProductsController.GetAllProducts, filterDto: new ProductFilterDto() });

    this.subheaderService.setSubheaderVars({
      addBtnUrl: '/operation/products/create',
      addBtnPermission: ['SuperAdmin', 'LocalAdmin'],
      title: 'Products',
      objectDetails: null
    });
  }

  ngOnInit() {
    this.loadCarnivalPeriods();
    this.loadProductTypes();
    this.getPage(1);
  }

  loadCarnivalPeriods() {
    this.carnivalPeriods$ = this.httpService.GET(CarnivalPeriodsController.GetAllCarnivalPeriodsAsDrp).pipe(map((res:any) => res.data));
  }

  loadProductTypes() {
    const url = ProductTypesController.GetAllProductTypesAsDrp;
    this.productTypes$ = this.httpService.GET(url).pipe(map((res:any) => res.data));
  }

  delete() {
    if(this.singleDeletion) {
      this.deleteSingle();
    } else {
      // this.deleteRange();
    }
  }

  deleteSingle() {

    if(!this.singleDeletion && !this.clickedRecord.id) {
      const msg  = this.translate.instant('VALIDATION.SELECT_ITEM_TO_DELETE');
     this.toastrService.error(msg);
      return;
    }

    const url = ProductsController.RemoveProduct + `?productId=${this.clickedRecord.id}`;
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


  dublicate() {

    if(!this.clickedRecord.id) {
      this.toastrService.error('Select the product first');
      return;
    }
    if(!this.newName) {
      this.toastrService.error('Type a name first');
      return;
    }
    if(!this.newGender) {
      this.toastrService.error('Select the gender first');
      return;
    }

    const url = ProductsController.DuplicateProduct + `?productId=${this.clickedRecord.id}&name=${this.newName}&gender=${this.newGender}`;
    this.loading = true;
    this.httpService.POST(url)
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(res => {
      if(res.isPassed) {
        this.loading = false;
        this.newName = null;
        this.modalService.dismissAll();
        this.getPage(1);
      } else {
        this.OnIsPassedFalse(res.message);
      }
    }, err => this.OnExceptionError());

  }

}
