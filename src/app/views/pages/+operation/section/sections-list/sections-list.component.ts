import { Component, OnInit, Injector } from '@angular/core';
import { BaseService } from '../../../../../services/base.service';
import { SectionDto, SectionFilterDto } from '../../../../../models/section/Section';
import { takeUntil, map } from 'rxjs/operators';
// APIs
import { SectionsController } from '../../../../../APIs/SectionsController';
import { CarnivalPeriodsController } from '../../../../../APIs/CarnivalPeriodsController';
import { Observable } from 'rxjs';

@Component({
  selector: 'kt-sections-list',
  templateUrl: './sections-list.component.html',
  styleUrls: ['./sections-list.component.scss']
})
export class SectionsListComponent extends BaseService implements OnInit {

  loading: boolean = false;
  actionForAll: boolean = false;
  activeValue: boolean = false;
  carnivalPeriods$: Observable<any[]>;
  clickedRecord: SectionDto = new SectionDto();
  singleDeletion: boolean = true;
  newName: string = null;

  constructor(public injector: Injector) {
    super(injector, { dataUrl: SectionsController.GetAllSections, filterDto: new SectionFilterDto() });

    this.subheaderService.setSubheaderVars({
      addBtnUrl: '/operation/sections/create',
      addBtnPermission: ['SuperAdmin', 'LocalAdmin'],
      title: 'Sections',
      objectDetails: null
    });
  }

  ngOnInit() {

    this.loadCarnivalPeriods();
    this.getPage(1);

  }

  loadCarnivalPeriods() {
    this.carnivalPeriods$ = this.httpService.GET(CarnivalPeriodsController.GetAllCarnivalPeriodsAsDrp).pipe(map((res:any) => res.data));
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

    const url = SectionsController.RemoveSection + `?sectionId=${this.clickedRecord.id}`;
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
      this.toastrService.error('Select the section first');
      return;
    }
    if(!this.newName) {
      this.toastrService.error('Type a name first');
      return;
    }

    const url = SectionsController.DuplicateSection + `?sectionId=${this.clickedRecord.id}&name=${this.newName}`;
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
