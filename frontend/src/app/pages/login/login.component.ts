import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html'
})
export class LoginComponent {
  username = '';
  password = '';
  loading = false;
  errorMessage = '';

  constructor(private router: Router, private userService: UserService) {}

  login() {
    if (!this.username || !this.password) {
      this.errorMessage = 'Ingresa usuario y contraseña';
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    this.userService.login(this.username, this.password).subscribe({
      next: (response) => {
        this.loading = false;
        this.userService.setToken(response.token);
        this.router.navigate(['/formulario']);
      },
      error: (error) => {
        this.loading = false;
        this.errorMessage = error?.error?.message || 'Error al iniciar sesión';
      }
    });
  }
}

