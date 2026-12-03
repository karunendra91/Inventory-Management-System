# Inventory Management System

A simple web application for managing inventory. It combines a Java backend with a browser-based interface, and uses MySQL to store application data. The project includes login and registration pages along with the inventory interface.

## Technology stack

- **Java 21** — application language
- **Spring Boot** — web application framework
- **Spring Data JPA / Hibernate** — database access and object-relational mapping
- **MySQL** — database
- **HTML, CSS, and JavaScript** — user interface
- **Maven** — build and dependency management

## What you need

Install Java 21 and MySQL. You can use the Maven wrapper included in the project, so you do not need to install Maven separately.

## Run the application

1. Start MySQL and create the database:

   ```sql
   CREATE DATABASE inventory_management;
   ```

2. Open `InventoryManagementSystem/src/main/resources/application.properties` and set the MySQL username and password to match your local MySQL setup. The current file uses `root` for both values; change these if they are not correct for your machine.

3. Open a terminal in the project folder and run:

   **macOS / Linux**
   ```bash
   cd InventoryManagementSystem
   ./mvnw spring-boot:run
   ```

   **Windows**
   ```bat
   cd InventoryManagementSystem
   mvnw.cmd spring-boot:run
   ```

4. When the application has started, open [http://localhost:9292](http://localhost:9292) in your browser.

## Project layout

The application source and Maven build file are currently inside `InventoryManagementSystem/`. The web pages and their CSS/JavaScript are in `InventoryManagementSystem/src/main/resources/static/`.

```text
Inventory-Management-System/
├── README.md
└── InventoryManagementSystem/
    ├── pom.xml
    ├── mvnw
    └── src/
        └── main/
            ├── java/       # Spring Boot application code
            └── resources/  # MySQL settings and web pages
```

> **Note:** `InventoryManagementSystem/` is not an extra duplicate folder: it contains the actual application, including `pom.xml` and `src/`. Removing it without moving those files would remove the application. This README is at the repository root so the project instructions are easy to find.
