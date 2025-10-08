# 🧠 Lab Projects API - NestJS + PostgreSQL + Docker

## 📘 Descripción
Este proyecto implementa una API REST desarrollada con **NestJS** y **TypeORM**, conectada a una base de datos **PostgreSQL** ejecutada en **Docker**.  
El objetivo es gestionar proyectos, participantes, tareas, roles y estados para un laboratorio de investigación, garantizando el cumplimiento de 5 reglas de negocio críticas.

---

## 🧩 Requisitos previos

Asegúrate de tener instalado en tu máquina:

- [Node.js](https://nodejs.org/) (versión 18 o superior)
- [npm](https://www.npmjs.com/)
- [Docker Desktop](https://www.docker.com/)
- [Git](https://git-scm.com/)

---

## ⚙️ 1. Crear y configurar el proyecto NestJS

### 🔹 Instalar el CLI de NestJS
```bash
npm install -g @nestjs/cli
```

### 🔹 Crear el proyecto base
```bash
nest new lab-projects-api
```
Selecciona **npm** como gestor de paquetes (o yarn si prefieres).

### 🔹 Acceder al proyecto
```bash
cd lab-projects-api
```

---

## 🐘 2. Configurar PostgreSQL con Docker

Crea un archivo llamado `docker-compose.yml` en la raíz del proyecto:

```yaml
version: '3.8'

services:
  postgres:
    image: postgres:16
    restart: always
    environment:
      POSTGRES_USER: nestuser
      POSTGRES_PASSWORD: nestpass
      POSTGRES_DB: lab_projects_db
    ports:
      - "5432:5432"
    volumes:
      - ./pgdata:/var/lib/postgresql/data

  pgadmin:
    image: dpage/pgadmin4
    restart: always
    environment:
      PGADMIN_DEFAULT_EMAIL: admin@lab.com
      PGADMIN_DEFAULT_PASSWORD: admin
    ports:
      - "5050:80"
```

### 🔹 Levantar los contenedores
```bash
docker compose up -d
```

### 🔹 Verificar que los contenedores estén corriendo
```bash
docker ps
```
Deberías ver algo como:
```
lab-projects-api-postgres-1
lab-projects-api-pgadmin-1
```

### 🔹 Acceder al contenedor de PostgreSQL (opcional)
```bash
docker exec -it lab-projects-api-postgres-1 psql -U nestuser -d lab_projects_db
```

### 🔹 Acceder a pgAdmin
Abre tu navegador en `http://localhost:5050` y usa:
- Email: `admin@lab.com`
- Password: `admin`

---

## 🌍 3. Configurar las variables de entorno

Crea el archivo `.env` en la raíz del proyecto con el siguiente contenido:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=nestuser
DB_PASS=nestpass
DB_NAME=lab_projects_db
PORT=3000
```

---

## 🔌 4. Instalar dependencias del proyecto

### 🔹 Instalar TypeORM y PostgreSQL
```bash
npm install --save @nestjs/typeorm typeorm pg
```

### 🔹 Instalar manejo de configuración (ConfigModule)
```bash
npm install --save @nestjs/config
```

### 🔹 Instalar validadores para DTOs
```bash
npm install class-validator class-transformer
```

---

## 🧱 5. Configurar TypeORM en app.module.ts

Actualiza tu `src/app.module.ts`:

```typescript
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { StatusModule } from './status/status.module';
import { ProjectsModule } from './projects/projects.module';
import { ParticipantsModule } from './participants/participants.module';
import { RolesModule } from './roles/roles.module';
import { TaskTrackingModule } from './task-tracking/task-tracking.module';
import { ProjectParticipantsModule } from './project-participants/project-participants.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST,
      port: parseInt(process.env.DB_PORT || '5432'),
      username: process.env.DB_USER,
      password: process.env.DB_PASS,
      database: process.env.DB_NAME,
      autoLoadEntities: true,
      synchronize: true, // ⚠️ Solo en desarrollo
    }),
    StatusModule,
    ProjectsModule,
    ParticipantsModule,
    RolesModule,
    TaskTrackingModule,
    ProjectParticipantsModule,
  ],
})
export class AppModule {}
```

---

## 🧩 6. Generar módulos, controladores y servicios

### 🔹 Crear módulos individualmente
```bash
nest g module projects
nest g module participants
nest g module roles
nest g module status
nest g module task-tracking
nest g module project-participants
```

### 🔹 Crear controladores
```bash
nest g controller projects --no-spec
nest g controller participants --no-spec
nest g controller roles --no-spec
nest g controller status --no-spec
nest g controller task-tracking --no-spec
nest g controller project-participants --no-spec
```

### 🔹 Crear servicios
```bash
nest g service projects --no-spec
nest g service participants --no-spec
nest g service roles --no-spec
nest g service status --no-spec
nest g service task-tracking --no-spec
nest g service project-participants --no-spec
```

### ⚙️ Alternativa: Crear recursos completos automáticamente (CRUD)

También puedes generar módulo + controlador + servicio + DTOs con un solo comando:

```bash
nest g resource projects
nest g resource participants
nest g resource roles
nest g resource status
nest g resource task-tracking
nest g resource project-participants
```

Selecciona:
```
? What transport layer do you use? REST API
? Would you like to generate CRUD entry points? Yes
```

---

## 📊 Modelo de Datos

### Entidades del Sistema

1. **Status** - Estados para proyectos y tareas
2. **Projects** - Proyectos con jerarquía (macro/regular)
3. **Participants** - Participantes del sistema
4. **Roles** - Roles asignables a participantes
5. **TaskTracking** - Tareas asociadas a proyectos
6. **ProjectParticipants** - Relación N:M entre proyectos, participantes y roles

### Diagrama de Relaciones

```
┌─────────────┐         ┌──────────────────┐         ┌──────────────┐
│   Status    │────────▶│     Projects     │◀────────│  Participants│
└─────────────┘         └──────────────────┘         └──────────────┘
                               │    ▲                        │
                               │    │ parent_id              │
                               ▼    │                        │
                        ┌──────────────────┐                 │
                        │  TaskTracking    │                 │
                        └──────────────────┘                 │
                                                             │
                        ┌──────────────────┐                │
                        │      Roles       │                │
                        └──────────────────┘                │
                               │                             │
                               └──────────┬──────────────────┘
                                          │
                               ┌──────────▼──────────┐
                               │ ProjectParticipants │
                               └─────────────────────┘
```

---

## 🎯 Reglas de Negocio Implementadas

### 📌 Regla 1: Jerarquía de Proyectos
**Descripción:** Un proyecto solo puede tener como padre a un proyecto de tipo "macro".

**Propósito:** Garantizar que solo los macroproyectos contengan otros proyectos.

**Implementación:**
- Validación en `ProjectsService.create()` 
- Validación en `ProjectsService.update()`
- Se verifica que si `parent_id` está presente, el proyecto padre debe tener `type = 'macro'`

**Ejemplo de error:**
```json
{
  "statusCode": 400,
  "message": "Un proyecto solo puede tener como padre a un proyecto de tipo \"macro\""
}
```

---

### 📌 Regla 2: Asignación Única de Roles
**Descripción:** Un participante no puede estar asignado dos veces al mismo proyecto con el mismo rol, pero sí puede poseer dos roles diferentes en el mismo proyecto.

**Propósito:** Evitar duplicidad en asignaciones pero permitir múltiples roles.

**Implementación:**
- Restricción `@Unique(['project_id', 'participant_id', 'role_id'])` en la entidad `ProjectParticipant`
- TypeORM lanza automáticamente un error si se intenta crear un registro duplicado

**Ejemplo válido:**
```json
// ✅ Participante 1 con Rol "Developer" en Proyecto 1
{ "project_id": 1, "participant_id": 1, "role_id": 2 }

// ✅ Participante 1 con Rol "Project Manager" en Proyecto 1
{ "project_id": 1, "participant_id": 1, "role_id": 1 }
```

**Ejemplo inválido:**
```json
// ❌ Participante 1 con Rol "Developer" en Proyecto 1 (duplicado)
{ "project_id": 1, "participant_id": 1, "role_id": 2 }
```

---

### 📌 Regla 3: Estados Válidos para Tareas
**Descripción:** El estado de una tarea solo puede ser "Pending", "In Progress" o "Completed".

**Propósito:** Mantener consistencia en el ciclo de vida de las tareas.

**Implementación:**
- Validación en `TaskTrackingService.validateTaskStatus()`
- Se verifica que el `status_id` corresponda a un estado con nombre válido
- Arreglo de estados permitidos: `['Pending', 'In Progress', 'Completed']`

**Ejemplo de error:**
```json
{
  "statusCode": 400,
  "message": "El estado de una tarea solo puede ser: Pending, In Progress, Completed"
}
```

---

### 📌 Regla 4: Consistencia Temporal
**Descripción:** La fecha de finalización de un proyecto debe ser posterior a la fecha de inicio.

**Propósito:** Validar la consistencia temporal en los proyectos.

**Implementación:**
- Validación en `ProjectsService.create()`
- Validación en `ProjectsService.update()`
- Comparación: `end_date` debe ser mayor que `start_date`

**Ejemplo de error:**
```json
{
  "statusCode": 400,
  "message": "La fecha de finalización debe ser posterior a la fecha de inicio"
}
```

---

### 📌 Regla 5: Completitud antes de Finalizar
**Descripción:** Un proyecto no puede marcarse como "Completed" si aún existen tareas en estado distinto de "Completed".

**Propósito:** Garantizar que todos los entregables estén listos antes de cerrar un proyecto.

**Implementación:**
- Validación en `ProjectsService.update()` al cambiar `status_id`
- Query que cuenta tareas incompletas del proyecto
- Si hay tareas pendientes o en progreso, se bloquea el cambio de estado

**Ejemplo de error:**
```json
{
  "statusCode": 400,
  "message": "No se puede marcar el proyecto como \"Completed\" mientras existan tareas incompletas"
}
```

---

## 🚀 8. Ejecutar el proyecto NestJS

### 🔹 Modo desarrollo
```bash
npm run start:dev
```

El servidor se ejecutará en: 👉 **http://localhost:3000**

### 🔹 Modo producción
```bash
npm run build
npm run start:prod
```

---

## 🔌 Endpoints de la API

### Status
- `GET /status` - Obtener todos los estados
- `GET /status/:id` - Obtener un estado específico
- `POST /status` - Crear nuevo estado
- `PATCH /status/:id` - Actualizar estado
- `DELETE /status/:id` - Eliminar estado

### Projects
- `GET /projects` - Obtener todos los proyectos
- `GET /projects/:id` - Obtener un proyecto específico
- `POST /projects` - Crear nuevo proyecto
- `PATCH /projects/:id` - Actualizar proyecto
- `DELETE /projects/:id` - Eliminar proyecto

### Participants
- `GET /participants` - Obtener todos los participantes
- `GET /participants/:id` - Obtener un participante específico
- `POST /participants` - Crear nuevo participante
- `PATCH /participants/:id` - Actualizar participante
- `DELETE /participants/:id` - Eliminar participante

### Roles
- `GET /roles` - Obtener todos los roles
- `GET /roles/:id` - Obtener un rol específico
- `POST /roles` - Crear nuevo rol
- `PATCH /roles/:id` - Actualizar rol
- `DELETE /roles/:id` - Eliminar rol

### Tasks
- `GET /tasks` - Obtener todas las tareas
- `GET /tasks/:id` - Obtener una tarea específica
- `POST /tasks` - Crear nueva tarea
- `PATCH /tasks/:id` - Actualizar tarea
- `DELETE /tasks/:id` - Eliminar tarea

### Project Participants
- `GET /project-participants` - Obtener todas las asignaciones
- `GET /project-participants/:id` - Obtener una asignación específica
- `POST /project-participants` - Crear nueva asignación
- `DELETE /project-participants/:id` - Eliminar asignación

---

## 📝 Ejemplos de Uso

### Crear un Status
```bash
curl -X POST http://localhost:3000/status \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Pending",
    "entity_type": "task"
  }'
```

### Crear un Macroproyecto
```bash
curl -X POST http://localhost:3000/projects \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Sistema de Gestión Integral",
    "description": "Proyecto macro principal",
    "start_date": "2024-01-01",
    "end_date": "2024-12-31",
    "type": "macro",
    "status_id": 1
  }'
```

### Crear un Proyecto Regular (hijo)
```bash
curl -X POST http://localhost:3000/projects \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Módulo de Autenticación",
    "description": "Sistema de login y seguridad",
    "start_date": "2024-02-01",
    "end_date": "2024-04-30",
    "type": "regular",
    "status_id": 1,
    "parent_id": 1
  }'
```

### Asignar Participante a Proyecto
```bash
curl -X POST http://localhost:3000/project-participants \
  -H "Content-Type: application/json" \
  -d '{
    "project_id": 1,
    "participant_id": 1,
    "role_id": 1
  }'
```

---

## 🧰 9. Comandos útiles de Docker

### Ver contenedores activos
```bash
docker ps
```

### Detener contenedores
```bash
docker compose down
```

### Reiniciar contenedores
```bash
docker compose restart
```

### Eliminar volúmenes (reiniciar la base de datos)
```bash
docker compose down -v
```

### Ver logs de PostgreSQL
```bash
docker logs lab-projects-api-postgres-1
```

---

## 📚 10. Estructura del proyecto

```
lab-projects-api/
│
├── src/
│   ├── app.module.ts
│   ├── main.ts
│   ├── projects/
│   │   ├── project.entity.ts
│   │   ├── projects.service.ts
│   │   ├── projects.controller.ts
│   │   ├── projects.module.ts
│   │   └── dto/
│   ├── participants/
│   │   ├── participant.entity.ts
│   │   ├── participants.service.ts
│   │   ├── participants.controller.ts
│   │   ├── participants.module.ts
│   │   └── dto/
│   ├── roles/
│   │   ├── role.entity.ts
│   │   ├── roles.service.ts
│   │   ├── roles.controller.ts
│   │   ├── roles.module.ts
│   │   └── dto/
│   ├── status/
│   │   ├── status.entity.ts
│   │   ├── status.service.ts
│   │   ├── status.controller.ts
│   │   ├── status.module.ts
│   │   └── dto/
│   ├── task-tracking/
│   │   ├── task-tracking.entity.ts
│   │   ├── task-tracking.service.ts
│   │   ├── task-tracking.controller.ts
│   │   ├── task-tracking.module.ts
│   │   └── dto/
│   └── project-participants/
│       ├── project-participant.entity.ts
│       ├── project-participants.service.ts
│       ├── project-participants.controller.ts
│       ├── project-participants.module.ts
│       └── dto/
│
├── .env
├── docker-compose.yml
├── package.json
└── README.md
```

---

## ✅ 11. Comprobación rápida de conexión

### Verificar conexión a PostgreSQL
```bash
docker exec -it lab-projects-api-postgres-1 psql -U nestuser -d lab_projects_db
```

### Dentro de psql:
```sql
\l      -- Lista las bases de datos
\dt     -- Lista las tablas
\d projects  -- Describe la tabla projects
```

---

## 🗄️ Datos Iniciales (Seed)

Puedes ejecutar el siguiente SQL para crear datos de prueba:

```sql
-- Insertar estados para proyectos
INSERT INTO status (name, entity_type) VALUES 
('Planning', 'project'),
('In Progress', 'project'),
('Completed', 'project'),
('On Hold', 'project');

-- Insertar estados para tareas
INSERT INTO status (name, entity_type) VALUES 
('Pending', 'task'),
('In Progress', 'task'),
('Completed', 'task');

-- Insertar roles
INSERT INTO roles (name) VALUES 
('Project Manager'),
('Developer'),
('Designer'),
('Tester'),
('Analyst');

-- Insertar participantes
INSERT INTO participants (name, email) VALUES 
('Juan Pérez', 'juan.perez@lab.com'),
('María García', 'maria.garcia@lab.com'),
('Carlos López', 'carlos.lopez@lab.com');
```

---

## 🐛 Solución de Problemas

### Error: "Cannot connect to PostgreSQL"
- Verifica que Docker esté corriendo: `docker ps`
- Revisa las credenciales en `.env`
- Reinicia los contenedores: `docker compose restart`

### Error: "Port 5432 already in use"
- Otro servicio PostgreSQL está corriendo
- Cambia el puerto en `docker-compose.yml`: `"5433:5432"`
- Actualiza `DB_PORT=5433` en `.env`

### Error: "Module not found"
- Reinstala dependencias: `npm install`
- Limpia cache: `npm cache clean --force`

---

## 🧾 Créditos

Desarrollado como parte del laboratorio de investigación - **Gestión de proyectos y tareas con NestJS y PostgreSQL**.

**Tecnologías utilizadas:**
- NestJS 10.x
- TypeORM 0.3.x
- PostgreSQL 16
- Docker & Docker Compose

---

## 📖 Referencias

- [Documentación NestJS](https://docs.nestjs.com/)
- [Documentación TypeORM](https://typeorm.io/)
- [Documentación PostgreSQL](https://www.postgresql.org/docs/)
- [Docker Compose](https://docs.docker.com/compose/)

---

**¡Listo para desarrollar! 🚀**

## Compile and run the project

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

## Run tests

```bash
# unit tests
$ npm run test

# e2e tests
$ npm run test:e2e

# test coverage
$ npm run test:cov
```

