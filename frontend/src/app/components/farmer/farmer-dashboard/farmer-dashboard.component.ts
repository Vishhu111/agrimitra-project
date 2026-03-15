import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../../services/api.service';

@Component({
  selector: 'app-farmer-dashboard',
  templateUrl: './farmer-dashboard.component.html',
  styleUrls: ['./farmer-dashboard.component.css']
})
export class FarmerDashboardComponent implements OnInit {
  recentProducts: any[] = [];
  totalProducts = 0;
  pendingProducts = 0;
  approvedProducts = 0;

  farmerProfile: any = null;

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.fetchProfile();
    this.fetchProducts();
  }

  fetchProfile(): void {
    this.api.getFarmerProfile().subscribe({
      next: (data) => this.farmerProfile = data,
      error: (err) => console.error('Error fetching profile', err)
    });
  }

  fetchProducts(): void {
    this.api.getFarmerProducts().subscribe({
      next: (data) => {
        this.recentProducts = data;
        this.totalProducts = data.length;
        this.pendingProducts = data.filter((p: any) => p.status === 'PENDING').length;
        this.approvedProducts = data.filter((p: any) => p.status === 'APPROVED').length;
      },
      error: (err) => {
        console.error('Error fetching dashboard products', err);
      }
    });
  }
}
