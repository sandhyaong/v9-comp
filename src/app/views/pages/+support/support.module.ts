// Angular
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
// Core Module
import { CoreModule } from '../../../core/core.module';
import { PartialsModule } from '../../partials/partials.module';
// Lib
import { MatTabsModule } from '@angular/material/tabs';
// Routing
import { SupportRoutingModule } from './support-routing.module';
// Shared
import { SharedModule } from '../../shared.module';


import { CreateUpdateTicketComponent } from './create-update-ticket/create-update-ticket.component';
import { TicketsListComponent } from './tickets-list/tickets-list.component';
import { TicketDetailsComponent } from './ticket-details/ticket-details.component';


@NgModule({
	imports: [
		SharedModule,
		CommonModule,
		PartialsModule,
		CoreModule,
		SupportRoutingModule,
		
		// Lib
		MatTabsModule
	],
	providers: [],
	declarations: [
		CreateUpdateTicketComponent,
		TicketsListComponent,
		TicketDetailsComponent,
	]
})
export class SupportModule {
}
