// Angular
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
// Auth
import { AuthGuard } from '../../../services/auth.guard';


import { CreateUpdateTicketComponent } from './create-update-ticket/create-update-ticket.component';
import { TicketsListComponent } from './tickets-list/tickets-list.component';
import { TicketDetailsComponent } from './ticket-details/ticket-details.component';

import { NgxPermissionsGuard } from 'ngx-permissions';


const routes: Routes = [
	{
		path: 'tickets', 
		component: TicketsListComponent, 
		canActivate: [AuthGuard, NgxPermissionsGuard], 
		data: { permissions: { only: ['SuperAdmin', 'LocalAdmin', 'Manager', 'StandardUser'], redirectTo: '/security/forbidden-page' } }
	},
	{
		path: 'tickets/profile', 
		component: TicketsListComponent, 
		canActivate: [AuthGuard], 
	},
	{
		path: 'tickets/create', 
		component: CreateUpdateTicketComponent, 
		canActivate: [AuthGuard, NgxPermissionsGuard], 
		data: { permissions: { only: ['LocalAdmin', 'Manager', 'StandardUser'], redirectTo: '/security/forbidden-page' } }
	},
	{
		path: 'tickets/create/profile', 
		component: CreateUpdateTicketComponent, 
		canActivate: [AuthGuard], 
	},
	{
		path: 'tickets/update/:id', 
		component: CreateUpdateTicketComponent, 
		canActivate: [AuthGuard, NgxPermissionsGuard], 
		data: { permissions: { only: ['SuperAdmin', 'LocalAdmin', 'Manager', 'StandardUser'], redirectTo: '/security/forbidden-page' } }
	},
	{
		path: 'tickets/details/:id', 
		component: TicketDetailsComponent, 
		canActivate: [AuthGuard], 
	}

];

@NgModule({
	imports: [RouterModule.forChild(routes)],
	exports: [RouterModule]
})
export class SupportRoutingModule {
}
