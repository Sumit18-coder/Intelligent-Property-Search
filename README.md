# Property Address Search API

A RESTful backend application built using **NestJS**, **TypeScript**, **PostgreSQL**, and **TypeORM** that provides efficient property address search using both exact and fuzzy matching techniques.

## Features

- Import address data from a CSV file
- Exact address search
- Fuzzy address search using PostgreSQL `pg_trgm`
- Address normalization for consistent searching
- Ranked search suggestions
- RESTful API with request validation

## Tech Stack

- NestJS
- TypeScript
- PostgreSQL
- TypeORM
- pg_trgm
- csv-parser
- class-validator

## Project Structure

```
src
├── addresses
│   ├── dto
│   ├── entities
│   ├── utils
│   ├── addresses.controller.ts
│   ├── addresses.module.ts
│   └── addresses.service.ts
├── database
├── seeding
├── app.module.ts
└── main.ts

data/
└── address-table2.csv
```

## Installation

```bash
git clone <repository-url>
cd property-address-search
npm install
```

## Environment Variables

Create a `.env` file:

```env
DB_HOST=localhost
DB_PORT=5433
DB_USERNAME=postgres
DB_PASSWORD=your_password
DB_DATABASE=property_addresses
```

## Running the Application

Start the development server:

```bash
npm run start:dev
```

## Database Seeding

Place the CSV file inside the `data` folder and run:

```bash
npm run seed
```

## API Endpoint

### Search Address

**POST** `/addresses/search`

**Request**

```json
{
  "query": "410 Maple Drive, Colonie, NY 12000"
}
```

**Response**

```json
{
  "exactMatches": [],
  "didYouMean": []
}
```

## Sample Test Cases

| Query | Expected Result |
|--------|-----------------|
| `410 Maple Drive, Colonie, NY 12000` | Exact match |
| `410 Maple` | Suggested matches |
| `Maple Drive Colonie` | Suggested matches |
| `999 Unknown Street` | No results |
| Empty request body | Validation error |

## Future Enhancements

- Swagger/OpenAPI documentation
- Address autocomplete
- Pagination
- Improved typo correction
- Redis caching

## Author

**Sumit Avhale**
