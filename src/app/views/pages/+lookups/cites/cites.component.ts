import { Component, OnInit, Injector } from '@angular/core';
import { BaseService } from '../../../../services/base.service';
import { CityDto, CityFilterDto } from '../../../../models/lookup/City';
import { takeUntil } from 'rxjs/operators';
import { map } from 'rxjs/operators';
import { Observable } from 'rxjs';
// APIs
import { Cites_API , CreateCite_API, UpdateCite_API, DeleteCite_API, DeleteRangeCite_API } from '../../../../APIs/APIs';
import { LookupController } from '../../../../APIs/LookupController';


@Component({
  selector: 'kt-cites',
  templateUrl: './cites.component.html',
  styleUrls: ['./cites.component.scss']
})
export class CitesComponent extends BaseService implements OnInit {

	isUpdate: boolean = false;
	cityDto: CityDto = new CityDto();
	clickedRecordId: number;
	singleDeletion: boolean = true;

  // load Drp
  countries$: Observable<any[]>;

	constructor(public injector: Injector) {
		super(injector, { dataUrl: Cites_API, filterDto: new CityFilterDto() });
    this.subheaderService.setSubheaderVars({
      addBtnUrl: null,
			addBtnPermission: [],
      title: 'Cities',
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

	openModalInCreateMode(isCreateMode: boolean, record: CityDto = null) {

    if(isCreateMode) {
      this.isUpdate = false;
      this.cityDto = new CityDto();
    } else {
      this.isUpdate = true;
      this.cityDto = record;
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
		this.layoutUtilsService.showActionNotification(msg, this.MessageType.Create, 5000, true, false);
		return;
	  }

	  const url = DeleteCite_API + `?cityId=${this.clickedRecordId}`;
	  console.log("MMM",url);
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
		  this.OnIsPassedFalse(String(res.message));
		}
	  });

	}


	deleteRange() {

	  if(this.singleDeletion && this.selectedIds.length == 0) {
		const msg  = this.translate.instant('VALIDATION.SELECT_ITEMS_TO_DELETE');
		this.layoutUtilsService.showActionNotification(msg, this.MessageType.Create, 5000, true, false);
		return;
	  }

	  this.loading = true;
		this.httpService.DELETE(DeleteRangeCite_API, this.selectedIds)
		.pipe(takeUntil(this.ngUnsubscribe))
	  .subscribe(res => {
			if(res.isPassed) {
				this.loading = false;
				this.modalService.dismissAll();
				this.getPage(1);
			} else {
				this.modalService.dismissAll();
				this.OnIsPassedFalse(String(res.message));
			}
	  });

	}

	onCityNotify(message:string): void {
    this.modalService.dismissAll();
    this.getPage(1);
  }

}
