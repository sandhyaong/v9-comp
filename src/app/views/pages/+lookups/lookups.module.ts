// Angular
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
// Core Module
import { CoreModule } from '../../../core/core.module';
import { PartialsModule } from '../../partials/partials.module';
// Routing
import { LookupsRoutingModule } from './lookups-routing.module';
// Shared
import { SharedModule } from '../../shared.module';

// Components
import { CountriesComponent } from './countries/countries.component';
import { CitesComponent } from './cites/cites.component';
import { SizeComponent } from './size/size.component';
import { LookupComponent } from './lookup/lookup.component';
import { FeesComponent } from './fees/fees.component';
import { CarnivalPeriodsListComponent } from './carnival-period/carnival-periods-list/carnival-periods-list.component';
import { CreateUpdateCarnivalPeriodComponent } from './carnival-period/create-update-carnival-period/create-update-carnival-period.component';
import { RevellerCategoryComponent } from './reveller-category/reveller-category.component';

@NgModule({
	imports: [
		SharedModule,
		CommonModule,
		PartialsModule,
		CoreModule,
		LookupsRoutingModule
	],
	providers: [],
	declarations: [
		// Components
		CountriesComponent,
		CitesComponent,
		SizeComponent,
		LookupComponent,
		FeesComponent,
		CarnivalPeriodsListComponent,
		CreateUpdateCarnivalPeriodComponent,
		RevellerCategoryComponent
	]
})
export class LookupsModule {
}
