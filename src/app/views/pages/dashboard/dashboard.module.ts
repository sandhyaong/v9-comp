// Angular
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
// Core Module
import { CoreModule } from '../../../core/core.module';
import { PartialsModule } from '../../partials/partials.module';
import { SharedModule } from '../../shared.module';
import { DashboardComponent } from './dashboard.component';
import { BestSellingComponent } from './best-selling/best-selling.component';
import { SectionsStatsComponent } from './sections-stats/sections-stats.component';
import { DailyOrdersComponent } from './daily-orders/daily-orders.component';
import { DailyOrdersCostsComponent } from './daily-orders-costs/daily-orders-costs.component';

@NgModule({
	imports: [
		CommonModule,
		PartialsModule,
		CoreModule,
		SharedModule,
		RouterModule.forChild([
			{
				path: '',
				component: DashboardComponent
			},
		]),
	],
	providers: [],
	declarations: [
		DashboardComponent,
		BestSellingComponent,
		SectionsStatsComponent,
		DailyOrdersComponent,
		DailyOrdersCostsComponent,
	]
})
export class DashboardModule {
}
