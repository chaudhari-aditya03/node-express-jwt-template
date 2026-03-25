# Backend Node Template

A production-ready Node.js + Express backend template featuring:

- Modular structure (controllers, routes, models, middleware, config, utils)
- JWT authentication middleware
- Role-based access (ADMIN/USER)
- Standardized API responses
- Environment config with .env support
- Winston logger
- Swagger API documentation
- Basic CRUD for items
- MongoDB models

## Quick Start

1. Clone this repo and install dependencies:
   ```bash
   npm install
   ```
2. Set up your `.env` file (see `.env` for example values).
3. Start the server:
   ```bash
   npm run dev
   ```
4. Access Swagger docs at [http://localhost:5000/api-docs](http://localhost:5000/api-docs)

## API Endpoints

- **Auth**
  - `POST /api/auth/register` — Register user
  - `POST /api/auth/login` — Login user
- **Items**
  - `GET /api/items` — List items (auth required)
  - `POST /api/items` — Create item (auth required)
  - `PUT /api/items/:id` — Update item (auth required)
  - `DELETE /api/items/:id` — Delete item (ADMIN only)

## Competition Strategy

- Clone template
- Change project name
- Setup DB
- Modify entities only
- Add custom logic

**Save 3–4 hours on every backend project!**
