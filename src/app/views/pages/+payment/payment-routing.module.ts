// Angular
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
// Guards
import { AuthGuard } from '../../../services/auth.guard';
import { NgxPermissionsGuard } from 'ngx-permissions';

import { CompanyPaymentMethodsComponent } from './company-payment-methods/company-payment-methods.component';

import { PaymentsListComponent } from './payment/payments-list/payments-list.component';
import { PaymentDetailsComponent } from './payment/payment-details/payment-details.component';

import { InvoicesListComponent } from './invoice/invoices-list/invoices-list.component';
import { InvoiceDetailsComponent } from './invoice/invoice-details/invoice-details.component';
import { PrintInvoiceComponent } from './invoice/print-invoice/print-invoice.component';

import { CouponsListComponent } from './coupon/coupons-list/coupons-list.component';
import { CouponDetailsComponent } from './coupon/coupon-details/coupon-details.component';
import { CreateCouponComponent } from './coupon/create-coupon/create-coupon.component';

const routes: Routes = [
	// Comapny Payment Methods
	// {
	// 	path: 'company-payment-methods', 
	// 	component: CompanyPaymentMethodsComponent, 
	// 	canActivate: [AuthGuard, NgxPermissionsGuard], 
	// 	data: { permissions: { only: ['SuperAdmin', 'LocalAdmin'], redirectTo: '/security/forbidden-page' } }  
	// },
	// Payments
	// {
	// 	path: 'payments', 
	// 	component: PaymentsListComponent, 
	// 	canActivate: [AuthGuard, NgxPermissionsGuard], 
	// 	data: { permissions: { only: ['SuperAdmin', 'LocalAdmin'], redirectTo: '/security/forbidden-page' } }  
	// },
	// {
	// 	path: 'payments/details/:paymentId', 
	// 	component: PaymentDetailsComponent, 
	// 	canActivate: [AuthGuard, NgxPermissionsGuard], 
	// 	data: { permissions: { only: ['SuperAdmin', 'LocalAdmin'], redirectTo: '/security/forbidden-page' } }  
	// },
	// Invoices
	// {
	// 	path: 'invoices', 
	// 	component: InvoicesListComponent, 
	// 	canActivate: [AuthGuard, NgxPermissionsGuard], 
	// 	data: { permissions: { only: ['SuperAdmin', 'LocalAdmin'], redirectTo: '/security/forbidden-page' } }  
	// },
	// {
	// 	path: 'invoices/details/:invoiceId', 
	// 	component: InvoiceDetailsComponent, 
	// 	canActivate: [AuthGuard, NgxPermissionsGuard], 
	// 	data: { permissions: { only: ['SuperAdmin', 'LocalAdmin'], redirectTo: '/security/forbidden-page' } }  
	// },
	// {
	// 	path: 'invoices/print/:invoiceId', 
	// 	component: PrintInvoiceComponent, 
	// 	canActivate: [AuthGuard], 
	// },
	// Coupons
	// {
	// 	path: 'coupons', 
	// 	component: CouponsListComponent, 
	// 	canActivate: [AuthGuard, NgxPermissionsGuard], 
	// 	data: { permissions: { only: ['SuperAdmin', 'LocalAdmin'], redirectTo: '/security/forbidden-page' } }  
	// },
	// {
	// 	path: 'coupons/details/:couponId', 
	// 	component: CouponDetailsComponent, 
	// 	canActivate: [AuthGuard, NgxPermissionsGuard], 
	// 	data: { permissions: { only: ['SuperAdmin', 'LocalAdmin'], redirectTo: '/security/forbidden-page' } }  
	// },
	// {
	// 	path: 'coupons/create', 
	// 	component: CreateCouponComponent, 
	// 	canActivate: [AuthGuard, NgxPermissionsGuard], 
	// 	data: { permissions: { only: ['SuperAdmin', 'LocalAdmin'], redirectTo: '/security/forbidden-page' } }  
	// }
	
];

@NgModule({
	imports: [RouterModule.forChild(routes)],
	exports: [RouterModule]
})
export class PaymentRoutingModule {
}
