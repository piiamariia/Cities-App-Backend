# Cities App Backend

A backend service for managing cities, interesting locations and categories, built with **NestJS**, **TypeScript**, **GraphQL** and **MongoDB** (using **Mongoose**).

## Features

- Full **CRUD** (Create, Read, Update, Delete) operations for **Cities**, **Locations** and **Categories**
- Single GraphQL endpoint (`/graphql`) with auto-generated `schema.gql`
- Persistent MongoDB database (`cities-app-db`) running in Docker
- Strict TypeScript typing and input validation with `class-validator`

## Tech Stack

- **Framework:** NestJS + TypeScript
- **API:** GraphQL (Apollo Server)
- **Database:** MongoDB + Mongoose ODM
- **Containerization:** Docker & Docker Compose
- **Testing:** Postman

## Getting Started

### Prerequisites

- Node.js
- Docker & Docker Compose

### 1. Start MongoDB with Docker

```bash
docker compose up -d
```

### 2. Configure Environment Variables

Create a `.env` file in the project root:

```env
MONGO_URI=mongodb://localhost:27017/cities-app-db
PORT=3000
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Run the Application

```bash
# Development mode (auto-generates schema.gql)
npm run start:dev

# Standard start
npm run start
```

The GraphQL endpoint will be available at `http://localhost:3000/graphql`.

## GraphQL API Overview

### Queries

- **Cities:** `getAllCities`, `getCityById(id)`, `getCitiesByCountry(country_code)`
- **Locations:** `getAllLocations`, `getLocationById(id)`, `getLocationsByCity(cityId)`
- **Categories:** `getAllCategories`, `getCategoryById(id)`

### Mutations

- **Cities:** `createCity(input)`, `updateCity(id, input)`, `deleteCity(id)`
- **Locations:** `createLocation(input)`, `updateLocation(id, input)`, `deleteLocation(id)`
- **Categories:** `createCategory(input)`, `updateCategory(id, input)`, `deleteCategory(id)`
