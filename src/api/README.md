# QuickWash API Contract

This document describes the API endpoints that will be used when the backend is ready. The mock API currently implements these endpoints locally using localStorage.

## Configuration

To switch from mock to real API, set `USE_MOCK = false` in [mockApi.js](./mockApi.js).

## Endpoints

### Create Booking
```
POST /api/bookings
```

**Request Body:**
```json
{
  "customerId": "cust_1",
  "customerName": "Aman",
  "providerId": "prov_1",
  "serviceId": "svc_1",
  "serviceName": "Premium Wash",
  "scheduledAt": "2025-11-08T09:30:00.000Z",
  "status": "pending",
  "price": 299,
  "address": "Pune"
}
```

**Response:**
```json
{
  "id": "B123",
  "customerId": "cust_1",
  "customerName": "Aman",
  "providerId": "prov_1",
  "serviceId": "svc_1",
  "serviceName": "Premium Wash",
  "scheduledAt": "2025-11-08T09:30:00.000Z",
  "status": "pending",
  "price": 299,
  "address": "Pune"
}
```

### Get Customer Bookings
```
GET /api/customers/:id/bookings
```

**Response:**
```json
[
  {
    "id": "B123",
    "customerId": "cust_1",
    "customerName": "Aman",
    "providerId": "prov_1",
    "serviceId": "svc_1",
    "serviceName": "Premium Wash",
    "scheduledAt": "2025-11-08T09:30:00.000Z",
    "status": "pending",
    "price": 299,
    "address": "Pune"
  }
]
```

### Get Provider Bookings
```
GET /api/providers/:id/bookings
```

**Response:**
```json
[
  {
    "id": "B123",
    "customerId": "cust_1",
    "customerName": "Aman",
    "providerId": "prov_1",
    "serviceId": "svc_1",
    "serviceName": "Premium Wash",
    "scheduledAt": "2025-11-08T09:30:00.000Z",
    "status": "pending",
    "price": 299,
    "address": "Pune"
  }
]
```

### Update Booking Status
```
PATCH /api/bookings/:id
```

**Request Body:**
```json
{
  "status": "confirmed"
}
```

**Response:**
```json
{
  "id": "B123",
  "customerId": "cust_1",
  "customerName": "Aman",
  "providerId": "prov_1",
  "serviceId": "svc_1",
  "serviceName": "Premium Wash",
  "scheduledAt": "2025-11-08T09:30:00.000Z",
  "status": "confirmed",
  "price": 299,
  "address": "Pune"
}
```