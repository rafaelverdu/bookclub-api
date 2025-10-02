# PostgreSQL Database Setup with Sequelize

This project uses PostgreSQL with Sequelize ORM for database operations.

## Prerequisites

1. PostgreSQL installed and running on your system
2. Node.js and npm installed

## Installation

1. Install dependencies:
```bash
npm install
```

2. Create a PostgreSQL database:
```sql
CREATE DATABASE bookclub;
```

3. Create a `.env` file in the root directory with the following variables:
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

1. Start the development server:
```bash
npm run start:dev
```

2. The application will automatically create tables based on your models in development mode.

## API Endpoints

The application includes a Users module with the following endpoints:

- `GET /users` - Get all users
- `GET /users/:id` - Get user by ID
- `POST /users` - Create a new user
- `PUT /users/:id` - Update user by ID
- `DELETE /users/:id` - Delete user by ID

## Example Usage

Create a new user:
```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name": "John Doe", "email": "john@example.com"}'
```

Get all users:
```bash
curl http://localhost:3000/users
```

## Models

The project includes a User model with the following fields:
- `id` - Primary key (auto-increment)
- `name` - User's name (required)
- `email` - User's email (required, unique)
- `created_at` - Creation timestamp
- `updated_at` - Last update timestamp

