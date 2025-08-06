// Angular
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
// Guards
import { AuthGuard } from '../../../services/auth.guard';
import { NgxPermissionsGuard } from 'ngx-permissions';

// Section
import { SectionsListComponent } from './section/sections-list/sections-list.component';
import { CreateUpdateSectionComponent } from './section/create-update-section/create-update-section.component';
// Product
import { ProductsListComponent } from './product/products-list/products-list.component';
import { CreateUpdateProductComponent } from './product/create-update-product/create-update-product.component';
// Vendor
import { VendorsListComponent } from './vendor/vendors-list/vendors-list.component';
import { CreateUpdateVendorComponent } from './vendor/create-update-vendor/create-update-vendor.component';
// Costume
import { CostumesListComponent } from './costume/costumes-list/costumes-list.component';
import { CreateUpdateCostumeComponent } from './costume/create-update-costume/create-update-costume.component';
import { ImportCostumeComponent } from './costume/import-costume/import-costume.component';
// Reveller
import { RevellersListComponent } from './reveller/revellers-list/revellers-list.component';
import { CreateUpdateRevellerComponent } from './reveller/create-update-reveller/create-update-reveller.component';
// Order
import { OrdersListComponent } from './order/orders-list/orders-list.component';
import { CreateUpdateOrderComponent } from './order/create-update-order/create-update-order.component';
import { OrderPaymentComponent } from './order/order-payment/order-payment.component';
import { ReceiptComponent } from './order/receipt/receipt.component';
import { OrderDetailsComponent } from './order/order-details/order-details.component';

const routes: Routes = [
	// Order
	// {
	// 	path: 'orders', 
	// 	component: OrdersListComponent, 
	// 	canActivate: [AuthGuard, NgxPermissionsGuard], 
	// 	data: { permissions: { only: ['SuperAdmin', 'LocalAdmin', 'StandardUser', 'Manager'], redirectTo: '/security/forbidden-page' } }  
	// },
	// {
	// 	path: 'orders/details/:orderId', 
	// 	component: OrderDetailsComponent, 
	// 	canActivate: [AuthGuard, NgxPermissionsGuard], 
	// 	data: { permissions: { only: ['SuperAdmin', 'LocalAdmin', 'StandardUser', 'Manager'], redirectTo: '/security/forbidden-page' } }  
	// },
	// {
	// 	path: 'orders/create', 
	// 	component: CreateUpdateOrderComponent, 
	// 	canActivate: [AuthGuard, NgxPermissionsGuard], 
	// 	data: { permissions: { only: ['SuperAdmin', 'LocalAdmin', 'StandardUser', 'Manager'], redirectTo: '/security/forbidden-page' } }  
	// },
	// {
	// 	path: 'orders/update/:orderId', 
	// 	component: CreateUpdateOrderComponent, 
	// 	canActivate: [AuthGuard, NgxPermissionsGuard], 
	// 	data: { permissions: { only: ['SuperAdmin', 'LocalAdmin', 'StandardUser', 'Manager'], redirectTo: '/security/forbidden-page' } }  
	// },
	// {
	// 	path: 'orders/:orderId/payments', 
	// 	component: OrderPaymentComponent, 
	// 	canActivate: [AuthGuard, NgxPermissionsGuard], 
	// 	data: { permissions: { only: ['SuperAdmin', 'LocalAdmin', 'StandardUser', 'Manager'], redirectTo: '/security/forbidden-page' } }  
	// },
	// {
	// 	path: 'receipt/:objectId/:type',
	// 	component: ReceiptComponent, 
	// 	canActivate: [AuthGuard, NgxPermissionsGuard], 
	// 	data: { permissions: { only: ['SuperAdmin', 'LocalAdmin', 'StandardUser', 'Manager'], redirectTo: '/security/forbidden-page' } }  
	// },
	// Section
	{
		path: 'sections', 
		component: SectionsListComponent, 
		canActivate: [AuthGuard, NgxPermissionsGuard], 
		data: { permissions: { only: ['SuperAdmin', 'LocalAdmin'], redirectTo: '/security/forbidden-page' } }  
	},
	{
		path: 'sections/create', 
		component: CreateUpdateSectionComponent, 
		canActivate: [AuthGuard, NgxPermissionsGuard], 
		data: { permissions: { only: ['SuperAdmin', 'LocalAdmin'], redirectTo: '/security/forbidden-page' } }  
	},
	{
		path: 'sections/update/:sectionId', 
		component: CreateUpdateSectionComponent, 
		canActivate: [AuthGuard, NgxPermissionsGuard], 
		data: { permissions: { only: ['SuperAdmin', 'LocalAdmin'], redirectTo: '/security/forbidden-page' } }  
	},
	// Product
	{
		path: 'products', 
		component: ProductsListComponent, 
		canActivate: [AuthGuard, NgxPermissionsGuard], 
		data: { permissions: { only: ['SuperAdmin', 'LocalAdmin'], redirectTo: '/security/forbidden-page' } }  
	},
	{
		path: 'products/create', 
		component: CreateUpdateProductComponent, 
		canActivate: [AuthGuard, NgxPermissionsGuard], 
		data: { permissions: { only: ['SuperAdmin', 'LocalAdmin'], redirectTo: '/security/forbidden-page' } }  
	},
	{
		path: 'products/update/:productId', 
		component: CreateUpdateProductComponent, 
		canActivate: [AuthGuard, NgxPermissionsGuard], 
		data: { permissions: { only: ['SuperAdmin', 'LocalAdmin'], redirectTo: '/security/forbidden-page' } }  
	},
	// Vendor
	{
		path: 'vendors', 
		component: VendorsListComponent, 
		canActivate: [AuthGuard, NgxPermissionsGuard], 
		data: { permissions: { only: ['SuperAdmin', 'LocalAdmin'], redirectTo: '/security/forbidden-page' } }  
	},
	{
		path: 'vendors/create', 
		component: CreateUpdateVendorComponent, 
		canActivate: [AuthGuard, NgxPermissionsGuard], 
		data: { permissions: { only: ['SuperAdmin', 'LocalAdmin'], redirectTo: '/security/forbidden-page' } }  
	},
	{
		path: 'vendors/update/:vendorId', 
		component: CreateUpdateVendorComponent, 
		canActivate: [AuthGuard, NgxPermissionsGuard], 
		data: { permissions: { only: ['SuperAdmin', 'LocalAdmin'], redirectTo: '/security/forbidden-page' } }  
	},
	// Costume
	{
		path: 'costumes', 
		component: CostumesListComponent, 
		canActivate: [AuthGuard, NgxPermissionsGuard], 
		data: { permissions: { only: ['SuperAdmin', 'LocalAdmin'], redirectTo: '/security/forbidden-page' } }  
	},
	{
		path: 'costumes/create', 
		component: CreateUpdateCostumeComponent, 
		canActivate: [AuthGuard, NgxPermissionsGuard], 
		data: { permissions: { only: ['SuperAdmin', 'LocalAdmin'], redirectTo: '/security/forbidden-page' } }  
	},
	{
		path: 'costumes/update/:costumeId', 
		component: CreateUpdateCostumeComponent, 
		canActivate: [AuthGuard, NgxPermissionsGuard], 
		data: { permissions: { only: ['SuperAdmin', 'LocalAdmin'], redirectTo: '/security/forbidden-page' } }  
	},
	{
		path: 'costumes/import/:sectionId', 
		component: ImportCostumeComponent, 
		canActivate: [AuthGuard, NgxPermissionsGuard], 
		data: { permissions: { only: ['SuperAdmin', 'LocalAdmin'], redirectTo: '/security/forbidden-page' } }  
	},
	// Reveller
	{
		path: 'revellers', 
		component: RevellersListComponent, 
		canActivate: [AuthGuard, NgxPermissionsGuard], 
		data: { permissions: { only: ['SuperAdmin', 'LocalAdmin', 'StandardUser', 'Manager'], redirectTo: '/security/forbidden-page' } }  
	},
	{
		path: 'revellers/create', 
		component: CreateUpdateRevellerComponent, 
		canActivate: [AuthGuard, NgxPermissionsGuard], 
		data: { permissions: { only: ['SuperAdmin', 'LocalAdmin', 'StandardUser', 'Manager'], redirectTo: '/security/forbidden-page' } }  
	},
	{
		path: 'revellers/update/:revellerId', 
		component: CreateUpdateRevellerComponent, 
		canActivate: [AuthGuard, NgxPermissionsGuard], 
		data: { permissions: { only: ['SuperAdmin', 'LocalAdmin', 'StandardUser', 'Manager'], redirectTo: '/security/forbidden-page' } }  
	},
	
	
];

@NgModule({
	imports: [RouterModule.forChild(routes)],
	exports: [RouterModule]
})
export class OperationRoutingModule {
}
