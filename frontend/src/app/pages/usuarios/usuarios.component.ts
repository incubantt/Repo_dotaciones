import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { UserService, User } from '../../services/user.service';

@Component({
  selector: 'app-usuarios',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './usuarios.component.html'
})
export class UsuariosComponent {
  users: User[] = [];
  showModal = false;
  saving = false;
  loading = false;
  errorMessage = '';
  modalMessage = '';
  modalType: 'success' | 'error' | '' = '';

  newUser = {
    nombre: '',
    apellido: '',
    email: '',
    password: ''
  };

  constructor(private userService: UserService, private router: Router) {}

  ngOnInit(): void {
    if (!this.userService.getToken()) {
      this.router.navigate(['/login']);
      return;
    }
    this.loadUsers();
  }

  loadUsers(): void {
    this.loading = true;
    this.errorMessage = '';

    this.userService.getUsers().subscribe({
      next: (response) => {
        this.users = response.users ?? [];
        this.loading = false;
      },
      error: (error) => {
        this.loading = false;
        this.users = [];
        this.errorMessage = error?.error?.message || 'No se pudieron cargar los usuarios.';
      }
    });
  }

  openModal(): void {
    this.showModal = true;
    this.resetForm();
  }

  closeModal(): void {
    this.showModal = false;
    this.modalMessage = '';
    this.modalType = '';
  }

  resetForm(): void {
    this.newUser = {
      nombre: '',
      apellido: '',
      email: '',
      password: ''
    };
  }

  saveUser(): void {
    if (!this.newUser.nombre || !this.newUser.apellido || !this.newUser.email || !this.newUser.password) {
      this.modalMessage = 'Completa todos los campos.';
      this.modalType = 'error';
      return;
    }

    this.saving = true;
    this.userService.register(this.newUser).subscribe({
      next: () => {
        this.modalMessage = 'Usuario creado correctamente.';
        this.modalType = 'success';
        this.saving = false;
        this.loadUsers();
        setTimeout(() => this.closeModal(), 1200);
      },
      error: (error) => {
        this.modalMessage = error?.error?.message || 'Error al crear usuario.';
        this.modalType = 'error';
        this.saving = false;
      }
    });
  }
}
