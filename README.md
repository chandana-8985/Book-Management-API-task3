
# Book Management REST API

## Project Description

This project is a simple REST API developed
using Node.js and Express.js to manage a
collection of books.

## Technologies Used

- Node.js
- Express.js
- JavaScript
- Postman

## Features

1. GET - Retrieve all books.
2. POST - Add a new book.
3. PUT - Update an existing book.
4. DELETE - Remove a book.

## Book Details

Each book contains:
- ID
- Title
- Author

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /books | View all books |
| POST | /books | Add a book |
| PUT | /books/:id | Update a book |
| DELETE | /books/:id | Delete a book |

## How to Run

1. Clone or download this repository.
2. Open the project folder in VS Code.
3. Run npm install.
4. Run node server.js.
5. Open Postman.
6. Test the API using localhost:3000.

## Storage

Books are stored in a temporary
JavaScript array. No database is used.

## Internship

Created as part of Web Development
Internship - Task 3.
