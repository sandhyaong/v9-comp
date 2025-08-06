// Angular
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
// Lib
import { MatTabsModule } from '@angular/material/tabs';
import { MatStepperModule } from '@angular/material/stepper';
// Core Module
import { CoreModule } from '../../../core/core.module';
import { PartialsModule } from '../../partials/partials.module';
// Routing
import { PaymentRoutingModule } from './payment-routing.module';
// Shared
import { SharedModule } from '../../shared.module';
// Stripe
import { NgxStripeModule } from 'ngx-stripe';
import { StripePublishableKey } from '../../../../config';

import { CompanyPaymentMethodsComponent } from './company-payment-methods/company-payment-methods.component';

import { PaymentsListComponent } from './payment/payments-list/payments-list.component';
import { PaymentDetailsComponent } from './payment/payment-details/payment-details.component';

import { InvoicesListComponent } from './invoice/invoices-list/invoices-list.component';
import { InvoiceDetailsComponent } from './invoice/invoice-details/invoice-details.component';
import { PrintInvoiceComponent } from './invoice/print-invoice/print-invoice.component';

import { CouponsListComponent } from './coupon/coupons-list/coupons-list.component';
import { CouponDetailsComponent } from './coupon/coupon-details/coupon-details.component';
import { CreateCouponComponent } from './coupon/create-coupon/create-coupon.component';
import { CouponCustomersComponent } from './coupon/coupon-details/coupon-customers.component';

@NgModule({
	imports: [
		SharedModule,
		CommonModule,
		PartialsModule,
		CoreModule,
		PaymentRoutingModule,
		
		// Lib
		MatTabsModule,
		MatStepperModule,
		NgxStripeModule.forRoot(StripePublishableKey),
	],
	providers: [],
	declarations: [
		CompanyPaymentMethodsComponent,

		PaymentsListComponent,
		PaymentDetailsComponent,

		InvoicesListComponent,
		InvoiceDetailsComponent,
		PrintInvoiceComponent,

		CouponsListComponent,
		CouponDetailsComponent,
		CreateCouponComponent,
		CouponCustomersComponent,
	]
})
export class PaymentModule {
}
