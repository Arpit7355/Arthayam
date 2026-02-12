# 💰 Arthayam — Bank Management System

A full-stack **Bank Management System** built with **Spring Boot** and **Angular**, featuring secure authentication, real-time updates, account management, transaction tracking, and virtual card management.

---

## ✨ Features

- **User Authentication** — Secure signup & login with JWT-based authentication
- **Account Management** — View and manage bank accounts
- **Transaction Tracking** — Monitor transaction history with detailed views
- **Virtual Cards** — Manage virtual debit/credit cards
- **Real-Time Updates** — Live notifications powered by WebSocket (STOMP over SockJS)
- **Role-Based Access** — Protected routes with Angular auth guards
- **Contact Support** — In-app contact form for customer support
- **Responsive Dashboard** — Modern, interactive dashboard with multiple views

---

## 🏗️ Tech Stack

### Backend

| Technology | Version | Purpose |
|---|---|---|
| Java | 17 | Language |
| Spring Boot | 3.2.3 | Application framework |
| Spring Security | — | Authentication & authorization |
| Spring Data JPA | — | Data persistence |
| Spring WebSocket | — | Real-time communication |
| H2 Database | — | In-memory database |
| JWT (jjwt) | 0.11.5 | Token-based auth |
| Lombok | 1.18.36 | Boilerplate reduction |
| Maven | — | Build tool |

### Frontend

| Technology | Version | Purpose |
|---|---|---|
| Angular | 19.2 | UI framework |
| TypeScript | 5.7 | Language |
| RxJS | 7.8 | Reactive programming |
| STOMP.js | 7.3 | WebSocket messaging |
| SockJS | 1.6 | WebSocket fallback |
| Karma + Jasmine | — | Unit testing |

---

## 📁 Project Structure

```
Arthayam/
├── Backend/                          # Spring Boot API
│   ├── pom.xml
│   └── src/main/java/com/bms/backend/
│       ├── BackendApplication.java   # Application entry point
│       ├── config/                   # WebSocket configuration
│       ├── controller/
│       │   ├── AuthController.java   # Login, signup endpoints
│       │   ├── DashboardController.java
│       │   └── TransactionController.java
│       ├── entity/
│       │   ├── User.java
│       │   ├── Account.java
│       │   ├── Transaction.java
│       │   └── Card.java
│       ├── repository/               # JPA repositories
│       └── security/
│           ├── SecurityConfig.java   # Spring Security config
│           ├── JwtFilter.java        # JWT request filter
│           ├── JwtService.java       # Token generation & validation
│           └── AppConfig.java
│
└── Frontend/                         # Angular SPA
    ├── package.json
    └── src/app/
        ├── app.routes.ts             # Route definitions
        ├── components/
        │   ├── landing/              # Home / landing page
        │   ├── login/                # Login page
        │   ├── signup/               # Registration page
        │   ├── contact/              # Contact form
        │   └── dashboard/            # Main dashboard
        │       ├── account-card/     # Account details view
        │       ├── balance-card/     # Transactions view
        │       └── cards-card/       # Virtual cards view
        ├── guards/                   # Auth guard (route protection)
        ├── interceptors/             # HTTP interceptors (JWT attach)
        └── services/
            ├── api.service.ts        # REST API calls
            ├── auth.service.ts       # Authentication logic
            └── websocket.service.ts  # Real-time WebSocket connection
```

---

## 🚀 Getting Started

### Prerequisites

- **Java 17+** — [Download](https://adoptium.net/)
- **Maven 3.8+** — [Download](https://maven.apache.org/download.cgi)
- **Node.js 18+** — [Download](https://nodejs.org/)
- **Angular CLI** — Install via `npm install -g @angular/cli`

### 1. Clone the Repository

```bash
git clone <repository-url>
cd Arthayam
```

### 2. Start the Backend

```bash
cd Backend
mvn spring-boot:run
```

The API server starts at **http://localhost:8080**.

> The H2 console is available at **http://localhost:8080/h2-console**
> - JDBC URL: `jdbc:h2:mem:testdb`
> - Username: `sa` / Password: `password`

### 3. Start the Frontend

```bash
cd Frontend
npm install
ng serve
```

The Angular app starts at **http://localhost:4200**.

---

## 🔐 Authentication Flow

```
┌──────────┐      POST /auth/signup       ┌──────────┐
│  Client   │ ──────────────────────────▸ │  Server  │
│ (Angular) │                             │ (Spring) │
│           │      POST /auth/login       │          │
│           │ ──────────────────────────▸ │          │
│           │ ◂────────── JWT Token ───── │          │
│           │                             │          │
│           │  Authenticated Requests     │          │
│           │  (Authorization: Bearer)    │          │
│           │ ──────────────────────────▸ │          │
└──────────┘                              └──────────┘
```

1. User registers via the **Signup** page
2. User logs in and receives a **JWT token**
3. Token is attached to subsequent requests via an **HTTP interceptor**
4. Protected routes are guarded by the **Angular auth guard**

---

## 🧪 Running Tests

### Backend

```bash
cd Backend
mvn test
```

### Frontend

```bash
cd Frontend
ng test
```

---

## 📄 License

This project is for educational / personal use.
