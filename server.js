
// Import Express
const express = require("express");

// Create Express application
const app = express();

// Set port number
const PORT = 3000;

// Middleware to read JSON data
app.use(express.json());


// Temporary book collection
let books = [
    {
        id: 1,
        title: "The Alchemist",
        author: "Paulo Coelho"
    },
    {
        id: 2,
        title: "Atomic Habits",
        author: "James Clear"
    },
    {
        id: 3,
        title: "Wings of Fire",
        author: "A.P.J. Abdul Kalam"
    }
];


// Home route
app.get("/", (req, res) => {
    res.send("Welcome to Book Management API!");
});


// 1. GET - View all books
app.get("/books", (req, res) => {

    res.status(200).json({
        message: "Books retrieved successfully",
        books: books
    });

});


// 2. POST - Add a new book
app.post("/books", (req, res) => {

    const { title, author } = req.body;

    // Validate input
    if (
        typeof title !== "string" ||
        typeof author !== "string" ||
        !title.trim() ||
        !author.trim()
    ) {
        return res.status(400).json({
            message: "Please provide a valid title and author"
        });
    }

    // Create new book
    const newBook = {
        id: books.length > 0
            ? Math.max(...books.map(book => book.id)) + 1
            : 1,
        title: title.trim(),
        author: author.trim()
    };

    // Add book to array
    books.push(newBook);

    res.status(201).json({
        message: "Book added successfully",
        book: newBook
    });

});


// 3. PUT - Update an existing book
app.put("/books/:id", (req, res) => {

    const bookId = Number(req.params.id);

    const { title, author } = req.body;

    // Find book
    const book = books.find(b => b.id === bookId);

    // Check whether book exists
    if (!book) {
        return res.status(404).json({
            message: "Book not found"
        });
    }

    // Validate updated details
    if (
        typeof title !== "string" ||
        typeof author !== "string" ||
        !title.trim() ||
        !author.trim()
    ) {
        return res.status(400).json({
            message: "Please provide a valid title and author"
        });
    }

    // Update book details
    book.title = title.trim();
    book.author = author.trim();

    res.status(200).json({
        message: "Book updated successfully",
        book: book
    });

});


// 4. DELETE - Remove a book
app.delete("/books/:id", (req, res) => {

    const bookId = Number(req.params.id);

    // Find book index
    const bookIndex = books.findIndex(
        book => book.id === bookId
    );

    // Check whether book exists
    if (bookIndex === -1) {
        return res.status(404).json({
            message: "Book not found"
        });
    }

    // Remove book
    const deletedBook = books.splice(bookIndex, 1);

    res.status(200).json({
        message: "Book deleted successfully",
        book: deletedBook[0]
    });

});


// Handle unknown routes
app.use((req, res) => {
    res.status(404).json({
        message: "Route not found"
    });
});


// Start server
app.listen(PORT, () => {

    console.log(
        `Book Management API running at http://localhost:${PORT}`
    );

});
