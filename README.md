# Fastify Boilerplate

A robust Node.js API boilerplate built with Fastify, following Clean Architecture principles and TypeScript.

## 🏗️ Architecture

The project follows a clean architecture with clear separation of responsibilities:

```
src/
├── app/                    # Presentation layer
│   ├── controllers/        # HTTP controllers
│   ├── presenters/         # Response formatters
│   └── schemas/           # Validation schemas (Zod)
├── business/               # Business layer
│   └── services/          # Application services
├── enterprise/             # Domain layer
│   └── enums/             # Domain enums
├── infra/                  # Infrastructure layer
│   ├── datasources/       # Data sources (Prisma)
│   └── repositories/      # Data repositories
└── shared/                 # Shared code
    ├── config/            # Configurations
    ├── plugins/           # Fastify plugins
    └── utils/             # Utilities
```

## 🚀 Technologies

- **Runtime**: Node.js
- **Framework**: Fastify 5.x
- **Language**: TypeScript 5.x
- **Database**: PostgreSQL + Prisma ORM
- **Authentication**: JWT
- **Validation**: Zod
- **Security**: Helmet, CORS
- **Logging**: Pino
- **Container**: Docker + Docker Compose

## 📋 Prerequisites

- Node.js 18+
- Docker and Docker Compose
- PostgreSQL

## 🛠️ Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd fastify_boilerplate
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure environment variables**
```bash
cp .env.example .env
# Edit the .env file with your configurations
```

4. **Start the database**
```bash
docker-compose up -d
```

5. **Run migrations**
```bash
npm run migrate
```

6. **Start development server**
```bash
npm run dev
```

## 🔧 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Starts the server in development mode |
| `npm run build` | Compiles the TypeScript project |
| `npm run migrate` | Runs database migrations |
| `npm run db:reset` | Resets the database and runs seed |
| `npm run db:seed` | Runs seed scripts |
| `npm run lint` | Runs linting and formatting |
| `npm run checktypes` | Checks TypeScript types |

## 🌍 Environment Variables

```env
NODE_ENV=development
HOST=0.0.0.0
PORT=3000
DATABASE_URL=postgresql://user:password@localhost:5432/database
JWT_SECRET=your-secret-key-min-32-chars
FRONTEND_URL=http://localhost:5173
```

## 📊 Database

### Main Models

- **User**: System users with roles and status
- **UserRole**: Enum for permissions (OWNER, ADMIN, MEMBER)
- **UserStatus**: Enum for status (PENDING, VALIDATED)

### Migrations

Migrations are managed by Prisma and can be executed with:

```bash
npm run migrate
```

## 🔐 Authentication

The system uses JWT for authentication with:

- 7-day expiration
- Configurable authentication middleware
- Token validation on protected routes

## 🛡️ Security

- **Helmet**: HTTP security headers
- **CORS**: Restrictive origin configuration in production
- **JWT**: Token-based authentication
- **Validation**: Zod schemas for input data

## 📝 Route Structure

### Authentication
- `POST /auth/login` - User login

### System
- `GET /health` - API health check

## 🔍 Logs

The system uses Pino for logging with:

- Configurable level per environment
- Pretty formatting in development
- Structured logs in production

## 🐳 Docker

### Services
- **PostgreSQL**: Main database
- **Volumes**: Data persistence

### Commands
```bash
docker-compose up -d    # Start services
docker-compose down     # Stop services
docker-compose logs     # View logs
```

## 📁 File Structure

```
├── src/
│   ├── app/                    # Presentation layer
│   │   ├── controllers/        # HTTP controllers
│   │   │   └── auth/          # Authentication controllers
│   │   ├── presenters/        # Response formatters
│   │   └── schemas/           # Validation schemas
│   │       ├── auth/          # Authentication schemas
│   │       └── base/          # Base schemas
│   ├── business/               # Business layer
│   │   └── services/          # Application services
│   │       ├── factories/     # Service factories
│   │       └── implementation/ # Implementations
│   ├── enterprise/             # Domain layer
│   │   └── enums/             # Domain enums
│   ├── infra/                  # Infrastructure layer
│   │   ├── datasources/       # Data sources
│   │   │   └── prisma/        # Prisma configuration
│   │   └── repositories/      # Repositories
│   │       ├── factories/     # Repository factories
│   │       └── implementation/ # Implementations
│   ├── shared/                 # Shared code
│   │   ├── config/            # Configurations
│   │   ├── constants/         # Constants
│   │   ├── exceptions/        # Custom exceptions
│   │   ├── infra/             # Shared infrastructure
│   │   ├── plugins/           # Fastify plugins
│   │   ├── types/             # TypeScript types
│   │   └── utils/             # Utilities
│   ├── index.ts               # Entry point
│   └── server.ts              # Server configuration
├── seed/                      # Seed scripts
├── docker-compose.yaml        # Docker configuration
├── package.json               # Dependencies and scripts
└── tsconfig.json             # TypeScript configuration
```

## 🧪 Development

### Adding New Routes

1. Create the controller in `src/app/controllers/`
2. Define the validation schema in `src/app/schemas/`
3. Register the route in `src/server.ts`

### Adding New Services

1. Create the interface in `src/business/services/`
2. Implement the service in `src/business/services/implementation/`
3. Create the factory in `src/business/services/factories/`

### Adding New Repositories

1. Create the interface in `src/infra/repositories/`
2. Implement the repository in `src/infra/repositories/implementation/`
3. Create the factory in `src/infra/repositories/factories/`

## 📚 Design Patterns

- **Clean Architecture**: Separation of concerns
- **Factory Pattern**: Instance creation
- **Repository Pattern**: Data access abstraction
- **Dependency Injection**: Inversion of control
- **Schema Validation**: Input validation with Zod
- **Error Handling**: Centralized error handling

## 🚀 Deployment

### Production Build
```bash
npm run build
```

### Production Variables
- Set `NODE_ENV=production`
- Define `FRONTEND_URL` for production domain
- Use a strong and unique `JWT_SECRET`

## 🤝 Contributing

1. Follow established code patterns
2. Maintain clean architecture
3. Add tests when appropriate
4. Use semantic commits

## 📄 License

This project is under MIT license.
