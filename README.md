# Task 3: REST API to Manage Books (Node.js + Express)

Simple REST API with CRUD operations on books. No database; data is stored in memory (an array), so it resets when the server restarts.

## Tools Used
- Node.js
- Express.js
- VS Code
- Postman (API testing)

## Project Structure
```
books-api/
├── server.js        # Express server + all routes
├── package.json
├── screenshots/     # Postman screenshots
└── README.md
```

## How to Run
```bash
npm install
npm start
```
Server runs at `http://localhost:3000`.

## Book Object
```json
{ "id": 1, "title": "Atomic Habits", "author": "James Clear" }
```

## API Endpoints

| Method | Endpoint      | Description         | Success Code |
|--------|---------------|---------------------|--------------|
| GET    | /books        | Get all books       | 200 |
| GET    | /books/:id    | Get one book        | 200 |
| POST   | /books        | Add a new book      | 201 |
| PUT    | /books/:id    | Update a book by ID | 200 |
| DELETE | /books/:id    | Delete a book by ID | 200 |

Error codes: `400` (missing title/author or invalid JSON), `404` (book not found).

## Postman Testing

### 1. GET /books
![GET all books](screenshots/1-get-books.png)

### 2. POST /books
Body (raw → JSON): `{ "title": "Clean Code", "author": "Robert C. Martin" }`

![POST book](screenshots/2-post-book.png)

### 3. PUT /books/1
Body (raw → JSON): `{ "title": "Atomic Habits (Updated)", "author": "James Clear" }`

![PUT book](screenshots/3-put-book.png)

### 4. DELETE /books/2
![DELETE book](screenshots/4-delete-book.png)

### 5. GET /books (after changes)
![GET after changes](screenshots/5-get-after.png)

## Sample Responses
- `GET /books` → `200 OK`
  ```json
  [{"id":1,"title":"Atomic Habits","author":"James Clear"},{"id":2,"title":"The Alchemist","author":"Paulo Coelho"}]
  ```
- `POST /books` → `201 Created`
  ```json
  {"id":3,"title":"Clean Code","author":"Robert C. Martin"}
  ```
- `PUT /books/1` → `200 OK`
  ```json
  {"id":1,"title":"Atomic Habits (Updated)","author":"James Clear"}
  ```
- `DELETE /books/2` → `200 OK`
  ```json
  {"message":"Book deleted","book":{"id":2,"title":"The Alchemist","author":"Paulo Coelho"}}
  ```
- `PUT /books/99` → `404 Not Found` → `{"message":"Book not found"}`
- `POST /books` without author → `400 Bad Request` → `{"message":"title and author are required"}`

## What I Learned
- REST API basics and HTTP methods (GET, POST, PUT, DELETE)
- Express routing and `express.json()` middleware for JSON parsing
- Proper status codes (200, 201, 400, 404)
- Testing APIs with Postman
"# books-api" 
