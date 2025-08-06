// Angular
import { Component, OnInit, Injector } from '@angular/core';
// Base
import { BaseService } from '../../../services/base.service';
// APIs
import { DashboardController } from '../../../APIs/DashboardController'; 
import { map, takeUntil } from 'rxjs/operators';
import { Observable } from 'rxjs';

@Component({
	selector: 'kt-dashboard',
	templateUrl: './dashboard.component.html',
	styleUrls: ['dashboard.component.scss'],
})
export class DashboardComponent extends BaseService implements OnInit {

	// Card numbers
	cardNumbers: any;
	trendingCostumes: any;
	
	constructor(public injector: Injector) {
		super(injector);

		this.subheaderService.setSubheaderVars({
      addBtnUrl: null,
      addBtnPermission: [],
      title: 'Dashboard',
      objectDetails: null
		});
		
	}

	ngOnInit(): void {
		this.getCardNumbers();
		this.getTrendingCostumes();
	}
 
	getTrendingCostumes() {
    this.loadingData = true;
    const url = DashboardController.GetTrendingCostumes;
    this.httpService.GET(url)
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(res => {
			if(res && res.data) {
				this.trendingCostumes = res.data;
			}
    }, err => this.OnExceptionError());
	}
	
	getCardNumbers() {
    this.loadingData = true;
    const url = DashboardController.GetCardNumbers;
    this.httpService.GET(url)
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(res => {
			if(res && res.data) {
				this.cardNumbers = res.data;
			}
    }, err => this.OnExceptionError());
  }

}
