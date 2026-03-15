import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../../services/api.service';

@Component({
  selector: 'app-vendor-payments',
  templateUrl: './vendor-payments.component.html',
  styleUrls: ['./vendor-payments.component.css']
})
export class VendorPaymentsComponent implements OnInit {

  paymentOrders: any[] = [];
  message = '';
  messageType = '';

  constructor(private api: ApiService) { }

  ngOnInit(): void {
    this.fetchOrders();
  }

  fetchOrders(): void {
    this.api.getMyOrders().subscribe({
        next: (orders) => {
            this.paymentOrders = orders.filter((o: any) => o.winningBid.status === 'WON');
        },
        error: (err) => {
            console.error('Failed to fetch vendor payment orders', err);
        }
    });
  }

  payForOrder(orderId: number) {
      this.api.payForOrder(orderId).subscribe({
          next: () => {
              const idx = this.paymentOrders.findIndex(o => o.id === orderId);
              if(idx > -1) {
                  this.paymentOrders[idx].paymentStatus = 'VERIFYING';
                  this.showMessage('Payment securely initiated. Waiting for admin verification.', 'success');
              }
          },
          error: (err) => this.showMessage('Failed to complete payment.', 'error')
      });
  }

  private showMessage(msg: string, type: string) {
      this.message = msg;
      this.messageType = type;
      setTimeout(() => this.message = '', 4000);
  }
}
