import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) { }

  // Farmer Endpoints
  addFarmerProduct(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/farmer/products`, data);
  }

  getFarmerProducts(): Observable<any> {
    return this.http.get(`${this.apiUrl}/farmer/products`);
  }
  
  getFarmerPayments(): Observable<any> {
    return this.http.get(`${this.apiUrl}/farmer/payments`);
  }

  getFarmerProfile(): Observable<any> {
    return this.http.get(`${this.apiUrl}/farmer/profile`);
  }

  // Admin Endpoints
  getPendingProducts(): Observable<any> {
      return this.http.get(`${this.apiUrl}/admin/products/pending`);
  }
  getApprovedProducts(): Observable<any> {
      return this.http.get(`${this.apiUrl}/admin/products/approved`);
  }
  approveProduct(id: number): Observable<any> {
      return this.http.post(`${this.apiUrl}/admin/products/${id}/approve`, {});
  }
  rejectProduct(id: number): Observable<any> {
      return this.http.post(`${this.apiUrl}/admin/products/${id}/reject`, {});
  }
  getBiddingPanel(id: number): Observable<any> {
      return this.http.get(`${this.apiUrl}/admin/products/${id}/bids`);
  }
  selectWinningBid(id: number): Observable<any> {
      return this.http.post(`${this.apiUrl}/admin/bids/${id}/select`, {});
  }
  getAllOrders(): Observable<any> {
      return this.http.get(`${this.apiUrl}/admin/orders`);
  }
  updateOrderPaymentStatus(id: number, status: string): Observable<any> {
      return this.http.post(`${this.apiUrl}/admin/orders/${id}/payment?status=${status}`, {});
  }
  updateOrderDeliveryStatus(id: number, status: string): Observable<any> {
      return this.http.post(`${this.apiUrl}/admin/orders/${id}/delivery?status=${status}`, {});
  }

  // Vendor Endpoints
  getAvailableProducts(): Observable<any> {
      return this.http.get(`${this.apiUrl}/vendor/products`);
  }
  placeBid(data: any): Observable<any> {
      return this.http.post(`${this.apiUrl}/vendor/bids`, data);
  }
  getVendorBids(): Observable<any> {
      return this.http.get(`${this.apiUrl}/vendor/bids`);
  }
  getMyOrders(): Observable<any> {
      return this.http.get(`${this.apiUrl}/vendor/orders`);
  }
  payForOrder(orderId: number): Observable<any> {
      return this.http.post(`${this.apiUrl}/vendor/orders/${orderId}/pay`, {});
  }
  submitRating(orderId: number, stars: number): Observable<any> {
      return this.http.post(`${this.apiUrl}/vendor/orders/${orderId}/rate?stars=${stars}`, {});
  }
  confirmDelivery(orderId: number): Observable<any> {
      return this.http.post(`${this.apiUrl}/vendor/orders/${orderId}/confirm-delivery`, {});
  }
}
