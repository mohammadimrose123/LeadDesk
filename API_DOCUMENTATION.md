# LeadDesk Mini - API Documentation

LeadDesk Mini REST API documentation providing detailed schemas, endpoints, request formats, authentication requirements, and HTTP response status codes.

---

## Base URL
```
http://localhost:8080/api
```

## Authentication

All protected admin endpoints require a JSON Web Token (JWT) supplied via HTTP Authorization header:
```http
Authorization: Bearer <YOUR_JWT_TOKEN>
```

Default Admin Credentials for acquiring a token:
- **Email**: `admin@example.com`
- **Password**: `password123`

---

## Endpoints Summary

### 1. Authentication Endpoints

#### `POST /api/auth/login`
Authenticates admin user and returns JWT token.

- **Access**: Public
- **Request Body**:
```json
{
  "email": "admin@example.com",
  "password": "password123"
}
```
- **Response (200 OK)**:
```json
{
  "success": true,
  "message": "Authentication successful",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiJ9...",
    "tokenType": "Bearer",
    "email": "admin@example.com",
    "role": "ROLE_ADMIN"
  },
  "timestamp": "2026-07-25T11:30:00"
}
```
- **Response (401 Unauthorized)**:
```json
{
  "success": false,
  "message": "Invalid email or password",
  "data": null,
  "timestamp": "2026-07-25T11:30:00"
}
```

---

### 2. Lead Management Endpoints

#### `POST /api/leads`
Submit a new lead inquiry from the public landing page.

- **Access**: Public
- **Validation Rules**:
  - `name`: Required, minimum 3 characters.
  - `email`: Required, valid email format.
  - `budget`: Required ("Under $1000", "$1000-$5000", "$5000-$10000", "Above $10000").
  - `message`: Required, minimum 10 characters.
- **Request Body**:
```json
{
  "name": "Jane Smith",
  "email": "jane@acmecorp.com",
  "budget": "$5000-$10000",
  "message": "We need custom API integration for lead collection on our platform."
}
```
- **Response (201 Created)**:
```json
{
  "success": true,
  "message": "Lead created successfully",
  "data": {
    "id": 6,
    "name": "Jane Smith",
    "email": "jane@acmecorp.com",
    "budget": "$5000-$10000",
    "message": "We need custom API integration for lead collection on our platform.",
    "status": "NEW",
    "createdAt": "2026-07-25T11:35:00",
    "updatedAt": "2026-07-25T11:35:00"
  },
  "timestamp": "2026-07-25T11:35:00"
}
```
- **Response (400 Bad Request)**:
```json
{
  "success": false,
  "message": "Validation failed for one or more fields",
  "data": {
    "name": "Name must be at least 3 characters",
    "email": "Please provide a valid email address"
  },
  "timestamp": "2026-07-25T11:35:00"
}
```

---

#### `GET /api/leads`
Retrieve paginated lead records with optional search query and status filtering.

- **Access**: Protected (`ROLE_ADMIN`)
- **Query Parameters**:
  - `search` (string, optional): Search keyword against name, email, or message.
  - `status` (string, optional): Filter by `NEW`, `CONTACTED`, or `CLOSED`.
  - `page` (int, default `0`): Page index.
  - `size` (int, default `10`): Items per page.
  - `sortBy` (string, default `createdAt`): Property name to sort by.
  - `sortDir` (string, default `desc`): Sort direction (`asc` or `desc`).
- **Response (200 OK)**:
```json
{
  "success": true,
  "message": "Leads retrieved successfully",
  "data": {
    "content": [
      {
        "id": 1,
        "name": "Alice Smith",
        "email": "alice@techcorp.io",
        "budget": "$5000-$10000",
        "message": "We need a custom CRM dashboard and API integration.",
        "status": "NEW",
        "createdAt": "2026-07-25T10:00:00",
        "updatedAt": "2026-07-25T10:00:00"
      }
    ],
    "page": 0,
    "size": 10,
    "totalElements": 5,
    "totalPages": 1,
    "last": true
  },
  "timestamp": "2026-07-25T11:40:00"
}
```

---

#### `GET /api/leads/stats`
Returns aggregated count statistics for dashboard metric cards.

- **Access**: Protected (`ROLE_ADMIN`)
- **Response (200 OK)**:
```json
{
  "success": true,
  "message": "Dashboard statistics retrieved successfully",
  "data": {
    "totalLeads": 5,
    "newLeads": 3,
    "contactedLeads": 1,
    "closedLeads": 1
  },
  "timestamp": "2026-07-25T11:42:00"
}
```

---

#### `PATCH /api/leads/{id}/status`
Update lead pipeline status.

- **Access**: Protected (`ROLE_ADMIN`)
- **Path Variable**: `id` (Long)
- **Request Body**:
```json
{
  "status": "CONTACTED"
}
```
- **Response (200 OK)**:
```json
{
  "success": true,
  "message": "Lead status updated successfully",
  "data": {
    "id": 1,
    "name": "Alice Smith",
    "email": "alice@techcorp.io",
    "budget": "$5000-$10000",
    "message": "We need a custom CRM dashboard.",
    "status": "CONTACTED",
    "createdAt": "2026-07-25T10:00:00",
    "updatedAt": "2026-07-25T11:45:00"
  },
  "timestamp": "2026-07-25T11:45:00"
}
```

---

#### `DELETE /api/leads/{id}`
Permanently delete lead record.

- **Access**: Protected (`ROLE_ADMIN`)
- **Path Variable**: `id` (Long)
- **Response (200 OK)**:
```json
{
  "success": true,
  "message": "Lead deleted successfully",
  "data": null,
  "timestamp": "2026-07-25T11:48:00"
}
```

---

#### `GET /api/leads/export`
Generates downloadable CSV export of leads matching optional search and status filters.

- **Access**: Protected (`ROLE_ADMIN`)
- **Response Header**: `Content-Type: text/csv`
- **Response Body**:
```csv
ID,Name,Email,Budget,Message,Status,Created At
1,"Alice Smith","alice@techcorp.io","$5000-$10000","We need a custom CRM dashboard.","NEW",2026-07-25 10:00:00
```
