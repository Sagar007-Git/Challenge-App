# Challenge Application – Spring Boot CRUD API with JPA & H2 Database

## Overview
This Spring Boot application demonstrates **CRUD operations** with a **complete three-tier architecture** (Controller–Service–Repository). The project has evolved from using in-memory `ArrayList` to **Spring Data JPA** with **H2 embedded database**, implementing proper data persistence.

---

## Project Structure
src/main/java/io/reflectoring/Challenge/App/

├── Challenge.java # JPA Entity with Hibernate annotations

├── ChallengeService.java # Service layer with business logic

├── ChallengeController.java # REST Controller handling HTTP requests

├── ChallengeRepository.java # JPA Repository interface for database operations

└── ChallengeAppApplication.java # Main Spring Boot application class



---

## Technology Stack
- **Java 17+**
- **Spring Boot 3.x**
- **Spring Web** (REST API)
- **Spring Data JPA** (Database abstraction)
- **H2 Database** (Embedded in-memory database)
- **Maven** (Dependency management)

---

## Key Architecture Changes (From ArrayList to JPA)

### **Before (Version 1.0)**
- Data stored in `ArrayList<Challenge>` (volatile, lost on restart)
- Manual CRUD operations in Service layer
- No database persistence

### **After (Current Version 2.0)**
- **JPA Entity** with `@Entity`, `@Id`,  annotations
- **Spring Data JPA Repository** interface extending `JpaRepository`
- **H2 Database** for persistent storage
- **Automatic CRUD operations** via JPA methods
- **Database console** accessible at `/h2-console`

---

## Database Configuration
```properties
# application.properties
spring.datasource.url=jdbc:h2:mem:test

# H2 Console
spring.h2.console.enabled=true


## Features
✅ Complete CRUD operations with JPA
✅ Persistent data storage with H2 database
✅ Auto-generated IDs using @GeneratedValue
✅ H2 Console for database visualization (http://localhost:8080/h2-console)
✅ Repository pattern with Spring Data JPA
✅ Proper HTTP status code handling
✅ Three-tier architecture (Controller → Service → Repository)

```
## API Endpoints

| Method | Endpoint                | Description                  | Status Codes              |
|------|-------------------------|------------------------------|---------------------------|
| GET  | `/challenges`           | Get all challenges           | 200 OK, 204 NO CONTENT    |
| GET  | `/challenges/{month}`   | Get challenge by month       | 200 OK, 404 NOT FOUND     |
| POST | `/challenges`           | Create a new challenge       | 200 OK, 400 BAD REQUEST   |
| PUT  | `/challenges/{id}`      | Update challenge by ID       | 200 OK, 400 BAD REQUEST   |
| DELETE | `/challenges/{id}`    | Delete challenge by ID       | 200 OK, 404 NOT FOUND     |

---

## Challenge Entity Structure
```json
{
  "id": 1,
  "month": "January",
  "description": "Monthly challenge description"
}
```
```java
@Entity
public class Challenge {
    @Id
    private Long id;
    
    @Column(name="ChallengeMonth")
    private String month;
    private String description;
    
    // Constructors, Getters, Setters
}

@Repository
public interface ChallengeRepository extends JpaRepository<Challenge, Long> {
    // Custom query methods can be added here
    Optional<Challenge> findByMonth(String month);
}
```


## Key Learning Points
### 0.1 JPA Entity (`Challenge.java`)
- `@Entity` annotation for JPA mapping
- `@Id` - Unique id
- Hibernate manages database table creation

### 0.2 Repository Layer (`ChallengeRepository.java`)
- Extends JpaRepository<Challenge, Long>
- Inherits CRUD methods: `save(), findAll(), findById(), deleteById()`
- Enables custom query methods with Spring Data JPA

### 1. Controller Layer (`ChallengeController.java`)
- Uses `@RestController` annotation  
- Handles HTTP requests and responses  
- Implements all CRUD endpoints  
- Uses `ResponseEntity` for proper HTTP responses  
- Manages ID generation for new challenges  

### 2. Service Layer (`ChallengeService.java`)
- Uses ChallengeRepository for database operations

- Business logic separated from data access

- Transaction management support  

### 2.3  Database Access
- H2 Console: http://localhost:8080/h2-console
- JDBC URL: jdbc:h2:mem:test
- Username: sa
- Password: (empty)

### 4. Application Entry Point (`ChallengeAppApplication.java`)
- Standard Spring Boot main class  
- Uses `@SpringBootApplication` annotation  
- Starts embedded Tomcat server

## Setup and Running

### Prerequisites
- Java JDK 8 or higher  
- Maven  

### Running the Application
```bash
# Clone the repository
git clone https://github.com/Sagar007-Git/Challenge-App-without-JPA-

# Navigate to project directory
cd challenge-app

# Run the application
mvn spring-boot:run
```
Default Port: 8080

## Sample API Usage

```bash
# Create a Challenge
curl -X POST http://localhost:8080/challenges \
  -H "Content-Type: application/json" \
  -d '{"month": "January", "description": "Learn Spring Boot"}'

# Get All Challenges
curl http://localhost:8080/challenges

# Get Challenge by Month
curl http://localhost:8080/challenges/January

# Update a Challenge
curl -X PUT http://localhost:8080/challenges/1 \
  -H "Content-Type: application/json" \
  -d '{"month": "January", "description": "Master Spring Boot CRUD"}'

# Delete a Challenge
curl -X DELETE http://localhost:8080/challenges/1
```
## Design Decisions
- **Spring Data JPA:** For simplified database operations
- **H2 Database:** Lightweight, embedded database for development
- **Repository Pattern:** Separates data access from business logic
- **Auto-generated IDs:** Using database sequence for primary keys
---

## Learning Outcomes
This project helped me understand:
- Spring Data JPA and repository pattern
- Database persistence with H2  
- Entity mapping with Hibernate
- Three-tier architecture implementation  
- Database migration from in-memory to persistent storage
- H2 console for database visualization
- JPA's CRUD repository methods


