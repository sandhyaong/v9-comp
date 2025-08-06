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
import { OperationRoutingModule } from './operation-routing.module';
// Shared
import { SharedModule } from '../../shared.module';
// Stripe
import { NgxStripeModule } from 'ngx-stripe';
import { StripePublishableKey } from '../../../../config';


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
import { CostumeProductComponent } from './costume/create-update-costume/costume-product.component';
// Reveller
import { RevellersListComponent } from './reveller/revellers-list/revellers-list.component';
import { CreateUpdateRevellerComponent } from './reveller/create-update-reveller/create-update-reveller.component';
// Order
import { OrdersListComponent } from './order/orders-list/orders-list.component';
import { CreateUpdateOrderComponent } from './order/create-update-order/create-update-order.component';
import { OrderProductComponent } from './order/create-update-order/order-product.component';
import { OrderPaymentComponent } from './order/order-payment/order-payment.component';
import { ReceiptComponent } from './order/receipt/receipt.component';
import { OrderDetailsComponent } from './order/order-details/order-details.component';
import { ImportCostumeComponent } from './costume/import-costume/import-costume.component';


@NgModule({
	imports: [
		SharedModule,
		CommonModule,
		PartialsModule,
		CoreModule,
		OperationRoutingModule,
		
		// Lib
		MatTabsModule,
		MatStepperModule,
		NgxStripeModule.forRoot(StripePublishableKey),
		MatCheckboxModule,
		MatListModule
	],
	providers: [],
	declarations: [
		// Section
		SectionsListComponent,
		CreateUpdateSectionComponent,
		// Product
		ProductsListComponent,
		CreateUpdateProductComponent,
		// Vendor
		VendorsListComponent,
		CreateUpdateVendorComponent,
		// Costume
		CostumesListComponent,
		CreateUpdateCostumeComponent,
		CostumeProductComponent,
		// Reveller
		RevellersListComponent,
		CreateUpdateRevellerComponent,
		// Order
		OrdersListComponent,
		CreateUpdateOrderComponent,
		OrderProductComponent,
		OrderPaymentComponent,
		ReceiptComponent,
		OrderDetailsComponent,
		ImportCostumeComponent
	]
})
export class OperationModule {
}
