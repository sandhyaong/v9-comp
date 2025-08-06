// Angular
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
// Lib
import { MatTabsModule } from '@angular/material/tabs';
import { MatStepperModule } from '@angular/material/stepper';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatListModule } from '@angular/material/list';
// Core Module
import { CoreModule } from '../../../core/core.module';
import { PartialsModule } from '../../partials/partials.module';
// Routing
import { ManagementRoutingModule } from './management-routing.module';
// Shared
import { SharedModule } from '../../shared.module';
// Stripe
import { NgxStripeModule } from 'ngx-stripe';
import { StripePublishableKey } from '../../../../config';

// social-media
import { SocialMediaComponent } from './social-media/social-media.component';
// testimonial
import { CreateUpdateTestimonialComponent } from './testimonial/create-update-testimonial/create-update-testimonial.component';
import { TestimonialsListComponent } from './testimonial/testimonials-list/testimonials-list.component';
// media-list
import { MediaListComponent } from './media/media-list/media-list.component';
import { CreateUpdateMediaComponent } from './media/create-update-media/create-update-media.component';
// event
import { CreateUpdateEventComponent } from './event/create-update-event/create-update-event.component';
import { EventListComponent } from './event/event-list/event-list.component';
// News
import { CreateUpdateArticleComponent } from './article/create-update-article/create-update-article.component';
import { ArticlesListComponent } from './article/articles-list/articles-list.component';
// delivery
import { DeliveryPoliciesListComponent } from './delivery-policy/delivery-policies-list/delivery-policies-list.component';
import { CreateUpdateDeliveryPolicyComponent } from './delivery-policy/create-update-delivery-policy/create-update-delivery-policy.component';
// Setting
import { SettingComponent } from './setting/setting.component';
// Message
import { MessagesListComponent } from './message/messages-list/messages-list.component';
import { CreateUpdateMessageComponent } from './message/create-update-message/create-update-message.component';
// Fulfillment
import { FulfillmentComponent } from './fulfillment/fulfillment.component';
// Contact us
import { ClientMessagesComponent } from './contact-us/client-messages/client-messages.component';
import { CompanyMessagesComponent } from './contact-us/company-messages/company-messages.component';
// delivery notes
import { DeliveryNotesComponent } from './delivery-notes/delivery-notes.component';

@NgModule({
	imports: [
		SharedModule,
		CommonModule,
		PartialsModule,
		CoreModule,
		ManagementRoutingModule,
		
		// Lib
		MatTabsModule,
		MatStepperModule,
		NgxStripeModule.forRoot(StripePublishableKey),
		MatCheckboxModule,
		MatListModule
	],
	providers: [],
	declarations: [

	SocialMediaComponent,

	MediaListComponent,
	CreateUpdateMediaComponent,

	CreateUpdateEventComponent,
	EventListComponent,

	CreateUpdateArticleComponent,
	ArticlesListComponent,

	DeliveryPoliciesListComponent,
	CreateUpdateDeliveryPolicyComponent,
	
	CreateUpdateTestimonialComponent,
	TestimonialsListComponent,
	
	SettingComponent,
	
	MessagesListComponent,
	CreateUpdateMessageComponent,
	FulfillmentComponent,
	ClientMessagesComponent,
	CompanyMessagesComponent,
	DeliveryNotesComponent,

]
})
export class ManagementModule {
}
