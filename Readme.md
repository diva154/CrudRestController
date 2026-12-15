# Spring Boot Security, REST Controllers & JavaScript Fetch API

A full-stack web application built with **Spring Boot**, **Spring Security**, **Spring Data JPA**, and a **JavaScript Fetch API** frontend. It provides role-based authentication (`ROLE_ADMIN` and `ROLE_USER`) and asynchronous user management (`Create`, `Read`, `Update`, `Delete`) without full page reloads.

---

## Project Description

This application implements a multi-tier web architecture where backend REST controllers serve and mutate JSON data while a browser-side JavaScript layer dynamically renders tables, dropdowns, and Bootstrap modals using the Fetch API:

- **Role-Based Access Control (Spring Security):**
    - Users with `ROLE_ADMIN` can access `/admin` and all `/api/admin/**` endpoints, as well as view their own profile via `/user` and `/api/user`.
    - Users with `ROLE_USER` can access `/user` and `/api/user`.
    - Passwords are stored securely using **BCrypt** password encoding.
- **RESTful API Endpoints:**
    - `GET /api/user` — Returns the currently authenticated user's profile.
    - `GET /api/admin/users` — Returns all users.
    - `GET /api/admin/users/{id}` — Returns a single user by ID.
    - `GET /api/admin/roles` — Returns all available roles.
    - `POST /api/admin/users` — Creates a new user with assigned roles.
    - `PUT /api/admin/users/{id}` — Updates an existing user's details and roles.
    - `DELETE /api/admin/users/{id}` — Deletes a user by ID.
- **Asynchronous Frontend (Fetch API & Bootstrap 5):**
    - `src/main/resources/static/js/admin.js` and `src/main/resources/static/js/user.js` fetch JSON data asynchronously and update the DOM (`#usersTableBody`, `#userTableBody`, `#editUserModal`, `#deleteUserModal`, and `#newUserForm`) without reloading the page.

---

## Technologies Used

- **Backend:** Java 17+, Spring Boot, Spring MVC, Spring Security, Spring Data JPA, Hibernate
- **Database:** MySQL
- **Frontend:** HTML5, Bootstrap 5.3.3, Thymeleaf, JavaScript (ES6+ Fetch API)
- **Build & Tooling:** Maven, IntelliJ IDEA, Git

---

## Run Instructions

### 1. Clone the Repository

```bash
git clone <https://github.com/diva154/CrudRestController.git>
cd <CrudRestController>
```

### 2. Configure MySQL & Environment Variables

Create a MySQL database (for example, `db_demo`):

```sql
CREATE DATABASE db_demo;
```

Configure your database connection properties (`DB_URL`, `DB_USERNAME`, `DB_PASSWORD`) and any initial user seed environment variables in `src/main/resources/application.properties` or in your IDE/system environment variables.

### 3. Run the Application

Run using Maven Wrapper from the project root:

```bash
./mvnw spring-boot:run
```

*(On Windows, you can also run `mvnw.cmd spring-boot:run` or launch the main Spring Boot application class directly in IntelliJ IDEA.)*

### 4. Open in Browser

1. Navigate to `http://localhost:8080/login`.
2. Sign in with an Admin or User account:
    - Admin panel: `http://localhost:8080/admin`
    - User page: `http://localhost:8080/user`
