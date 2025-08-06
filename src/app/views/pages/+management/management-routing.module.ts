// Angular
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
// Guards
import { AuthGuard } from '../../../services/auth.guard';
import { NgxPermissionsGuard } from 'ngx-permissions';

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
// delivery-notes
import { DeliveryNotesComponent } from './delivery-notes/delivery-notes.component';

const routes: Routes = [
	// Contact us
	{
		path: 'contact-us/client', 
		component: ClientMessagesComponent, 
		canActivate: [AuthGuard, NgxPermissionsGuard], 
		data: { permissions: { only: ['SuperAdmin', 'LocalAdmin'], redirectTo: '/security/forbidden-page' } }  
	},
	{
		path: 'contact-us/company', 
		component: CompanyMessagesComponent, 
		canActivate: [AuthGuard, NgxPermissionsGuard], 
		data: { permissions: { only: ['SuperAdmin', 'LocalAdmin'], redirectTo: '/security/forbidden-page' } }  
	},
	// Fulfillment
	// {
	// 	path: 'fulfillment', 
	// 	component: FulfillmentComponent, 
	// 	canActivate: [AuthGuard, NgxPermissionsGuard], 
	// 	data: { permissions: { only:  ['SuperAdmin', 'LocalAdmin', 'StandardUser', 'Manager'], redirectTo: '/security/forbidden-page' } }  
	// },
	// Setting
	{
		path: 'setting', 
		component: SettingComponent, 
		canActivate: [AuthGuard, NgxPermissionsGuard], 
		data: { permissions: { only: ['SuperAdmin', 'LocalAdmin'], redirectTo: '/security/forbidden-page' } }  
	},
	// social-media
	{
		path: 'social-media', 
		component: SocialMediaComponent, 
		canActivate: [AuthGuard, NgxPermissionsGuard], 
		data: { permissions: { only: ['SuperAdmin', 'LocalAdmin'], redirectTo: '/security/forbidden-page' } }  
	},
	// testimonials
	{
		path: 'testimonials', 
		component: TestimonialsListComponent, 
		canActivate: [AuthGuard, NgxPermissionsGuard], 
		data: { permissions: { only: ['SuperAdmin', 'LocalAdmin'], redirectTo: '/security/forbidden-page' } }  
	},
	{
		path: 'testimonials/create', 
		component: CreateUpdateTestimonialComponent, 
		canActivate: [AuthGuard, NgxPermissionsGuard], 
		data: { permissions: { only: ['SuperAdmin', 'LocalAdmin'], redirectTo: '/security/forbidden-page' } }  
	},
	{
		path: 'testimonials/update/:testimonialId', 
		component: CreateUpdateTestimonialComponent, 
		canActivate: [AuthGuard, NgxPermissionsGuard], 
		data: { permissions: { only: ['SuperAdmin', 'LocalAdmin'], redirectTo: '/security/forbidden-page' } }  
	},
	// message
	{
		path: 'messages', 
		component: MessagesListComponent, 
		canActivate: [AuthGuard, NgxPermissionsGuard], 
		data: { permissions: { only: ['SuperAdmin', 'LocalAdmin'], redirectTo: '/security/forbidden-page' } }  
	},
	{
		path: 'messages/create', 
		component: CreateUpdateMessageComponent, 
		canActivate: [AuthGuard, NgxPermissionsGuard], 
		data: { permissions: { only: ['SuperAdmin', 'LocalAdmin'], redirectTo: '/security/forbidden-page' } }  
	},
	{
		path: 'messages/update/:messageId',
		component: CreateUpdateMessageComponent, 
		canActivate: [AuthGuard, NgxPermissionsGuard], 
		data: { permissions: { only: ['SuperAdmin', 'LocalAdmin'], redirectTo: '/security/forbidden-page' } }  
	},
	// media
	{
		path: 'media', 
		component: MediaListComponent, 
		canActivate: [AuthGuard, NgxPermissionsGuard], 
		data: { permissions: { only: ['SuperAdmin', 'LocalAdmin'], redirectTo: '/security/forbidden-page' } }  
	},
	{
		path: 'media/create', 
		component: CreateUpdateMediaComponent, 
		canActivate: [AuthGuard, NgxPermissionsGuard], 
		data: { permissions: { only: ['SuperAdmin', 'LocalAdmin'], redirectTo: '/security/forbidden-page' } }  
	},
	{
		path: 'media/update/:mediaId', 
		component: CreateUpdateMediaComponent, 
		canActivate: [AuthGuard, NgxPermissionsGuard], 
		data: { permissions: { only: ['SuperAdmin', 'LocalAdmin'], redirectTo: '/security/forbidden-page' } }  
	},
	// event
	{
		path: 'events', 
		component: EventListComponent, 
		canActivate: [AuthGuard, NgxPermissionsGuard], 
		data: { permissions: { only: ['SuperAdmin', 'LocalAdmin'], redirectTo: '/security/forbidden-page' } }  
	},
	{
		path: 'events/create', 
		component: CreateUpdateEventComponent, 
		canActivate: [AuthGuard, NgxPermissionsGuard], 
		data: { permissions: { only: ['SuperAdmin', 'LocalAdmin'], redirectTo: '/security/forbidden-page' } }  
	},
	{
		path: 'events/update/:eventId', 
		component: CreateUpdateEventComponent, 
		canActivate: [AuthGuard, NgxPermissionsGuard], 
		data: { permissions: { only: ['SuperAdmin', 'LocalAdmin'], redirectTo: '/security/forbidden-page' } }  
	},
	// articles
	{
		path: 'articles', 
		component: ArticlesListComponent, 
		canActivate: [AuthGuard, NgxPermissionsGuard], 
		data: { permissions: { only: ['SuperAdmin', 'LocalAdmin'], redirectTo: '/security/forbidden-page' } }  
	},
	{
		path: 'articles/create', 
		component: CreateUpdateArticleComponent, 
		canActivate: [AuthGuard, NgxPermissionsGuard], 
		data: { permissions: { only: ['SuperAdmin', 'LocalAdmin'], redirectTo: '/security/forbidden-page' } }  
	},
	{
		path: 'articles/update/:articleId', 
		component: CreateUpdateArticleComponent, 
		canActivate: [AuthGuard, NgxPermissionsGuard], 
		data: { permissions: { only: ['SuperAdmin', 'LocalAdmin'], redirectTo: '/security/forbidden-page' } }  
	},
	// delivery
	// {
	// 	path: 'delivery-notes', 
	// 	component: DeliveryNotesComponent, 
	// 	canActivate: [AuthGuard, NgxPermissionsGuard], 
	// 	data: { permissions: { only: ['SuperAdmin', 'LocalAdmin', 'StandardUser', 'Manager'], redirectTo: '/security/forbidden-page' } }  
	// },
	// {
	// 	path: 'delivery-policies', 
	// 	component: DeliveryPoliciesListComponent, 
	// 	canActivate: [AuthGuard, NgxPermissionsGuard], 
	// 	data: { permissions: { only: ['SuperAdmin', 'LocalAdmin'], redirectTo: '/security/forbidden-page' } }  
	// },
	// {
	// 	path: 'delivery-policies/create', 
	// 	component: CreateUpdateDeliveryPolicyComponent, 
	// 	canActivate: [AuthGuard, NgxPermissionsGuard], 
	// 	data: { permissions: { only: ['SuperAdmin', 'LocalAdmin'], redirectTo: '/security/forbidden-page' } }  
	// },
	// {
	// 	path: 'delivery-policies/update/:deliveryPolicyId', 
	// 	component: CreateUpdateDeliveryPolicyComponent, 
	// 	canActivate: [AuthGuard, NgxPermissionsGuard], 
	// 	data: { permissions: { only: ['SuperAdmin', 'LocalAdmin'], redirectTo: '/security/forbidden-page' } }  
	// },
];

@NgModule({
	imports: [RouterModule.forChild(routes)],
	exports: [RouterModule]
})
export class ManagementRoutingModule {
}
