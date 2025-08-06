import { Component, OnInit, Injector } from '@angular/core';
import { BaseService } from '../../../../../services/base.service';
import { RevellerFilterDto } from '../../../../../models/reveller/Reveller';
import { takeUntil, map } from 'rxjs/operators';
// APIs
import { RevellersController } from '../../../../../APIs/RevellersController';
import { RevellerCategoriesController } from '../../../../../APIs/RevellerCategoriesController';
import { CarnivalPeriodsController } from '../../../../../APIs/CarnivalPeriodsController';
import { Observable } from 'rxjs';

@Component({
  selector: 'kt-revellers-list',
  templateUrl: './revellers-list.component.html',
  styleUrls: ['./revellers-list.component.scss']
})
export class RevellersListComponent extends BaseService implements OnInit {

  clickedRecordId: number;
  singleDeletion: boolean = true;
  categories$: Observable<any[]>;
  carnivalPeriods$: Observable<any[]>;

  constructor(public injector: Injector) {
    super(injector, { dataUrl: RevellersController.GetAllRevellers, filterDto: new RevellerFilterDto() });

    this.subheaderService.setSubheaderVars({
      addBtnUrl: '/operation/revellers/create',
      addBtnPermission: ['SuperAdmin', 'LocalAdmin', 'StandardUser', 'Manager'],
      title: 'Revellers',
      objectDetails: null
    });
  }

  ngOnInit() {
    this.loadCategories();
    this.loadCarnivalPeriods();
    this.getPage(1);
  }

  loadCarnivalPeriods() {
    this.carnivalPeriods$ = this.httpService.GET(CarnivalPeriodsController.GetAllCarnivalPeriodsAsDrp).pipe(map((res:any) => res.data));
  }

  loadCategories() {
    const url = RevellerCategoriesController.GetAllRevellerCategoriesAsDrp;
    this.categories$ = this.httpService.GET(url).pipe(map((res:any) => res.data));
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

    const url = RevellersController.RemoveReveller + `?revellerId=${this.clickedRecordId}`;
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
