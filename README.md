# Challenge Application – Spring Boot CRUD API

## Overview
This is my first **Spring Boot** application built to understand and implement **CRUD operations**, while learning the **Controller–Service layered architecture**.  
It is a simple **REST API** for managing **monthly challenges** without using **JPA**, focusing on Spring Boot fundamentals with **in-memory data storage**.

---

## Project Structure
src/main/java/io/reflectoring/Challenge/App/

├── Challenge.java # Entity / Model class

├── ChallengeService.java # Service layer with business logic

├── ChallengeController.java # REST Controller handling HTTP requests

└── ChallengeAppApplication.java # Main Spring Boot application class


---

## Technology Stack
- Java  
- Spring Boot  
- Spring Web (REST API)  
- Maven (dependency management)

---

## Features
- Complete **CRUD operations** for Challenge entities  
- **In-memory data storage** using `ArrayList`  
- RESTful API endpoints  
- Proper HTTP status code handling  
- Layered architecture (Controller → Service)

---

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
## Key Learning Points

### 1. Controller Layer (`ChallengeController.java`)
- Uses `@RestController` annotation  
- Handles HTTP requests and responses  
- Implements all CRUD endpoints  
- Uses `ResponseEntity` for proper HTTP responses  
- Manages ID generation for new challenges  

### 2. Service Layer (`ChallengeService.java`)
- Contains business logic  
- Uses in-memory `ArrayList` for data storage  
- Implements data manipulation operations  
- Returns boolean status for CRUD operations  

### 3. Model Layer (`Challenge.java`)
- Simple POJO with getters and setters  
- Fields: `id`, `month`, `description`  
- All-arguments constructor for object creation  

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
- **No Database / JPA:** Focused on Spring Boot fundamentals  
- **Manual ID Management:** IDs generated sequentially in controller  
- **Simple Validation:** Basic null and empty checks  
- **Month as Identifier:** Month used for retrieval in GET endpoint  

---

## Future Enhancements
- Add database integration using JPA  
- Implement proper validation  
- Add unit and integration tests  
- Add logging  
- Implement DTOs for request/response separation  
- Add pagination for GET-all endpoint  
- Implement global exception handling  

---

## Limitations
- Data is lost on application restart  
- No persistent database  
- Limited error handling  
- No advanced input validation  
- No authentication or authorization  

---

## Learning Outcomes
This project helped me understand:
- Spring Boot application structure  
- REST controller implementation  
- Service layer design  
- HTTP methods and status codes  
- Dependency injection in Spring  
- CRUD operations without ORM  
- REST API design principles  


