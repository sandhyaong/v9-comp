// Angular
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
// Core Module
import { CoreModule } from '../../../core/core.module';
import { PartialsModule } from '../../partials/partials.module';
// Lib
import { MatTabsModule } from '@angular/material/tabs';
import { MatStepperModule } from '@angular/material/stepper';
// Routing
import { SecurityRoutingModule } from './security-routing.module';
// Shared
import { SharedModule } from '../../shared.module';

// Forbidden
import { ForbiddenComponent } from './forbidden/forbidden.component';
// Profile
import { ProfileComponent } from './profile/profile.component';
import { UpdatePhoneComponent } from './profile/update-phone.component';
// User
import { UsersListComponent } from './user/users-list/users-list.component';
import { CreateUpdateUserComponent } from './user/create-update-user/create-update-user.component';
import { UserTransactionsComponent } from './user/user-audits/user-transactions.component';
import { UserRoleHistoryComponent } from './user/user-audits/user-role-history.component';
import { UserAuditsComponent } from './user/user-audits/user-audits.component';
import { UserActivitiesComponent } from './user/user-activities/user-activities.component';
// Recovery Code
import { RecoveryCodesComponent } from './recovery-codes/recovery-codes.component';

@NgModule({
	imports: [
		SharedModule,
		CommonModule,
		PartialsModule,
		CoreModule,
		SecurityRoutingModule,
		
		// Lib
		MatTabsModule,
		MatStepperModule
	],
	providers: [],
	declarations: [
		//Forbidden
		ForbiddenComponent,
		// Profile
		ProfileComponent,
		UpdatePhoneComponent,
		// User
		UsersListComponent,
		CreateUpdateUserComponent,
		UserTransactionsComponent,
		UserRoleHistoryComponent,
		UserAuditsComponent,
		UserActivitiesComponent,
		// Recovery Code
		RecoveryCodesComponent
	]
})
export class SecurityModule {
}
