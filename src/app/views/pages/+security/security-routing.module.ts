// Angular
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
// Guards
import { AuthGuard } from '../../../services/auth.guard';
import { NgxPermissionsGuard } from 'ngx-permissions';
// Loading
import { LoadingSpinnerComponent } from '../../../directives/loading-spinner/loading-spinner.component';

// Forbidden
import { ForbiddenComponent } from './forbidden/forbidden.component';
// Audits
import { AuditsListComponent } from '././../../../directives/audit/audits-list/audits-list.component';
// User
import { ProfileComponent } from './profile/profile.component';
import { UsersListComponent } from './user/users-list/users-list.component';
import { CreateUpdateUserComponent } from './user/create-update-user/create-update-user.component';
// User Audits
import { UserAuditsComponent } from './user/user-audits/user-audits.component';
import { UserActivitiesComponent } from './user/user-activities/user-activities.component';


const routes: Routes = [
	// Loading
	{path: 'loading', component: LoadingSpinnerComponent},
	// Forbidden
	{path: 'forbidden-page', component: ForbiddenComponent},
	// Audits
	{
		path: 'audits/:objectId/:objectType/:objectName',
		component: AuditsListComponent, 
		canActivate: [AuthGuard], 
	},

	// User
	{
		path: 'profile', 
		component: ProfileComponent, 
		canActivate: [AuthGuard] 
	},
	{
		path: 'users', 
		component: UsersListComponent, 
		canActivate: [AuthGuard, NgxPermissionsGuard], 
		data: { permissions: { only: ['SuperAdmin', 'LocalAdmin'], redirectTo: '/security/forbidden-page' } }
	},
	{
		path: 'users/create', 
		component: CreateUpdateUserComponent, 
		canActivate: [AuthGuard, NgxPermissionsGuard], 
		data: { permissions: { only: ['SuperAdmin', 'LocalAdmin'], redirectTo: '/security/forbidden-page' } }
	},
	{
		path: 'users/create-local-admin/:companyId', 
		component: CreateUpdateUserComponent, 
		canActivate: [AuthGuard, NgxPermissionsGuard], 
		data: { permissions: { only: ['SuperAdmin', 'LocalAdmin'], redirectTo: '/security/forbidden-page' } }
	},
	{
		path: 'users/update/:userId', 
		component: CreateUpdateUserComponent, 
		canActivate: [AuthGuard, NgxPermissionsGuard], 
		data: { permissions: { only: ['SuperAdmin', 'LocalAdmin'], redirectTo: '/security/forbidden-page' } }
	},
	// User Audits
	{
		path: 'users/audits/:id', 
		component: UserAuditsComponent, 
		canActivate: [AuthGuard, NgxPermissionsGuard], 
		data: { permissions: { only: ['SuperAdmin', 'LocalAdmin'], redirectTo: '/security/forbidden-page' } }
	},
	{
		path: 'users/activity', 
		component: UserActivitiesComponent, 
		canActivate: [AuthGuard, NgxPermissionsGuard], 
		data: { permissions: { only: ['SuperAdmin', 'LocalAdmin'], redirectTo: '/security/forbidden-page' } }
	},
	
];

@NgModule({
	imports: [RouterModule.forChild(routes)],
	exports: [RouterModule]
})
export class SecurityRoutingModule {
}
