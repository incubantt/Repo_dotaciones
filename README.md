# Nuevo Proyecto

## Introducción
Este proyecto corresponde a un sistema web full-stack desarrollado para la gestión de dotaciones, stock y usuarios de una organización. Su propósito es centralizar y digitalizar procesos que tradicionalmente pueden ser manuales, facilitando el control de inventario, la administración de solicitudes y el acceso seguro a la plataforma.

La solución está compuesta por un backend desarrollado con Node.js y Express, un frontend construido con Angular y una base de datos MySQL para almacenar la información relacionada con usuarios, formularios y productos. Además, incorpora autenticación mediante JWT para proteger los accesos y garantizar una experiencia segura para los administradores y usuarios del sistema.

## Objetivo del proyecto
Implementar una herramienta sencilla pero funcional que permita:
- gestionar usuarios y accesos al sistema;
- registrar solicitudes o formularios de dotación;
- controlar el stock disponible;
- visualizar información relevante desde un panel de administración;
- ofrecer una solución escalable y fácil de mantener.

## Funcionalidades principales
- Autenticación y autorización de usuarios.
- Gestión de usuarios.
- Registro de formularios y solicitudes.
- Administración de stock.
- Panel de dashboard para consulta general.
- API REST para la comunicación entre frontend y backend.

## Tecnologías utilizadas
- Frontend: Angular, TypeScript, Tailwind CSS
- Backend: Node.js, Express
- Base de datos: MySQL
- Autenticación: JWT
- Herramientas adicionales: dotenv, CORS, npm

## Estructura del proyecto
La estructura general del proyecto es la siguiente:

```text
nuevo-proyecto/
├── backend/
│   ├── src/
│   │   ├── app.js
│   │   ├── index.js
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── routes/
│   │   └── utils/
│   ├── database/
│   │   └── users.sql
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/
│   │   │   ├── guards/
│   │   │   ├── interceptors/
│   │   │   ├── pages/
│   │   │   └── services/
│   │   ├── assets/
│   │   ├── environments/
│   │   └── index.html
│   └── package.json
└── README.md
```

## Setup

### Backend
```bash
cd backend
npm install
npm start
```

### Frontend
```bash
cd frontend
npm install
ng serve
```

### Variables de entorno
```env
PORT=3002
CONNI_KEY=K9x@4Lp!2Qv#8Zm$7Hs^1Nd&5TyRwE3
CONNI_TOKEN=8sK#4Lm@9Qx!2Ty$7Wp&1Na^5VzE3Hd

MYSQL_HOST=localhost
MYSQL_USER=root
MYSQL_PASSWORD=admin
MYSQL_DATABASE=Dotaciones
JWT_SECRET=9fK#2Lm@Xv7Qp!Rz4$Na8Ty&Uc1WsE6Hd3Bj
```