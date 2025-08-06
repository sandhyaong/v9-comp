// Angular
import { Component, ElementRef, Input, OnInit, ViewChild, Injector } from '@angular/core';
// Layout config
import { LayoutConfigService } from '../../../../core/_base/layout';
// Base
import { BaseService } from '../../../../services/base.service';
// APIs
import { DashboardController } from '../../../../APIs/DashboardController'; 
import { takeUntil } from 'rxjs/operators';


@Component({
  selector: 'kt-daily-orders',
  templateUrl: './daily-orders.component.html',
  styleUrls: ['./daily-orders.component.scss']
})
export class DailyOrdersComponent extends BaseService implements OnInit {

  // Public properties
	chartdata: { labels: string[]; datasets: any[] };
	window: any;
	
	// Server res
	serverRes: any;

  constructor(public injector: Injector, private layoutConfigService: LayoutConfigService) {
    super(injector, { dataUrl: DashboardController.GetDailyOrders, filterDto: new Object() });
  }

	ngOnInit() {
		this.perPage = 15;
		this.getPage(1);
	}

	refreshData(labels: string[], currentData: number[], prevData: number[]) {
    this.chartdata = {
      labels: labels,
      datasets: [
        {
          // label: 'dataset 1',
          backgroundColor: this.layoutConfigService.getConfig('colors.state.success'),
          data: currentData
        }, {
          // label: 'dataset 2',
          backgroundColor: '#f3f3fb',
          data: prevData
        }
      ]
    };

		this.initChartJS();
  }

	/** Init chart */
	initChartJS() {
		// For more information about the chartjs, visit this link
		// https://www.chartjs.org/docs/latest/getting-started/usage.html

		if(this.window != undefined) {
			this.window.destroy();
		}

		this.window = new Chart('chart', {
			type: 'bar',
			data: this.chartdata,
			options: {
				title: {
					display: false,
				},
				tooltips: {
					intersect: false,
					mode: 'nearest',
					xPadding: 10,
					yPadding: 10,
					caretPadding: 10
				},
				legend: {
					display: false
				},
				responsive: true,
				maintainAspectRatio: false,
				barRadius: 4,
				scales: {
					xAxes: [{
						display: true,
						stacked: true,
						gridLines: false,
						ticks : {
							beginAtZero : false,
							padding: 5
						} 
					}],
					yAxes: [{
						display: false,
						stacked: true,
						gridLines: false,
						ticks : {
							beginAtZero : false
						} 
					}]
				},
				layout: {
					padding: {
						left: 0,
						right: 0,
						top: 0,
						bottom: 0
					}
				}
			}
		});

	}

	getPage(page: number) {
    this.loadingData = true;
    this.httpService.GET(this.dataUrl)
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(res => {
			if(res && res.data) {
				this.data = res.data.list || [];
				this.serverRes = res.data;
				this.refreshData(res.data.lables || [], res.data.currentData || [], res.data.prevData || []);
			}
			else {
				this.refreshData([], [], []);
			}
			this.loadingData = false;
      }, err => this.OnExceptionError());
  }
}
