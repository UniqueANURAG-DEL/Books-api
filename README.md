REST API for managing a list of books using Node.js and Express (with in-memory storage, no database).
Node.js Express Server with:

* GET /books

* POST /books

* PUT /books/:id

* DELETE /books/:id

No database (use array in memory)

* A README.md file

Updated Folder Structure
pgsql
Copy
Edit
books-api/
├── package.json
├── index.js
└── README.md
✅ Complete Files for books-api
📄 index.js
js
Copy
Edit
const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());


let books = [
  { id: 1, title: 'Atomic Habits', author: 'James Clear' },
  { id: 2, title: 'The Alchemist', author: 'Paulo Coelho' }
];


app.get('/books', (req, res) => {
  res.json(books);
});


app.post('/books', (req, res) => {
  const { title, author } = req.body;
  const newBook = {
    id: books.length + 1,
    title,
    author
  };
  books.push(newBook);
  res.status(201).json(newBook);
});


app.put('/books/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const book = books.find(b => b.id === id);
  if (book) {
    book.title = req.body.title || book.title;
    book.author = req.body.author || book.author;
    res.json(book);
  } else {
    res.status(404).json({ message: 'Book not found' });
  }
});


app.delete('/books/:id', (req, res) => {
  const id = parseInt(req.params.id);
  books = books.filter(b => b.id !== id);
  res.json({ message: 'Book deleted successfully' });
});

app.listen(port, () => {
  console.log(`Books API running at http://localhost:${port}`);
});
📄 README.md
md
Copy
Edit
# Books API

A simple REST API to manage a list of books using Node.js and Express (in-memory, no database).

## 🔧 Technologies

- Node.js
- Express.js

## 🚀 Getting Started

### 1. Clone the repo

```bash
git clone https://github.com/your-username/books-api.git
cd books-api
2. Install dependencies
bash
Copy
Edit
npm install

API will be running at: http://localhost:3000

📚 API Endpoints
GET /books
Get all books

POST /books
Add a new book
Request Body:

json
Copy
Edit
{
  "title": "Book Title",
  "author": "Author Name"
}
PUT /books/:id
Update book by ID
Request Body:

json
Copy
Edit
{
  "title": "Updated Title",
  "author": "Updated Author"
}
DELETE /books/:id
Delete a book by ID

✅ Example JSON
json
Copy
Edit
[
  {
    "id": 1,
    "title": "Atomic Habits",
    "author": "James Clear"
  },
  {
    "id": 2,
    "title": "The Alchemist",
    "author": "Paulo Coelho"
  }
]
🧪 Test With Postman
GET: http://localhost:3000/books

POST: http://localhost:3000/books

PUT: http://localhost:3000/books/1

DELETE: http://localhost:3000/books/2





