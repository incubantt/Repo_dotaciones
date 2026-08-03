import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

interface ItemLine {
  color?: string;
  talla?: string;
  cantidad: number | null;
}

interface DotacionItem {
  key: string;
  label: string;
  colors?: string[];
  hasSize: boolean;
  sizeOptions?: string[];
  lines: ItemLine[];
}

interface DotacionCategory {
  title: string;
  description: string;
  items: DotacionItem[];
  expanded: boolean;
}

@Component({
  selector: 'app-formulario',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './formulario.component.html',
  styleUrls: ['./formulario.component.css']
})
export class FormularioComponent {
  order = '';
  statusMessage = '';
  statusType: 'success' | 'error' | '' = '';
  categories: DotacionCategory[] = [];
  clothingSizes = ['S', 'M', 'L', 'XL', 'XXL'];
  private http = inject(HttpClient);

  constructor() {
    this.categories = [
      {
        title: 'Planta',
        description: 'Dotaciones para el personal de planta',
        expanded: false,
        items: [
          { key: 'crocs', label: 'Crocs', hasSize: true, sizeOptions: ['36','37','38','39','40','41','42','43','44','45'], lines: [this.createLine()] },
          { key: 'pijamasAzul', label: 'Pijamas Azul', hasSize: true, lines: [this.createLine()] },
          { key: 'pijamasBlanca', label: 'Pijamas Blanca', hasSize: true, lines: [this.createLine()] },
          { key: 'pijamasRojo', label: 'Pijamas Rojo', hasSize: true, lines: [this.createLine()] },
          { key: 'pijamasCaqui', label: 'Pijamas Caqui', hasSize: true, lines: [this.createLine()] },
          { key: 'pijamasVerde', label: 'Pijamas Verde', hasSize: true, lines: [this.createLine()] },
          { key: 'tapabocasAzul', label: 'Tapabocas Azul', hasSize: false, lines: [this.createLine()] },
          { key: 'tapabocasBlanca', label: 'Tapabocas Blanca', hasSize: false, lines: [this.createLine()] },
          { key: 'tapabocasRojo', label: 'Tapabocas Rojo', hasSize: false, lines: [this.createLine()] },
          { key: 'tapabocasCaqui', label: 'Tapabocas Caqui', hasSize: false, lines: [this.createLine()] },
          { key: 'tapabocasVerde', label: 'Tapabocas Verde', hasSize: false, lines: [this.createLine()] },
          { key: 'gorrosAzul', label: 'Gorros Azul', hasSize: false, lines: [this.createLine()] },
          { key: 'gorrosBlanca', label: 'Gorros Blanca', hasSize: false, lines: [this.createLine()] },
          { key: 'gorrosRojo', label: 'Gorros Rojo', hasSize: false, lines: [this.createLine()] },
          { key: 'gorrosCaqui', label: 'Gorros Caqui', hasSize: false, lines: [this.createLine()] },
          { key: 'gorrosVerde', label: 'Gorros Verde', hasSize: false, lines: [this.createLine()] }
        ]
      },
      {
        title: 'Granja',
        description: 'Dotaciones para el personal de granja',
        expanded: false,
        items: [
          { key: 'camiBusoCafe', label: 'Cami-Buso Café', hasSize: true, lines: [this.createLine()] },
          { key: 'camiBusoGris', label: 'Cami-Buso Gris', hasSize: true, lines: [this.createLine()] },
          { key: 'pantalonAzul', label: 'Pantalón Azul', hasSize: true, lines: [this.createLine()] },
          { key: 'pavas', label: 'Pavas', hasSize: false, colors: ['Gris', 'Café'], lines: [this.createLine('Gris')] },
          { key: 'toalla', label: 'Toalla', hasSize: false, lines: [this.createLine()] },
          { key: 'botasAmarillas', label: 'Botas Amarillas', hasSize: true, sizeOptions: ['36','37','38','39','40','41','42','43','44','45'], lines: [this.createLine()] }
        ]
      },
      {
        title: 'Conductor',
        description: 'Dotaciones para el personal de conductor',
        expanded: false,
        items: [
          { key: 'pantalonReflectivo', label: 'Pantalón Reflectivo', hasSize: true, lines: [this.createLine()] },
          { key: 'botasSeguridad', label: 'Botas de Seguridad', hasSize: true, sizeOptions: ['36','37','38','39','40','41','42','43','44','45'], lines: [this.createLine()] },
          { key: 'camisetaRoja', label: 'Camiseta Roja', hasSize: true, lines: [this.createLine()] },
          { key: 'camisetaAzul', label: 'Camiseta Azul', hasSize: true, lines: [this.createLine()] },
          { key: 'gorrasConductor', label: 'Gorras', hasSize: false, lines: [this.createLine()] }
        ]
      },
      {
        title: 'Mantenimiento',
        description: 'Dotaciones para el personal de mantenimiento',
        expanded: false,
        items: [
          { key: 'pantalonCafe', label: 'Pantalón Café', hasSize: true, lines: [this.createLine()] },
          { key: 'camisaCafe', label: 'Camisa Café', hasSize: true, lines: [this.createLine()] },
          { key: 'botasBioelectricas', label: 'Botas Bioeléctricas', hasSize: true, sizeOptions: ['36','37','38','39','40','41','42','43','44','45'], lines: [this.createLine()] }
        ]
      }
    ];
  }

  createLine(color?: string): ItemLine {
    return {
      color: color || '',
      talla: '',
      cantidad: null
    };
  }

  addLine(item: DotacionItem): void {
    item.lines.push(this.createLine(item.colors?.[0]));
  }

  removeLine(item: DotacionItem, index: number): void {
    if (item.lines.length > 1) {
      item.lines.splice(index, 1);
    } else {
      item.lines[0] = this.createLine(item.colors?.[0]);
    }
  }

  toggleCategory(category: DotacionCategory): void {
    category.expanded = !category.expanded;
  }

  guardar(): void {
    const items: any = {};
    
    this.categories.forEach(category => {
      category.items.forEach(item => {
        const validLines = item.lines.filter(line => Number(line.cantidad) > 0);
        if (validLines.length > 0) {
          items[item.key] = validLines.map(line => ({
            nombre: item.label,
            talla: line.talla || 'N/A',
            cantidad: Number(line.cantidad) || 0
          }));
        }
      });
    });

    if (Object.keys(items).length === 0) {
      this.showError('Ingresa al menos un item con cantidad mayor a 0 antes de guardar.');
      return;
    }

    const area = this.order?.trim() || 'Sin área';
    const payload = { area, items };

    console.log('📤 Enviando al backend:', payload);

    this.http.post('http://localhost:3002/api/dotacion', payload).subscribe({
      next: (response: any) => {
        console.log('✅ Respuesta del servidor:', response);
        this.statusType = 'success';
        this.statusMessage = `✅ ${response.msg} (${response.itemsGuardados} items guardados)`;
        
        setTimeout(() => {
          this.resetForm();
          this.statusMessage = '';
          this.statusType = '';
        }, 3000);
      },
      error: (error: any) => {
        console.error('❌ Error:', error);
        this.showError(error.error?.msg || 'Error al guardar la dotación');
      }
    });
  }

  private resetForm(): void {
    this.order = '';
    this.categories.forEach(category => {
      category.items.forEach(item => {
        item.lines = [this.createLine(item.colors?.[0])];
      });
      category.expanded = false;
    });
  }

  private showError(message: string): void {
    this.statusType = 'error';
    this.statusMessage = message;

    setTimeout(() => {
      this.statusMessage = '';
      this.statusType = '';
    }, 5000);
  }
}
