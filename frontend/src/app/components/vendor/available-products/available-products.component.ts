import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../../services/api.service';

@Component({
  selector: 'app-available-products',
  templateUrl: './available-products.component.html',
  styleUrls: ['./available-products.component.css']
})
export class AvailableProductsComponent implements OnInit {

  availableProducts: any[] = [];
  bidAmounts: { [key: number]: number } = {};
  isSubmitting = false;
  
  message = '';
  messageType = '';

  constructor(private api: ApiService) { }

  ngOnInit(): void {
    this.fetchProducts();
  }

  fetchProducts(): void {
    this.api.getAvailableProducts().subscribe({
        next: (data) => {
            // Vendors only see APPROVED products and prices marked up by 2% commission
            this.availableProducts = data.filter((p: any) => p.status === 'APPROVED').map((p: any) => ({
                ...p,
                minimumPrice: p.minimumPrice * 1.02
            }));
        },
        error: (err) => console.error('Error fetching available products', err)
    });
  }

  placeBid(product: any): void {
      const amount = this.bidAmounts[product.id];
      if(!amount || amount < product.minimumPrice) return;

      this.isSubmitting = true;
      
      const bidData = {
          productId: product.id,
          amount: amount
      };

      this.api.placeBid(bidData).subscribe({
          next: () => {
              this.isSubmitting = false;
              this.showMessage(`Successfully placed bid of ₹${amount} for ${product.name}!`, 'success');
              delete this.bidAmounts[product.id]; // Reset input
          },
          error: () => {
              this.isSubmitting = false;
              this.showMessage('Failed to place bid. Try again.', 'error');
          }
      });
  }

  private showMessage(msg: string, type: string) {
      this.message = msg;
      this.messageType = type;
      setTimeout(() => this.message = '', 4000);
  }
}
