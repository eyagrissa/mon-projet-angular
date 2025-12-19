# GlamByMe 💄

A beautiful Angular application for managing beauty products (GlamByMe).

## Prerequisites

- Node.js (v18 or higher)
- npm (v9 or higher)
- Angular CLI 17.3.17

## Installation

1. Install dependencies:
```bash
npm install
```

## Running the Application

### Step 1: Start the JSON Server (Backend API)

In one terminal window, start the JSON server:
```bash
npm run server
```

This will start the JSON server on `http://localhost:3000` using the `db.json` file.

### Step 2: Start the Angular Development Server

In another terminal window, start the Angular application:
```bash
npm start
```

Or:
```bash
ng serve
```

Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

## Features

- ✅ View all products in a beautiful grid layout
- ✅ Add new products
- ✅ Edit existing products
- ✅ Delete products
- ✅ Search products by name, category, or brand
- ✅ Responsive design with Bootstrap 5

## Project Structure

- `src/app/ajout-produit/` - Component for adding new products
- `src/app/gestion-produits/` - Component for managing products (CRUD operations)
- `src/app/shared/` - Shared services and models
  - `api.service.ts` - HTTP service for API calls
  - `produit.model.ts` - Product model definition
- `db.json` - JSON database file for json-server

## Build

Run `ng build` to build the project. The build artifacts will be stored in the `dist/` directory.

## Running unit tests

Run `ng test` to execute the unit tests via [Karma](https://karma-runner.github.io).

## Further help

To get more help on the Angular CLI use `ng help` or go check out the [Angular CLI Overview and Command Reference](https://angular.io/cli) page.
