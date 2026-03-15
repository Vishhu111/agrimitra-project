import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../../services/api.service';

@Component({
  selector: 'app-admin-payments',
  templateUrl: './admin-payments.component.html',
  styleUrls: ['./admin-payments.component.css']
})
export class AdminPaymentsComponent implements OnInit {

  allOrders: any[] = [];
  pendingVerificationCount = 0;
  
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
          console.error('Failed to fetch orders for payments', err);
          this.calculatePending();
      }
    });
  }
  
  calculatePending(): void {
      this.pendingVerificationCount = this.allOrders.filter(o => o.paymentStatus === 'VERIFYING').length;
  }

  updatePaymentStatus(orderId: number): void {
      this.api.updateOrderPaymentStatus(orderId, 'COMPLETED').subscribe({
          next: () => {
              const order = this.allOrders.find(o => o.id === orderId);
              if (order) order.paymentStatus = 'COMPLETED';
              this.showMessage('Payment successfully verified and marked as COMPLETED! Farmer will be notified via UI.', 'success');
              this.calculatePending();
          },
          error: err => this.showMessage('Failed to update payment status.', 'error')
      });
  }

  private showMessage(msg: string, type: string) {
      this.message = msg;
      this.messageType = type;
      setTimeout(() => this.message = '', 4000);
  }
}
