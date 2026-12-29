# Food Delivery API

Spring Boot backend for the Angular app in `../food-delivery-app`.

## Requirements

- JDK 21 or newer
- A MySQL server on `localhost:3306` (8.4 recommended)

The app creates the `fooddelivery` database, and tests create `fooddelivery_test`, if they don't
exist. The MySQL account needs permission to create them. Hibernate creates the tables from the
entity classes.

## Local settings (`.env`)

Copy the example file, then enter your MySQL username and password:

```bash
cp .env.example .env
```

```properties
DB_USERNAME=root
DB_PASSWORD=your-password
```

The account you created when installing MySQL works. `.env` is gitignored, so never put real
passwords in `.env.example`.

- Spring Boot reads it as a properties file: no `export` or quotes, and double any backslashes.
- It's loaded from the folder the app runs in, which should be `food-delivery-api/`.

## Run

```bash
./mvnw spring-boot:run   # http://localhost:8080
./mvnw test
```

In PowerShell, use `.\mvnw.cmd`.

Security is temporarily open: every endpoint is public (see `config/SecurityConfig.java`). JWT is not set up yet.
