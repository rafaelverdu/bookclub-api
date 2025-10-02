# Environment Setup

To use environment variables in your NestJS application, you need to create a `.env` file in the root directory.

## Create .env file

Create a `.env` file in the root directory with the following content:

```env
# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=password
DB_NAME=bookclub

# Environment
NODE_ENV=development
```

## What was fixed

1. **Installed @nestjs/config**: Added the official NestJS configuration module
2. **Updated app.module.ts**: Added ConfigModule.forRoot() to load environment variables
3. **Updated database.module.ts**: Changed from direct process.env access to ConfigService for better type safety and configuration management

## How it works now

- The `ConfigModule` is set as global, so it's available throughout your application
- Environment variables are loaded from the `.env` file
- The database configuration now uses `ConfigService` which provides better type safety and default values
- All environment variables have sensible defaults if not provided

## Usage

You can now access environment variables in any service by injecting `ConfigService`:

```typescript
constructor(private configService: ConfigService) {}

// Get a value with default
const dbHost = this.configService.get('DB_HOST', 'localhost');

// Get a value without default
const nodeEnv = this.configService.get('NODE_ENV');
```
