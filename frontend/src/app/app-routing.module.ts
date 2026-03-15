import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// Auth Components
import { LoginComponent } from './components/login/login.component';
import { RegisterFarmerComponent } from './components/register-farmer/register-farmer.component';
import { RegisterVendorComponent } from './components/register-vendor/register-vendor.component';
import { RegisterAdminComponent } from './components/register-admin/register-admin.component';

// Farmer Components
import { FarmerDashboardComponent } from './components/farmer/farmer-dashboard/farmer-dashboard.component';
import { SellProductComponent } from './components/farmer/sell-product/sell-product.component';
import { MyRequestsComponent } from './components/farmer/my-requests/my-requests.component';
import { FarmerPaymentsComponent } from './components/farmer/farmer-payments/farmer-payments.component';

// Admin Components
import { AdminDashboardComponent } from './components/admin/admin-dashboard/admin-dashboard.component';
import { BiddingPanelComponent } from './components/admin/bidding-panel/bidding-panel.component';
import { DeliveryManagementComponent } from './components/admin/delivery-management/delivery-management.component';

import { AdminPaymentsComponent } from './components/admin/admin-payments/admin-payments.component';

// Vendor Components
import { VendorDashboardComponent } from './components/vendor/vendor-dashboard/vendor-dashboard.component';
import { AvailableProductsComponent } from './components/vendor/available-products/available-products.component';
import { MyBidsComponent } from './components/vendor/my-bids/my-bids.component';
import { VendorTrackingComponent } from './components/vendor/vendor-tracking/vendor-tracking.component';
import { VendorPaymentsComponent } from './components/vendor/vendor-payments/vendor-payments.component';


// Guards
import { AuthGuard } from './guards/auth.guard';
import { RoleGuard } from './guards/role.guard';

const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  
  // Public Routes
  { path: 'login', component: LoginComponent },
  { path: 'register/farmer', component: RegisterFarmerComponent },
  { path: 'register/vendor', component: RegisterVendorComponent },
  { path: 'register/admin', component: RegisterAdminComponent },

  // Farmer Routes
  { 
      path: 'farmer', 
      component: FarmerDashboardComponent,
      canActivate: [AuthGuard, RoleGuard],
      data: { role: 'ROLE_FARMER' }
  },
  { 
      path: 'farmer/sell', 
      component: SellProductComponent,
      canActivate: [AuthGuard, RoleGuard],
      data: { role: 'ROLE_FARMER' }
  },
  { 
      path: 'farmer/requests', 
      component: MyRequestsComponent,
      canActivate: [AuthGuard, RoleGuard],
      data: { role: 'ROLE_FARMER' }
  },
  { 
      path: 'farmer/payments', 
      component: FarmerPaymentsComponent,
      canActivate: [AuthGuard, RoleGuard],
      data: { role: 'ROLE_FARMER' }
  },

  // Admin Routes
  { 
      path: 'admin', 
      component: AdminDashboardComponent,
      canActivate: [AuthGuard, RoleGuard],
      data: { role: 'ROLE_ADMIN' }
  },
  { 
      path: 'admin/bidding', 
      component: BiddingPanelComponent,
      canActivate: [AuthGuard, RoleGuard],
      data: { role: 'ROLE_ADMIN' }
  },
  { 
      path: 'admin/delivery', 
      component: DeliveryManagementComponent,
      canActivate: [AuthGuard, RoleGuard],
      data: { role: 'ROLE_ADMIN' }
  },
  { 
      path: 'admin/payments', 
      component: AdminPaymentsComponent,
      canActivate: [AuthGuard, RoleGuard],
      data: { role: 'ROLE_ADMIN' }
  },

  // Vendor Routes
  { 
      path: 'vendor', 
      component: VendorDashboardComponent,
      canActivate: [AuthGuard, RoleGuard],
      data: { role: 'ROLE_VENDOR' }
  },
  { 
      path: 'vendor/products', 
      component: AvailableProductsComponent,
      canActivate: [AuthGuard, RoleGuard],
      data: { role: 'ROLE_VENDOR' }
  },
  { 
      path: 'vendor/bids', 
      component: MyBidsComponent,
      canActivate: [AuthGuard, RoleGuard],
      data: { role: 'ROLE_VENDOR' }
  },
  { 
      path: 'vendor/tracking', 
      component: VendorTrackingComponent,
      canActivate: [AuthGuard, RoleGuard],
      data: { role: 'ROLE_VENDOR' }
  },
  { 
      path: 'vendor/payments', 
      component: VendorPaymentsComponent,
      canActivate: [AuthGuard, RoleGuard],
      data: { role: 'ROLE_VENDOR' }
  },

  // Fallback
  { path: '**', redirectTo: '/login' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
