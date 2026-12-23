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

```markdown
# CrudRestController

A full-stack Spring Boot web application implementing role-based authentication and a RESTful user management API with dynamic JavaScript (Fetch API) UI updates—no full-page reloads on create, edit, or delete operations.

## Technologies Used

- **Java & Spring Boot** (Spring Web, Spring Security, Spring Data JPA)
- **Hibernate ORM & MySQL** for relational persistence
- **Thymeleaf & Bootstrap 5.3.3** for server-rendered views, modals, and layout
- **JavaScript (Fetch API)** for asynchronous CRUD operations and DOM updates
- **Maven** for build and dependency management

## Prerequisites

- **Java 17+** (matching your project's configured JDK)
- **Maven** installed and available on your `PATH` (this repository does not include a Maven Wrapper / `mvnw`)
- **MySQL** running locally
- **Git**

## Run Instructions

### 1. Clone the Repository

```bash
git clone [https://github.com/diva154/CrudRestController.git](https://github.com/diva154/CrudRestController.git)
cd CrudRestController

```

### 2. Configure MySQL & Environment Variables

Create a MySQL database (for example, `db_demo`):

```sql
CREATE DATABASE db_demo;

```

Set the required environment variables before starting the application (do not commit real credentials to Git):

| Variable | Required | Description | Example                               |
| --- | --- | --- |---------------------------------------|
| `DB_USERNAME` | Yes | MySQL database username | `root`                                |
| `DB_PASSWORD` | Yes | MySQL database password | `password`                            |
| `AdminPassword` | Yes | Seeded password for the `ADMIN` account | `admin_pass`                          |
| `UserPassword` | Yes | Seeded password for the `USER` account | `admin_password`                      |
| `DB_URL` | Optional | JDBC URL override if different from `application.properties` | `jdbc:mysql://localhost:3306/db_demo` |

### 3. Run the Application

Run using Maven directly from the project root:

```bash
mvn spring-boot:run

```

#### Setting Environment Variables by CMD / IDE

**Windows (Command Prompt / CMD)**

```cmd
set DB_USERNAME=root
set DB_PASSWORD=your_db_password
set AdminPassword=admin_pass
set UserPassword=user_pass
mvn spring-boot:run

```

**macOS / Linux (Bash / Zsh)**

```bash
export DB_USERNAME="root"
export DB_PASSWORD="your_db_password"
export AdminPassword="admin_pass"
export UserPassword="user_pass"
mvn spring-boot:run

```

**IntelliJ IDEA**
Open **Run → Edit Configurations**, add the variables to **Environment variables** (`DB_USERNAME=root;DB_PASSWORD=your_db_password;AdminPassword=admin_pass;UserPassword=user_pass`), and launch the main Spring Boot application class.

### 4. Open in Browser

1. Navigate to `http://localhost:8080/login`.
2. Sign in with an Admin or User account:
* **Admin panel:** `http://localhost:8080/admin`
* **User page:** `http://localhost:8080/user`

