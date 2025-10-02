# Books API Documentation

This document describes the Books API endpoints and database setup for the bookclub-api project.

## Database Schema

The `bc_books` table follows this structure:

```sql
CREATE TABLE bc_books (
    id SERIAL PRIMARY KEY,
    isbn VARCHAR(20),       -- ISBN is better stored as text
    title VARCHAR(255),
    author VARCHAR(255),
    description TEXT,
    publisher VARCHAR(255),
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);
```

## API Endpoints

### Books Resource

Base URL: `http://localhost:3000/books`

#### 1. Get All Books
- **GET** `/books`
- **Description**: Retrieve all books
- **Response**: Array of book objects

```bash
curl http://localhost:3000/books
```

#### 2. Get Book by ID
- **GET** `/books/:id`
- **Description**: Retrieve a specific book by ID
- **Parameters**: `id` (integer) - Book ID
- **Response**: Book object or null

```bash
curl http://localhost:3000/books/1
```

#### 3. Search Books
- **GET** `/books/search`
- **Description**: Search books by author or ISBN
- **Query Parameters**:
  - `author` (string, optional) - Filter by author name
  - `isbn` (string, optional) - Filter by ISBN
- **Response**: Array of matching book objects

```bash
# Search by author
curl "http://localhost:3000/books/search?author=J.K. Rowling"

# Search by ISBN
curl "http://localhost:3000/books/search?isbn=978-0-123456-78-9"
```

#### 4. Create Book
- **POST** `/books`
- **Description**: Create a new book
- **Body**: JSON object with book data (excluding id)
- **Response**: Created book object

```bash
curl -X POST http://localhost:3000/books \
  -H "Content-Type: application/json" \
  -d '{
    "isbn": "978-0-123456-78-9",
    "title": "The Great Book",
    "author": "John Doe",
    "description": "A wonderful book about programming",
    "publisher": "Tech Publishers"
  }'
```

#### 5. Update Book
- **PUT** `/books/:id`
- **Description**: Update an existing book
- **Parameters**: `id` (integer) - Book ID
- **Body**: JSON object with fields to update
- **Response**: Update result with affected rows count

```bash
curl -X PUT http://localhost:3000/books/1 \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Updated Book Title",
    "author": "Jane Smith"
  }'
```

#### 6. Delete Book
- **DELETE** `/books/:id`
- **Description**: Delete a book by ID
- **Parameters**: `id` (integer) - Book ID
- **Response**: Deletion result with affected rows count

```bash
curl -X DELETE http://localhost:3000/books/1
```

## Database Migration

### Running Migrations

1. **Run all pending migrations**:
   ```bash
   npm run migrate
   ```

2. **Check migration status**:
   ```bash
   npm run migrate:status
   ```

3. **Undo last migration**:
   ```bash
   npm run migrate:undo
   ```

4. **Undo all migrations**:
   ```bash
   npm run migrate:undo:all
   ```

### Migration Files

- Migration files are located in `src/database/migrations/`
- The `bc_books` table migration: `20251001023657-create-bc-books-table.js`

## Environment Setup

Create a `.env` file in the project root:

```env
# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=your_password
DB_NAME=bookclub

# Application Configuration
PORT=3000
NODE_ENV=development
```

## Running the Application

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Set up PostgreSQL database**:
   ```sql
   CREATE DATABASE bookclub;
   ```

3. **Run migrations**:
   ```bash
   npm run migrate
   ```

4. **Start the development server**:
   ```bash
   npm run start:dev
   ```

## Example Usage

### Creating a Book
```bash
curl -X POST http://localhost:3000/books \
  -H "Content-Type: application/json" \
  -d '{
    "isbn": "978-0-123456-78-9",
    "title": "Clean Code",
    "author": "Robert C. Martin",
    "description": "A Handbook of Agile Software Craftsmanship",
    "publisher": "Prentice Hall"
  }'
```

### Getting All Books
```bash
curl http://localhost:3000/books
```

### Searching Books by Author
```bash
curl "http://localhost:3000/books/search?author=Robert C. Martin"
```

## Model Structure

The Book model includes the following fields:
- `id` - Primary key (auto-increment)
- `isbn` - ISBN number (VARCHAR(20))
- `title` - Book title (VARCHAR(255))
- `author` - Author name (VARCHAR(255))
- `description` - Book description (TEXT)
- `publisher` - Publisher name (VARCHAR(255))
- `created_at` - Creation timestamp
- `updated_at` - Last update timestamp

All fields except `id` are optional and can be null.
