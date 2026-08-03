import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './navbar.component.html'
})
export class NavbarComponent {
  @Output() toggleSidebar = new EventEmitter<void>();

  constructor(private router: Router) {}

  logout() {
    // 🔥 Elimina datos de sesión
    localStorage.removeItem('token'); // o lo que uses
    localStorage.clear(); // opcional si quieres limpiar todo

    // 🔁 Redirige al login
    this.router.navigate(['/login']);
  }
}