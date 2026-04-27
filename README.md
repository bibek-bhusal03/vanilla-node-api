# Product API

A minimal Node.js HTTP server for managing products.

## Usage

```bash
npm start
```

Server listens on `http://localhost:3000`.

## Endpoints

### POST /product

Create or update a product.

**Request body:**
```json
{
  "name": "string",
  "price": number
}
```

To update an existing product, include `"id": number` in the request body.

**Response:** Returns `201 Created` with the created/updated product or `400` for validation errors.