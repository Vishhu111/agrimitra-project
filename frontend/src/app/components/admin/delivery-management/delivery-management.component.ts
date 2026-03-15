import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../../services/api.service';

@Component({
  selector: 'app-delivery-management',
  templateUrl: './delivery-management.component.html',
  styleUrls: ['./delivery-management.component.css']
})
export class DeliveryManagementComponent implements OnInit {

  allOrders: any[] = [];
  pendingActionCount = 0;
  
  message = '';
  messageType = '';

  constructor(private api: ApiService) { }

  ngOnInit(): void {
    this.fetchOrders();
  }

  fetchOrders(): void {
    this.api.getAllOrders().subscribe({
      next: (orders) => {
          this.allOrders = orders.sort((a: any, b: any) => b.id - a.id);
          this.calculatePending();
      },
      error: (err) => {
          console.error('Failed to fetch orders', err);
          this.calculatePending();
      }
    });
  }
  
  calculatePending(): void {
      this.pendingActionCount = this.allOrders.filter(o => 
          o.paymentStatus === 'COMPLETED' && o.deliveryStatus === 'PENDING').length;
  }

  updateStatus(orderId: number, type: 'PAYMENT' | 'DELIVERY'): void {
      if (type === 'PAYMENT') {
          this.api.updateOrderPaymentStatus(orderId, 'COMPLETED').subscribe({
              next: () => {
                  const order = this.allOrders.find(o => o.id === orderId);
                  if (order) order.paymentStatus = 'COMPLETED';
                  this.showMessage('Payment status updated to COMPLETED! Farmer will be notified via UI.', 'success');
                  this.calculatePending();
              },
              error: err => this.showMessage('Failed to update payment status.', 'error')
          });
      } else if (type === 'DELIVERY') {
          this.api.updateOrderDeliveryStatus(orderId, 'DELIVERED').subscribe({
              next: () => {
                  const order = this.allOrders.find(o => o.id === orderId);
                  if (order) order.deliveryStatus = 'DELIVERED';
                  this.showMessage('Delivery status updated to DELIVERED!', 'success');
                  this.calculatePending();
              },
              error: err => this.showMessage('Failed to update delivery status.', 'error')
          });
      }
  }

  private showMessage(msg: string, type: string) {
      this.message = msg;
      this.messageType = type;
      setTimeout(() => this.message = '', 4000);
  }
}
