import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface StockItem {
  producto: string;
  talla: string;
  cantidad: number;
}

interface StockResponse {
  success: boolean;
  stock: StockItem[];
}

@Injectable({
  providedIn: 'root'
})
export class StockService {
  private baseUrl = 'http://localhost:3002/api/stock';

  constructor(private http: HttpClient) {}

  getStock(): Observable<StockResponse> {
    return this.http.get<StockResponse>(`${this.baseUrl}`);
  }

  addStock(producto: string, talla: string, cantidad: number): Observable<StockResponse> {
    return this.http.post<StockResponse>(`${this.baseUrl}/add`, { producto, talla, cantidad });
  }

  withdrawStock(producto: string, talla: string, cantidad: number): Observable<StockResponse> {
    return this.http.post<StockResponse>(`${this.baseUrl}/withdraw`, { producto, talla, cantidad });
  }
}
