import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

// Angular Material Modules
import { MatMenuModule } from '@angular/material/menu';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

// Components
import { NavbarComponent } from './components/navbar/navbar.component';
import { LoginComponent } from './components/login/login.component';
import { RegisterFarmerComponent } from './components/register-farmer/register-farmer.component';
import { RegisterVendorComponent } from './components/register-vendor/register-vendor.component';
import { RegisterAdminComponent } from './components/register-admin/register-admin.component';

// Interceptor
import { JwtInterceptor } from './interceptors/jwt.interceptor';
import { FarmerDashboardComponent } from './components/farmer/farmer-dashboard/farmer-dashboard.component';
import { SellProductComponent } from './components/farmer/sell-product/sell-product.component';
import { MyRequestsComponent } from './components/farmer/my-requests/my-requests.component';
import { FarmerPaymentsComponent } from './components/farmer/farmer-payments/farmer-payments.component';
import { AdminDashboardComponent } from './components/admin/admin-dashboard/admin-dashboard.component';
import { BiddingPanelComponent } from './components/admin/bidding-panel/bidding-panel.component';
import { DeliveryManagementComponent } from './components/admin/delivery-management/delivery-management.component';
import { VendorDashboardComponent } from './components/vendor/vendor-dashboard/vendor-dashboard.component';
import { AvailableProductsComponent } from './components/vendor/available-products/available-products.component';
import { MyBidsComponent } from './components/vendor/my-bids/my-bids.component';
import { VendorTrackingComponent } from './components/vendor/vendor-tracking/vendor-tracking.component';
import { VendorPaymentsComponent } from './components/vendor/vendor-payments/vendor-payments.component';
import { AdminPaymentsComponent } from './components/admin/admin-payments/admin-payments.component';

@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    LoginComponent,
    RegisterFarmerComponent,
    RegisterVendorComponent,
    RegisterAdminComponent,
    FarmerDashboardComponent,
    SellProductComponent,
    MyRequestsComponent,
    FarmerPaymentsComponent,
    AdminDashboardComponent,
    BiddingPanelComponent,
    DeliveryManagementComponent,
    VendorDashboardComponent,
    AvailableProductsComponent,
    MyBidsComponent,
    VendorTrackingComponent,
    VendorPaymentsComponent,
    AdminPaymentsComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    ReactiveFormsModule,
    FormsModule,
    BrowserAnimationsModule,
    MatMenuModule,
    MatButtonModule,
    MatIconModule
  ],
  providers: [
    { provide: HTTP_INTERCEPTORS, useClass: JwtInterceptor, multi: true }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
