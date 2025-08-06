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
  selector: 'kt-daily-orders-costs',
  templateUrl: './daily-orders-costs.component.html',
  styleUrls: ['./daily-orders-costs.component.scss']
})
export class DailyOrdersCostsComponent extends BaseService implements OnInit {

	// Public properties
	chartdata: { labels: string[], datasets: any[] };
	type: string = 'line';
	window: any;

	// Server res
	serverRes: any;
	
  constructor(public injector: Injector, private layoutConfigService: LayoutConfigService) {
    super(injector, { dataUrl: DashboardController.GetDailyOrdersCosts, filterDto: new Object() });
  }

  ngOnInit(): void {
		this.perPage = 15;
    this.getPage(1);
	}

	refreshData(labels: string[], currentData: number[], prevData: number[]) {
		const color = Chart.helpers.color;
		this.chartdata = {
			labels: labels,
			datasets: [
				{
					fill: true,
					// borderWidth: 0,
					backgroundColor: color(this.layoutConfigService.getConfig('colors.state.brand')).alpha(0.6).rgbString(),
					borderColor: color(this.layoutConfigService.getConfig('colors.state.brand')).alpha(0).rgbString(),

					pointHoverRadius: 4,
					pointHoverBorderWidth: 12,
					pointBackgroundColor: Chart.helpers.color('#000000').alpha(0).rgbString(),
					pointBorderColor: Chart.helpers.color('#000000').alpha(0).rgbString(),
					pointHoverBackgroundColor: this.layoutConfigService.getConfig('colors.state.brand'),
					pointHoverBorderColor: Chart.helpers.color('#000000').alpha(0.1).rgbString(),

					data: currentData
				},
				{
					fill: true,
					// borderWidth: 0,
					backgroundColor: color(this.layoutConfigService.getConfig('colors.state.brand')).alpha(0.2).rgbString(),
					borderColor: color(this.layoutConfigService.getConfig('colors.state.brand')).alpha(0).rgbString(),

					pointHoverRadius: 4,
					pointHoverBorderWidth: 12,
					pointBackgroundColor: Chart.helpers.color('#000000').alpha(0).rgbString(),
					pointBorderColor: Chart.helpers.color('#000000').alpha(0).rgbString(),
					pointHoverBackgroundColor: this.layoutConfigService.getConfig('colors.state.brand'),
					pointHoverBorderColor: Chart.helpers.color('#000000').alpha(0.1).rgbString(),

					data: prevData
				}
			]
		};
		this.initChart();
	}

	private initChart() {
		// For more information about the chartjs, visit this link
		// https://www.chartjs.org/docs/latest/getting-started/usage.html

		if(this.window != undefined) {
			this.window.destroy();
		}

		this.window = new Chart('chart2', {
			type: this.type,
			data: this.chartdata,
			options: {
				responsive: true,
				maintainAspectRatio: false,
				legend: false,
				scales: {
					xAxes: [{
						categoryPercentage: 0.35,
						barPercentage: 0.70,
						display: true,
						scaleLabel: {
							display: false,
							labelString: 'Month'
						},
						gridLines: false,
						ticks: {
							display: true,
							beginAtZero: true,
							fontColor: this.layoutConfigService.getConfig('colors.base.shape.3'),
							fontSize: 13,
							padding: 10
						}
					}],
					yAxes: [{
						categoryPercentage: 0.35,
						barPercentage: 0.70,
						display: true,
						scaleLabel: {
							display: false,
							labelString: 'Value'
						},
						gridLines: {
							color: this.layoutConfigService.getConfig('colors.base.shape.2'),
							drawBorder: false,
							offsetGridLines: false,
							drawTicks: false,
							borderDash: [3, 4],
							zeroLineWidth: 1,
							zeroLineColor: this.layoutConfigService.getConfig('colors.base.shape.2'),
							zeroLineBorderDash: [3, 4]
						},
						ticks: {
							// max: 100,
							// stepSize: 10,
							display: true,
							// beginAtZero: true,
							fontColor: this.layoutConfigService.getConfig('colors.base.shape.3'),
							fontSize: 13,
							padding: 10
						}
					}]
				},
				title: {
					display: false
				},
				hover: {
					mode: 'index'
				},
				tooltips: {
					enabled: true,
					intersect: false,
					mode: 'nearest',
					bodySpacing: 5,
					yPadding: 10,
					xPadding: 10,
					caretPadding: 0,
					displayColors: false,
					backgroundColor: this.layoutConfigService.getConfig('colors.state.brand'),
					titleFontColor: '#ffffff',
					cornerRadius: 4,
					footerSpacing: 0,
					titleSpacing: 0
				},
				layout: {
					padding: {
						left: 0,
						right: 0,
						top: 5,
						bottom: 5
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
					this.data = res.data.list;
					this.serverRes = res.data;
					this.refreshData(res.data.lables, res.data.currentData, res.data.prevData);
				} else {
					this.refreshData([], [], []);
				}
				this.loadingData = false;
      }, err => this.OnExceptionError())
  }

}
