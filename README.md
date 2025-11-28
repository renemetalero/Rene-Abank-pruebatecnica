# Prueba Técnica Full-Stack Abank

Sistema de gestión de proyectos ligeros con autenticación JWT, API en .NET 8 y front-end en Angular 19 con NgRx.

## Requisitos previos
- Docker
- Docker Compose

## Despliegue
Ejecuta en la raíz del repositorio:

```bash
docker compose up --build
```

La API quedará disponible en `http://localhost:8080/api` y el front-end en `http://localhost:4200`.

## Estructura
- `backend/`: API ASP.NET Core 8 con EF Core y JWT.
- `frontend/`: Angular 19 con rutas protegidas, NgRx para estado global e interceptor de JWT.
- `database/`: scripts de inicialización PostgreSQL (`01_create_tables.sql`).
- `docker-compose.yml`: orquesta base de datos, API y cliente.

## Decisiones de diseño
- **Persistencia**: PostgreSQL + Entity Framework Core con modelos `User`, `Project` y `TaskItem`, claves foráneas y cascada para mantener consistencia.
- **Seguridad**: JWT con `Microsoft.AspNetCore.Authentication.JwtBearer`; hash de contraseñas usando BCrypt. Endpoints CRUD de proyectos y tareas protegidos por `[Authorize]`.
- **Front-End**: Angular 19 con componentes standalone y NgRx para gestionar token, proyectos y tareas. Guards y un interceptor añaden el token a cada petición.
- **Contenerización**: Dockerfiles multi-stage para backend y frontend. Nginx sirve el build de Angular y reenvía `/api` al servicio de backend. Docker Compose define redes y volúmenes para una experiencia reproducible.

## Endpoints principales
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/projects`
- `POST /api/projects`
- `GET /api/projects/{projectId}/tasks`
- `POST /api/projects/{projectId}/tasks`
- `PUT /api/tasks/{id}/state`
