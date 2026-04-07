# Expense Tracker

## Project Overview

Expense Tracker is a personal finance management application that helps users record and analyze daily expenses. The app provides complete CRUD functionality, data statistics, and visualization charts to help users better manage their personal finances.

## Technology Stack

**Frontend Technologies:**

- HTML5
- CSS3 (using Tailwind CSS framework)
- JavaScript (native ES6+)
- Chart.js (data visualization)
- Flatpickr (date picker with dd/MM/yyyy format)

**Backend Technologies:**

- Spring Boot 4.0.3 (Java framework)
- MySQL 8.0 (database)
- RESTful API
- Hibernate / JPA (ORM)

## Features

### Core Features

- Add expense records (title, category, amount, date, description)
- View all expense records in a list
- Edit existing expense records
- Delete expense records
- Filter expenses by category
- Monthly expenditure trend analysis

### Statistics & Analysis

- Summarize expense amounts by category
- Monthly expenditure trend line chart
- Total expenditure for current month
- Number of expenditure categories

## Project Structure

### Frontend

- `src/main/resources/static/index.html` - Main page (single-page application)

### Backend

- `src/main/java/.../ExpenseTrackerApplication.java` - Application entry point
- `src/main/java/.../entity/Expense.java` - Entity class
- `src/main/java/.../repository/ExpenseRepository.java` - Data access interface
- `src/main/java/.../controller/ExpenseController.java` - REST controller

### Database

- `finance_tracker.sql` - Database export file with table structure and sample data

## Database Design

**Table: `expenses`**

| Field       | Type           | Description     |
|-------------|----------------|-----------------|
| id          | BIGINT         | Primary key, auto-increment |
| title       | VARCHAR(255)   | Expense title   |
| category    | VARCHAR(255)   | Expense category |
| amount      | DECIMAL(38,2)  | Expense amount (AUD) |
| date        | DATE           | Expense date    |
| description | VARCHAR(255)   | Description     |

## API Endpoints

**Base URL:** `http://localhost:8080/api/expenses`

| Method | URL                          | Description              |
|--------|------------------------------|--------------------------|
| GET    | `/api/expenses`              | Get all expenses         |
| POST   | `/api/expenses`              | Add a new expense        |
| PUT    | `/api/expenses/{id}`         | Update an expense        |
| DELETE | `/api/expenses/{id}`         | Delete an expense        |
| GET    | `/api/expenses/category/{c}` | Get expenses by category |
| GET    | `/api/expenses/summary/category` | Summary by category  |
| GET    | `/api/expenses/trend/monthly`    | Monthly trend        |

## Setup & Installation

### Prerequisites

- Java 11+ (JDK)
- MySQL 5.7+
- Maven (optional, Maven wrapper included)

### Step 1: Set Up the Database

```sql
CREATE DATABASE expense_tracker;
USE expense_tracker;
SOURCE finance_tracker.sql;
```

### Step 2: Configure Database Connection

Edit `src/main/resources/application.properties`:

```
spring.datasource.url=jdbc:mysql://localhost:3306/expense_tracker?useSSL=false&serverTimezone=UTC&allowPublicKeyRetrieval=true
spring.datasource.username=root
spring.datasource.password=your_password
```

### Step 3: Build and Run

```bash
./mvnw clean package -DskipTests
java -jar target/expenseTracker-0.0.1-SNAPSHOT.jar
```

Or run the pre-built jar directly:

```bash
java -jar expenseTracker-0.0.1-SNAPSHOT.jar
```

### Step 4: Open in Browser

Visit `http://localhost:8080` to use the application.

## Usage

### Adding an Expense

1. Fill in the expense details in the left panel (title, category, amount, date, description)
2. Click "Submit" to add the record

### Managing Expenses

- **View:** All expenses are displayed in the right panel list
- **Edit:** Click the pencil icon to edit a record
- **Delete:** Click the trash icon to delete a record

### Viewing Statistics

- **Summary:** Top section shows total expenditure and category count
- **Trend Chart:** Line chart displays monthly expenditure trends
