// Angular
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
// Guards
import { AuthGuard } from '../../../services/auth.guard';
import { NgxPermissionsGuard } from 'ngx-permissions';


// Components
import { CountriesComponent } from './countries/countries.component';
import { CitesComponent } from './cites/cites.component';
import { SizeComponent } from './size/size.component';
import { LookupComponent } from './lookup/lookup.component';
import { FeesComponent } from './fees/fees.component';
import { CarnivalPeriodsListComponent } from './carnival-period/carnival-periods-list/carnival-periods-list.component';
import { CreateUpdateCarnivalPeriodComponent } from './carnival-period/create-update-carnival-period/create-update-carnival-period.component';
import { RevellerCategoryComponent } from './reveller-category/reveller-category.component';

const routes: Routes = [

	// Country
	{
		path: 'countries',
		component: CountriesComponent,
		canActivate: [AuthGuard, NgxPermissionsGuard], 
		data: { permissions: { only: ['SuperAdmin', 'LocalAdmin'], redirectTo: '/security/forbidden-page' } }
	},
	// cites
	{
		path: 'cites',
		component: CitesComponent,
		canActivate: [AuthGuard, NgxPermissionsGuard], 
		data: { permissions: { only: ['SuperAdmin', 'LocalAdmin'], redirectTo: '/security/forbidden-page' } }
	},
	// sizes
	{
		path: 'sizes',
		component: SizeComponent,
		canActivate: [AuthGuard, NgxPermissionsGuard], 
		data: { permissions: { only: ['SuperAdmin', 'LocalAdmin'], redirectTo: '/security/forbidden-page' } }
	},
	// fees
	{
		path: 'fees',
		component: FeesComponent,
		canActivate: [AuthGuard, NgxPermissionsGuard], 
		data: { permissions: { only: ['SuperAdmin', 'LocalAdmin'], redirectTo: '/security/forbidden-page' } }
	},
	// carnival-periods
	{
		path: 'carnival-periods',
		component: CarnivalPeriodsListComponent,
		canActivate: [AuthGuard, NgxPermissionsGuard], 
		data: { permissions: { only: ['SuperAdmin', 'LocalAdmin'], redirectTo: '/security/forbidden-page' } }
	},
	{
		path: 'carnival-periods/create',
		component: CreateUpdateCarnivalPeriodComponent,
		canActivate: [AuthGuard, NgxPermissionsGuard], 
		data: { permissions: { only: ['SuperAdmin', 'LocalAdmin'], redirectTo: '/security/forbidden-page' } }
	},
	{
		path: 'carnival-periods/update/:carnivalPeriodId',
		component: CreateUpdateCarnivalPeriodComponent,
		canActivate: [AuthGuard, NgxPermissionsGuard], 
		data: { permissions: { only: ['SuperAdmin', 'LocalAdmin'], redirectTo: '/security/forbidden-page' } }
	},
	// reveller-categories
	{
		path: 'reveller-categories',
		component: RevellerCategoryComponent,
		canActivate: [AuthGuard, NgxPermissionsGuard], 
		data: { permissions: { only: ['SuperAdmin', 'LocalAdmin'], redirectTo: '/security/forbidden-page' } }
	},
	// Lookup
	{
		path: 'lookup/:lookupName', 
		component: LookupComponent,
		canActivate: [AuthGuard, NgxPermissionsGuard], 
		data: { permissions: { only: ['SuperAdmin', 'LocalAdmin'], redirectTo: '/security/forbidden-page' } }
	},

];

@NgModule({
	imports: [RouterModule.forChild(routes)],
	exports: [RouterModule]
})
export class LookupsRoutingModule {
}
