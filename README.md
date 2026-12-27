# Job Application Tracker

A full stack web app to keep track of the jobs you apply for. Users register, log in and manage their own list of applications. Each user sees only their own data.

## Features

- Register and log in with email and password
- JWT authentication, with passwords hashed using BCrypt
- Add, edit and delete job applications
- Change an application's status from the list (Applied, Interview, Rejected, Offer)
- Every user sees only their own applications
- Validation and clear error responses from the API

## Tech stack

| Layer | Technology |
|---|---|
| Backend | Java 21, Spring Boot 4.2, Spring Web MVC, Spring Data JPA (Hibernate), Spring Security |
| Authentication | JWT (jjwt), BCrypt |
| Database | MySQL 8 |
| Frontend | React, Vite |
| Build tools | Maven, npm |

## Screenshots

Add screenshots here, for example:

- `docs/login.png`: login and register screen
- `docs/applications.png`: application list

## Project structure

```
project
├── src/main/java/com/example/jobtracker
│   ├── config          security configuration
│   ├── controller      REST controllers
│   ├── model           JPA entities
│   ├── Repository      Spring Data repositories
│   ├── security        JWT authentication filter
│   └── service         business logic
├── src/main/resources  application.properties
└── frontend            React app (Vite)
```

## Getting started

### Prerequisites

- Java 21 (Java 17 or higher should also work)
- MySQL 8, running on `localhost:3306`
- Node.js (current LTS)

### 1. Clone the repository

```bash
git clone https://github.com/shubhammkudre/jobtracker.git
cd jobtracker
```

### 2. Configure the backend

The app reads its secrets from environment variables, so nothing sensitive is stored in the repository.

| Variable | Description |
|---|---|
| `DB_PASSWORD` | Password of your MySQL `root` user |
| `JWT_SECRET` | Random text of at least 32 characters, used to sign tokens |

The database `jobtracker` is created automatically on first run, and Hibernate creates the tables.

Set the variables, then start the backend:

```bash
# macOS / Linux / Git Bash
export DB_PASSWORD=your_mysql_password
export JWT_SECRET=a-long-random-text-of-32-or-more-characters
./mvnw spring-boot:run
```

On Windows Command Prompt use `set DB_PASSWORD=...` and `mvnw spring-boot:run`. In Eclipse or another IDE, add both variables to the run configuration instead.

The API runs at `http://localhost:8080`.

### 3. Start the frontend

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`. The Vite dev server forwards `/api` requests to the backend on port 8080.

## API

Authentication endpoints are public. Every other endpoint needs the header `Authorization: Bearer <token>`.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Create an account (`email`, `password` of 8+ characters) |
| POST | `/api/auth/login` | Log in and receive `{ "token": "..." }` |
| GET | `/api/health` | Health check |
| GET | `/api/applications` | List your applications |
| GET | `/api/applications/{id}` | Get one application |
| POST | `/api/applications` | Create an application |
| PUT | `/api/applications/{id}` | Update an application |
| DELETE | `/api/applications/{id}` | Delete an application |

Example request body for creating an application:

```json
{
  "company": "Infosys",
  "role": "Java Developer",
  "status": "APPLIED",
  "appliedOn": "2026-12-28"
}
```

`status` is one of `APPLIED`, `INTERVIEW`, `REJECTED` or `OFFER`.

## Roadmap

- [ ] Unit and integration tests
- [ ] Docker setup
- [ ] Live deployment
- [ ] Filter and search applications
- [ ] Count of applications per status

## Author

Shubham Kudre
GitHub: [shubhammkudre](https://github.com/shubhammkudre)
