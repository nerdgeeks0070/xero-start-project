# TypeScript Express API

This is a RESTful API built with TypeScript and Express.

## Prerequisites

- Node.js (v14 or higher)
- npm

## Installation

1. Install dependencies:
```bash
npm install
```

2. Create a .env file in the root directory and add your environment variables:
```bash
PORT=3000
NODE_ENV=development
```

## Development

To start the development server:
```bash
npm run dev
```

## Building for Production

To build the project:
```bash
npm run build
```

To start the production server:
```bash
npm start
```

## Project Structure

```
src/
├── controllers/    # Route controllers
├── routes/         # Application routes
├── middleware/     # Custom middleware
├── services/       # Business logic
└── app.ts         # Application entry point
```