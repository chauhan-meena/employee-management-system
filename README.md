# AMS Backend API

Employee Task & Project Management System built using Node.js, Express.js, Sequelize ORM, MySQL and Socket.IO.

---

# Features

* JWT Authentication
* Role Based Authorization
* Employee CRUD
* Project Management
* Employee Project Assignment
* Task Management
* Multi Level Manager Hierarchy
* Real-time Socket Notifications
* Pagination
* Search & Filtering
* Sequelize Migrations & Seeders
* Standard API Response Structure

---

# Tech Stack

* Node.js
* Express.js
* Sequelize ORM
* MySQL
* Socket.IO
* JWT Authentication

---

# Roles

| Role     | Access                    |
| -------- | ------------------------- |
| Admin    | Full Access               |
| Manager  | Project & Task Management |
| Employee | Update Own Tasks          |

---

# Setup

## Install Dependencies

```bash
npm install
```

---

# Create Database

```sql
CREATE DATABASE AMS;
```

---

# Environment Variables

Create `.env` file:

```env
PORT=5000
DB_NAME=AMS
DB_USER=root
DB_PASSWORD=your_password
DB_HOST=localhost
JWT_SECRET=secretkey
```

---

# Run Migrations

```bash
npm run migrate
```

OR

```bash
npx sequelize-cli db:migrate
```

---

# Run Seeder

```bash
npm run seed
```

OR

```bash
npx sequelize-cli db:seed:all
```

---

# Start Server

```bash
npm run dev
```

---

# Default Admin

```json
{
  "email": "admin@test.com",
  "password": "123456"
}
```

---

# Main Modules

* Authentication
* Employees
* Projects
* Project Employees
* Tasks
* Hierarchy
* Socket Notifications

---

# API FLOW TESTING

---

# 1. Login Admin

## POST

```http
/api/auth/login
```

Body:

```json
{
  "email": "admin@test.com",
  "password": "123456"
}
```

Save Admin Token.

---

# 2. Create Manager

## POST

```http
/api/employees
```

Authorization:

```txt
Bearer ADMIN_TOKEN
```

Body:

```json
{
  "name": "Manager User",
  "email": "manager@test.com",
  "password": "123456",
  "role": "manager",
  "designation": "Project Manager",
  "mobileNumber": "9999999999"
}
```

---

# 3. Create Employee

## POST

```http
/api/employees
```

Authorization:

```txt
Bearer ADMIN_TOKEN
```

Body:

```json
{
  "name": "Employee User",
  "email": "employee@test.com",
  "password": "123456",
  "role": "employee",
  "designation": "Backend Developer",
  "mobileNumber": "8888888888"
}
```

---

# 4. Create Project

## POST

```http
/api/projects
```

Authorization:

```txt
Bearer ADMIN_TOKEN
```

Body:

```json
{
  "name": "AMS Backend",
  "description": "Task Management System",
  "managerId": 2,
  "startDate": "2026-05-18",
  "endDate": "2026-06-30"
}
```

---

# 5. Assign Employee To Project

## POST

```http
/api/projects/assign-employee
```

Authorization:

```txt
Bearer ADMIN_TOKEN
```

Body:

```json
{
  "projectId": 1,
  "employeeId": 3
}
```

---

# 6. Assign Hierarchy

## POST

```http
/api/hierarchy/assign-manager
```

Authorization:

```txt
Bearer ADMIN_TOKEN
```

Body:

```json
{
  "employeeId": 3,
  "managerId": 2,
  "level": 1
}
```

---

# 7. Login Manager

## POST

```http
/api/auth/login
```

Body:

```json
{
  "email": "manager@test.com",
  "password": "123456"
}
```

Save Manager Token.

---

# 8. Login Employee

## POST

```http
/api/auth/login
```

Body:

```json
{
  "email": "employee@test.com",
  "password": "123456"
}
```

Save Employee Token.

---

# Socket Testing

Open:

[https://amritb.github.io/socketio-client-tool/](https://amritb.github.io/socketio-client-tool/)

---

# Employee Socket Connection

URL:

```txt
http://localhost:5000
```

Click Connect.

Emit Event:

```txt
join
```

Data:

```json
"3"
```

Listen Event:

```txt
taskAssigned
```

---

# Manager Socket Connection

URL:

```txt
http://localhost:5000
```

Click Connect.

Emit Event:

```txt
join
```

Data:

```json
"2"
```

Listen Event:

```txt
taskUpdated
```

---

# 9. Manager Creates Task

## POST

```http
/api/tasks
```

Authorization:

```txt
Bearer MANAGER_TOKEN
```

Body:

```json
{
  "title": "Build Login API",
  "description": "JWT Authentication Module",
  "projectId": 1,
  "assignedEmployee": 3,
  "assignedManager": 2,
  "priority": "high",
  "dueDate": "2026-06-10"
}
```

Employee receives:

```txt
taskAssigned
```

socket notification.

---

# 10. Employee Updates Task

## PUT

```http
/api/tasks/1
```

Authorization:

```txt
Bearer EMPLOYEE_TOKEN
```

Body:

```json
{
  "status": "completed",
  "description": "Task completed successfully"
}
```

Manager receives:

```txt
taskUpdated
```

socket notification.

---

# Search & Pagination Example

## GET

```http
/api/employees?page=1&limit=10&search=john
```

---

# Filtering Example

## GET

```http
/api/employees?role=employee
```

---

# Database Tables

* users
* projects
* project_employees
* tasks
* employee_managers

---

# Socket Events

| Event        | Purpose           |
| ------------ | ----------------- |
| join         | connect user room |
| taskAssigned | notify employee   |
| taskUpdated  | notify managers   |

---

# Project Structure

```txt
src/
 ├── config/
 ├── middlewares/
 ├── modules/
 │    ├── auth/
 │    ├── employee/
 │    ├── project/
 │    ├── hierarchy/
 │    └── task/
 ├── utils/
 ├── migrations/
 ├── seeders/
 └── server.js
```

---

# Author

AMS Backend Practical Assignment Demo
