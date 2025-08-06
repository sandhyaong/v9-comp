import { Component, OnInit, Injector, ViewChild } from '@angular/core';
import { BaseService } from '../../../../services/base.service';
import { LookupDto, LookupFilterDto, Lookups, LookupObject } from '../../../../models/lookup/Lookup';
import { takeUntil } from 'rxjs/operators';
import { LookupModalComponent } from './lookup-modal.component'
import { HumanizePipe } from '../../../../pipes/humanizePipe';
import { SizeTypeEnum } from '../../../../models/enum/Enums';


@Component({
  selector: 'kt-lookup',
  templateUrl: './lookup.component.html',
  styleUrls: ['./lookup.component.scss']
})
export class LookupComponent extends BaseService implements OnInit {

  @ViewChild(LookupModalComponent, {static: false}) lookupModalComponent: LookupModalComponent;

  lookupName: string;
  selectedLookup: LookupObject = new LookupObject();
  isUpdate: boolean = false;
  clickedRecordId: number;
  singleDeletion: boolean = true;
  lookupDto: LookupDto = new LookupDto();
  sizeTypeEnum = SizeTypeEnum;
  
  constructor(public injector: Injector, private humanizePipe: HumanizePipe) {
    super(injector, { dataUrl: null, filterDto: new LookupFilterDto() });

    this.activatedRoute.paramMap
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(params => {
      this.lookupName = params.get('lookupName');

      this.subheaderService.setSubheaderVars({
        addBtnUrl: null,
        addBtnPermission: [],
        title: this.humanizePipe.transform(this.lookupName),
        objectDetails: {name: null, logoPath: null}
      });
      
      console.log(this.lookupName)
      this.selectedLookup = new Lookups().getLookupByName(this.lookupName);
      if(this.selectedLookup) {
        this.dataUrl = this.selectedLookup.getAllUrl;
        this.getPage(1);
      }

    });

  }

  ngOnInit() {
  }


  onNotify(message:string): void {
    this.modalService.dismissAll();
    this.getPage(1);
  }

  openModalInCreateMode(isCreateMode: boolean, record: LookupDto = null) {

    if(isCreateMode) {
      this.isUpdate = false;
      this.lookupDto = new LookupDto();
    } else {
      this.isUpdate = true;
      this.lookupDto = record;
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
      const msg  = 'Please select item to be deleted first';
      this.toastrService.error(msg);
      return;
    }

    const url = this.selectedLookup.removeUrl + `?lookupId=${this.clickedRecordId}`;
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
      const msg  = 'Please select item to be deleted first';
      this.toastrService.error(msg);
      return;
    }

    this.loading = true;
    this.httpService.DELETE(this.selectedLookup.removeRangeUrl, this.selectedIds)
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
