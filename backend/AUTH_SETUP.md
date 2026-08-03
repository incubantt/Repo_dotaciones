# Guía de instalación - Autenticación de Usuario

## 1. Instalar dependencias requeridas

Ejecuta el siguiente comando en la carpeta `backend`:

```bash
npm install bcrypt jsonwebtoken
```

## 2. Crear la tabla de usuarios

Ejecuta el script SQL en tu base de datos MySQL:

```bash
mysql -u root -p tu_base_de_datos < database/users.sql
```

O copia y ejecuta manualmente el contenido de `database/users.sql` en tu cliente MySQL.

## 3. Configurar variables de entorno

Crea un archivo `.env` en la carpeta `backend` con las siguientes variables:

```env
MYSQL_HOST=localhost
MYSQL_USER=root
MYSQL_PASSWORD=tu_contraseña
MYSQL_DATABASE=tu_base_de_datos
JWT_SECRET=tu_clave_secreta_super_segura
PORT=3000
```

## 4. Estructura de las APIs

### POST `/api/auth/register`
Registra un nuevo usuario

**Request body:**
```json
{
  "email": "usuario@example.com",
  "password": "password123",
  "firstName": "Juan",
  "lastName": "Pérez"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Usuario registrado exitosamente",
  "userId": 1
}
```

### POST `/api/auth/login`
Inicia sesión y obtiene un token JWT

**Request body:**
```json
{
  "email": "usuario@example.com",
  "password": "password123",
  "rememberMe": false
}
```

**Response:**
```json
{
  "success": true,
  "message": "Inicio de sesión exitoso",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "email": "usuario@example.com",
    "firstName": "Juan",
    "lastName": "Pérez"
  }
}
```

### GET `/api/auth/profile`
Obtiene el perfil del usuario autenticado

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "user": {
    "id": 1,
    "email": "usuario@example.com",
    "firstName": "Juan",
    "lastName": "Pérez",
    "createdAt": "2026-05-13T16:30:00.000Z"
  }
}
```
