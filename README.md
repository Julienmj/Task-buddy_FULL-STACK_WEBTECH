> 📎 For clarity viewing, use the GitHub link: **https://github.com/Julienmj/Task-buddy_FULL-STACK_WEBTECH**

---

# TaskBuddy — Full Stack Assignment

**Mugisha Julien — 26967**

---

## About This Project

This is a full stack web application built as part of a Web Technologies assignment.

The assignment required:
- Building a **REST API backend** with Spring Boot
- Testing all endpoints via the **Swagger UI**
- Connecting the backend to an existing **Vue.js frontend**

The full stack (backend + frontend integration) was handled entirely by **Mugisha Julien (26967)**.

---

## Tech Stack

| Layer     | Technology                          |
|-----------|-------------------------------------|
| Backend   | Java 23, Spring Boot 4, Spring MVC  |
| Database  | MySQL (via Hibernate / Spring JPA)  |
| Docs/Test | SpringDoc OpenAPI 3 (Swagger UI)    |
| Frontend  | Vue.js 3, Vite, Pinia               |

---

## Backend Structure

```
BACKEND/src/main/java/mj/taskbuddy/
│
├── TaskbuddyApplication.java       ← Entry point
│
├── config/
│   └── WebConfig.java              ← CORS configuration (allows frontend on :5173 / :5174)
│
├── domain/
│   ├── Task.java                   ← Task entity (id, title, description, priority, status, dueDate)
│   ├── User.java                   ← User entity (id, username, email, password)
│   ├── TaskPriority.java           ← Enum: LOW | MEDIUM | HIGH
│   └── TaskStatus.java             ← Enum: TODO | IN_PROGRESS | DONE
│
├── dto/
│   ├── RegisterRequest.java        ← Payload for user registration
│   ├── LoginRequest.java           ← Payload for login
│   ├── AuthResponse.java           ← Response returned after auth
│   └── TaskCreateRequest.java      ← Payload for creating a task
│
├── repository/
│   ├── UserRepository.java         ← JPA queries for users
│   └── TaskRepository.java         ← JPA queries for tasks
│
├── service/
│   ├── TaskService.java            ← Service interface
│   └── TaskServiceImpl.java        ← Business logic implementation
│
├── web/
│   ├── AuthController.java         ← POST /api/auth/register, POST /api/auth/login
│   └── TaskController.java         ← Full CRUD on /api/tasks
│
└── exception/
    └── GlobalExceptionHandler.java ← Centralized error handling
```

---

## API Endpoints

### Auth — `/api/auth`

| Method | Endpoint              | Description        |
|--------|-----------------------|--------------------|
| POST   | `/api/auth/register`  | Register a new user |
| POST   | `/api/auth/login`     | Login with email + password |

### Tasks — `/api/tasks`

| Method | Endpoint                  | Description              |
|--------|---------------------------|--------------------------|
| GET    | `/api/tasks`              | Get all tasks            |
| GET    | `/api/tasks/{id}`         | Get a single task        |
| POST   | `/api/tasks`              | Create a new task        |
| PUT    | `/api/tasks/{id}`         | Update a task            |
| PATCH  | `/api/tasks/{id}/status`  | Update task status only  |
| DELETE | `/api/tasks/{id}`         | Delete a task            |
| POST   | `/api/tasks/{id}/share`   | Share a task with a user |

---

## Swagger UI Testing

All endpoints were tested through the Swagger UI interface provided by SpringDoc OpenAPI.

**URL:** `http://localhost:8081/swagger-ui/index.html`

### Screenshots

**Swagger UI Overview**

![Swagger UI](./Screenshot/Swagger%20ui%20interface.png)

**GET all tasks via Swagger**

![Get Tasks](./Screenshot/viewing%20tasks%20via%20swagger%20by%20get%20api.png)

**Deleting a task via Swagger**

![Delete Task](./Screenshot/deleting%20a%20task%20via%20swagger.png)

---

## Frontend Integration

The Vue.js frontend runs on `http://localhost:5173` and communicates with the backend via Axios.

CORS is configured in `WebConfig.java` to allow requests from both `:5173` and `:5174`.

### Screenshots

**Landing Page**

![Landing](./Screenshot/Front-end%20interface.png)

**Register on the web interface**

![Register](./Screenshot/Registering%20on%20web%20interface.png)

**Interface after login**

![Dashboard](./Screenshot/interface%20after%20login.png)

**Creating a task on the interface**

![Create Task](./Screenshot/creating%20a%20task%20on%20the%20interface.png)

**Task saved in the database**

![DB Task](./Screenshot/task%20saved%20in%20the%20task%20table%20in%20the%20db.png)

**User registered in MySQL**

![DB User](./Screenshot/User%20registered%20in%20the%20mysql%20user%20table.png)

---

## How to Clone and Run

### Prerequisites
- Java 23+
- Maven
- MySQL running locally
- Node.js + npm (for frontend)

### 1. Clone the repo

```bash
git clone https://github.com/Julienmj/Task-buddy_FULL-STACK_WEBTECH.git
cd Task-buddy_FULL-STACK_WEBTECH
```

### 2. Set up the database

Create a MySQL database named `myappdb`:

```sql
CREATE DATABASE myappdb;
```

> The default config uses `root` with no password. Adjust `application.properties` if needed.

### 3. Run the backend

```bash
cd BACKEND
mvn spring-boot:run
```

Backend runs on `http://localhost:8081`

### 4. Run the frontend

```bash
cd FRONTEND
npm install
npm run dev
```

Frontend runs on `http://localhost:5173`

### 5. Open Swagger

```
http://localhost:8081/swagger-ui/index.html
```

---

*Mugisha Julien — 26967 — Web Technologies Assignment*
