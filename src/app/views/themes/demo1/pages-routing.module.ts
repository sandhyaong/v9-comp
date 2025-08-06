// Angular
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
// Components
import { BaseComponent } from './base/base.component';
import { ErrorPageComponent } from './content/error-page/error-page.component';
// Auth
import { AuthGuard } from '../../../services/auth.guard';

const routes: Routes = [
	{
		path: '',
		component: BaseComponent,
		canActivate: [AuthGuard],
		children: [
			// Dashboard Module
			{
				path: 'dashboard',
				loadChildren: () => import('../../pages/dashboard/dashboard.module').then(m => m.DashboardModule)
			},
			// Lookups Module
			{
				path: 'lookups',
				loadChildren: () => import('../../pages/+lookups/lookups.module').then(m => m.LookupsModule)
			},
			// Security Module
			{
				path: 'security',
				loadChildren: () => import('../../pages/+security/security.module').then(m => m.SecurityModule)
			},
			// Support Module
			{
				path: 'support',
				loadChildren: () => import('../../pages/+support/support.module').then(m => m.SupportModule)
			},
			// Payment Module
			{
				path: 'payment',
				loadChildren: () => import('../../pages/+payment/payment.module').then(m => m.PaymentModule)
			},
			// Operation Module
			{
				path: 'operation',
				loadChildren: () => import('../../pages/+operation/operation.module').then(m => m.OperationModule)
			},
			// Management Module
			{
				path: 'management',
				loadChildren: () => import('../../pages/+management/management.module').then(m => m.ManagementModule)
			},
			// Error Module
			{
				path: 'error/403',
				component: ErrorPageComponent,
				data: {
					'type': 'error-v6',
					'code': 403,
					'title': '403... Access forbidden',
					'desc': 'Looks like you don\'t have permission to access for requested page.<br> Please, contact administrator'
				}
			},
			{path: 'error/:type', component: ErrorPageComponent},
			{path: '', redirectTo: 'dashboard', pathMatch: 'full'},
			{path: '**', redirectTo: 'dashboard', pathMatch: 'full'}
		]
	},
];

@NgModule({
	imports: [RouterModule.forChild(routes)],
	exports: [RouterModule]
})
export class PagesRoutingModule {
}
