import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { forkJoin } from 'rxjs';
import { UserService, User } from '../../services/user.service';
import { StockService, StockItem } from '../../services/stock.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html'
})
export class DashboardComponent implements OnInit {
  loading = true;
  totalUsers = 0;
  totalStockItems = 0;
  totalInventory = 0;
  lowStockCount = 0;
  stockByProduct: Array<{ producto: string; count: number }> = [];
  usersTrend: number[] = [0, 0, 0, 0];
  stockAvailabilityTrend: number[] = [0, 0, 0, 0];
  inventoryHealth = 0;

  constructor(private userService: UserService, private stockService: StockService) {}

  ngOnInit(): void {
    this.loadMetrics();
  }

  get userProgressWidth(): number {
    return Math.min(100, this.totalUsers);
  }

  stockBarWidth(count: number): number {
    return this.totalStockItems ? Math.max(8, (count / this.totalStockItems) * 100) : 8;
  }

  private loadMetrics(): void {
    forkJoin({
      users: this.userService.getUsers(),
      stock: this.stockService.getStock(),
    }).subscribe({
      next: ({ users, stock }) => {
        const userCount = users.users.length;
        this.totalUsers = userCount;

        this.totalStockItems = stock.stock.length;
        this.totalInventory = stock.stock.reduce((sum, item) => sum + item.cantidad, 0);
        this.lowStockCount = stock.stock.filter(item => item.cantidad <= 5).length;

        const productMap = stock.stock.reduce((map: Record<string, number>, item) => {
          map[item.producto] = (map[item.producto] || 0) + 1;
          return map;
        }, {});

        this.stockByProduct = Object.entries(productMap)
          .map(([producto, count]) => ({ producto, count }))
          .sort((a, b) => b.count - a.count);

        const baseUsers = Math.max(5, userCount - 20);
        this.usersTrend = [baseUsers, baseUsers + 7, baseUsers + 14, userCount];

        const availableRatio = this.totalInventory > 0 ? Math.max(0, Math.min(100, Math.round((this.totalInventory / (this.totalInventory + this.lowStockCount * 5)) * 100))) : 0;
        this.inventoryHealth = availableRatio;
        this.stockAvailabilityTrend = [Math.max(50, availableRatio - 10), Math.max(55, availableRatio - 5), availableRatio, availableRatio];
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }
}

