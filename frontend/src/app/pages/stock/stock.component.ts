import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StockService, StockItem } from '../../services/stock.service';

import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';

@Component({
  selector: 'app-stock',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './stock.component.html'
})
export class StockComponent implements OnInit {

  stockItems: StockItem[] = [];
  products: string[] = [];
  availableTallas: string[] = [];
  addTallas: string[] = [];

  selectedProduct = '';
  selectedTalla = '';
  withdrawQuantity = 1;

  newProduct = { producto: '', talla: '', cantidad: 1 };

  message = '';
  messageType: 'success' | 'error' = 'success';
  loading = false;

  // ✅ PRODUCTOS SIN TALLA
  productosSinTalla: string[] = [
    'tapabocas',
    'gorros',
    'gorras',
    'toalla',
    'pavas'
  ];

  itemOptions = [
    'Pijamas Azul','Pijamas Blanco','Pijamas Caqui',
    'Pijamas Verde','Pijamas Roja','Cami-buso Gris',
    'Cami-buso Cafe','Camisa Mantenimiento','Camiseta Azul',
    'Camiseta Roja','Pantalón Azul','Pantalón Reflectiva',
    'Pantalón Mantenimiento','Overoles','Toalla',
    'Pavas','Gorras','Gorros Azul','Gorros Blanco',
    'Gorros Caqui','Gorros Verde','Gorros Roja',
    'Tapabocas Azul','Tapabocas Blanco','Tapabocas Caqui',
    'Tapabocas Verde','Tapabocas Roja','Bota Amarilla',
    'Bota de Seguridad','Bota Biolectricas','Crocs'
  ];

  defaultPrendaSizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
  defaultBotaSizes = Array.from({ length: 9 }, (_, i) => String(36 + i));

  constructor(private stockService: StockService) {}

  ngOnInit(): void {
    this.loadStock();
  }

  // ✅ UTILIDAD SEGURA
  private getProductoLower(nombre: string): string {
    return (nombre || '').toLowerCase();
  }

  isProductoSinTalla(): boolean {
    return this.productosSinTalla.some(p =>
      this.getProductoLower(this.newProduct.producto).includes(p)
    );
  }

  // ✅ ACTUALIZAR STOCK
  private updateStockItems(items: StockItem[]): void {
    this.stockItems = items.map(item => ({
      producto: item.producto.trim(),
      talla: item.talla?.trim() || 'N/A',
      cantidad: Number(item.cantidad) || 0
    }));

    this.products = [...new Set(this.stockItems.map(i => i.producto))].sort();
    this.onProductChange();
  }

  loadStock(): void {
    this.stockService.getStock().subscribe({
      next: res => this.updateStockItems(res.stock),
      error: () => this.setMessage('Error cargando stock.', 'error')
    });
  }

  // ✅ AGREGAR PRODUCTO
  onAddProductChange(): void {
    if (!this.newProduct.producto) {
      this.newProduct.talla = '';
      this.addTallas = [];
      return;
    }

    const producto = this.getProductoLower(this.newProduct.producto);

    // ✅ SIN TALLA
    if (this.productosSinTalla.some(p => producto.includes(p))) {
      this.newProduct.talla = 'N/A';
      this.addTallas = ['N/A'];
      return;
    }

    // ✅ BOTAS
    if (producto.includes('bota') || producto.includes('crocs')) {
      this.newProduct.talla = '';
      this.addTallas = [...this.defaultBotaSizes];
      return;
    }

    // ✅ ROPA
    this.newProduct.talla = '';
    this.addTallas = [...this.defaultPrendaSizes];
  }

  addStock(): void {
    const producto = this.newProduct.producto?.trim();
    let talla = this.newProduct.talla?.trim();
    const cantidad = Number(this.newProduct.cantidad);

    if (this.productosSinTalla.some(p =>
        this.getProductoLower(producto!).includes(p))) {
      talla = 'N/A';
    }

    if (!producto || !talla || cantidad <= 0) {
      this.setMessage('Selecciona producto, talla y cantidad válidos.', 'error');
      return;
    }

    this.stockService.addStock(producto, talla, cantidad).subscribe({
      next: res => {
        this.updateStockItems(res.stock);
        this.setMessage(`Stock agregado correctamente.`, 'success');
        this.newProduct = { producto: '', talla: '', cantidad: 1 };
      },
      error: () => this.setMessage('Error al agregar stock.', 'error')
    });
  }

  // ✅ 🔥 FIX CLAVE AQUÍ (TALLAS EN RETIRO)
  onProductChange(): void {
    if (!this.selectedProduct) {
      this.availableTallas = [];
      this.selectedTalla = '';
      return;
    }

    const tallas = this.stockItems
      .filter(i => i.producto === this.selectedProduct)
      .map(i => i.talla || 'N/A');

    this.availableTallas = [...new Set(tallas)];

    // ✅ AUTOSELECCIÓN
    if (this.availableTallas.length === 1) {
      this.selectedTalla = this.availableTallas[0];
    } else {
      this.selectedTalla = '';
    }
  }

  // ✅ RETIRAR STOCK (FINAL)
  withdrawStock(): void {
    const cantidad = Number(this.withdrawQuantity);

    if (!this.selectedProduct || cantidad <= 0) {
      this.setMessage('Selecciona producto y cantidad válida.', 'error');
      return;
    }

    const productoLower = this.getProductoLower(this.selectedProduct);
    let talla = this.selectedTalla;

    // ✅ SIN TALLA
    if (this.productosSinTalla.some(p => productoLower.includes(p))) {
      talla = 'N/A';
    }

    // ✅ CON TALLA OBLIGATORIA
    else if (!talla) {
      this.setMessage('Debes seleccionar una talla.', 'error');
      return;
    }

    this.stockService.withdrawStock(this.selectedProduct, talla, cantidad)
      .subscribe({
        next: res => {
          this.updateStockItems(res.stock);

          this.setMessage(
            `Se retiraron ${cantidad} unidades de ${this.selectedProduct}` +
            (talla !== 'N/A' ? ` (Talla ${talla})` : ''),
            'success'
          );

          this.withdrawQuantity = 1;
          this.selectedTalla = '';
        },
        error: err => {
          console.error(err);
          this.setMessage(
            err?.error?.message || 'No hay suficiente stock.',
            'error'
          );
        }
      });
  }

  // ✅ EXPORTAR
  exportToExcel(): void {
    const data = this.stockItems.map(i => ({
      Producto: i.producto,
      Talla: i.talla,
      Cantidad: i.cantidad
    }));

    const ws = XLSX.utils.json_to_sheet(data);
    const wb = { Sheets: { Stock: ws }, SheetNames: ['Stock'] };

    const buffer = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });

    saveAs(new Blob([buffer]), 'Stock.xlsx');
  }

  // ✅ MENSAJES
  private setMessage(text: string, type: 'success' | 'error'): void {
    this.message = text;
    this.messageType = type;

    setTimeout(() => this.message = '', 4000);
  }
}