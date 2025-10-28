# API Documentation

## Firebase Firestore Database

### Base URL
```
https://firestore.googleapis.com/v1/projects/trade-swift/databases/(default)/documents/
```

### Collections

## Categories Collection

### GET /Category
Retrieve all product categories

**Response:**
```json
{
  "documents": [
    {
      "name": "projects/trade-swift/databases/(default)/documents/Category/Clothing",
      "fields": {
        "name": {"stringValue": "Clothing"},
        "imageUrl": {"stringValue": "https://images.unsplash.com/photo-1445205170230-053b83016050?w=100&h=100&fit=crop"}
      }
    }
  ]
}
```

### POST /Category
Create a new category

**Request Body:**
```json
{
  "fields": {
    "name": {"stringValue": "New Category"},
    "imageUrl": {"stringValue": "https://example.com/image.jpg"}
  }
}
```

## Products Collection

### GET /Products
Retrieve all products

**Query Parameters:**
- `orderBy`: Sort products by field
- `where`: Filter products by category

**Example:**
```
GET /Products?orderBy=price&where=category=Clothing
```

**Response:**
```json
{
  "documents": [
    {
      "name": "projects/trade-swift/databases/(default)/documents/Products/product_001",
      "fields": {
        "id": {"stringValue": "product_001"},
        "name": {"stringValue": "Vintage Denim Jacket"},
        "brand": {"stringValue": "Levi's"},
        "category": {"stringValue": "Clothing"},
        "price": {"stringValue": "2500"},
        "location": {"stringValue": "Mumbai"},
        "address": {"stringValue": "Bandra West, Mumbai"},
        "about": {"stringValue": "Authentic vintage Levi's denim jacket..."},
        "imageUrl": {"stringValue": "https://images.unsplash.com/photo-1544966503-7cc5ac882d5d"},
        "username": {"stringValue": "Arjun Sharma"},
        "email": {"stringValue": "arjun.sharma@example.com"},
        "userImage": {"stringValue": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d"}
      }
    }
  ]
}
```

### POST /Products
Create a new product

**Request Body:**
```json
{
  "fields": {
    "id": {"stringValue": "unique_product_id"},
    "name": {"stringValue": "Product Name"},
    "brand": {"stringValue": "Brand Name"},
    "category": {"stringValue": "Category"},
    "price": {"stringValue": "1000"},
    "location": {"stringValue": "City"},
    "address": {"stringValue": "Full Address"},
    "about": {"stringValue": "Product description"},
    "imageUrl": {"stringValue": "https://image-url.com"},
    "username": {"stringValue": "Seller Name"},
    "email": {"stringValue": "seller@email.com"},
    "userImage": {"stringValue": "https://user-image-url.com"}
  }
}
```

## Sliders Collection

### GET /Sliders
Retrieve promotional sliders

**Response:**
```json
{
  "documents": [
    {
      "name": "projects/trade-swift/databases/(default)/documents/Sliders/slider_001",
      "fields": {
        "name": {"stringValue": "Special Offers"},
        "imageUrl": {"stringValue": "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d"}
      }
    }
  ]
}
```

## Authentication

### Clerk Integration

All API requests require authentication through Clerk. Include the session token in headers:

```http
Authorization: Bearer <clerk_session_token>
```

### User Context

User information is automatically populated from Clerk authentication:
- User ID
- Email
- Profile image
- Display name

## Error Handling

### Error Response Format
```json
{
  "error": {
    "code": "PERMISSION_DENIED",
    "message": "The caller does not have permission",
    "status": "PERMISSION_DENIED"
  }
}
```

### Common Error Codes
- `PERMISSION_DENIED`: User lacks required permissions
- `NOT_FOUND`: Document/collection not found
- `ALREADY_EXISTS`: Document already exists
- `INVALID_ARGUMENT`: Invalid request parameters
- `UNAUTHENTICATED`: Missing or invalid authentication

## Rate Limiting

- **Read operations**: 20,000 reads per day (free tier)
- **Write operations**: 20,000 writes per day (free tier)
- **Delete operations**: 20,000 deletes per day (free tier)

## Data Validation

### Product Validation Rules
- `name`: Required, 1-100 characters
- `price`: Required, numeric string
- `category`: Must match existing category
- `email`: Valid email format
- `imageUrl`: Valid URL format

### Category Validation Rules
- `name`: Required, unique, 1-50 characters
- `imageUrl`: Valid URL format

## Offline Support

Firestore provides automatic offline support:
- Data cached locally
- Writes queued when offline
- Automatic sync when connection restored

## Security Rules

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Categories are readable by all authenticated users
    match /Category/{document} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && request.auth.uid == resource.data.createdBy;
    }
    
    // Products are readable by all, writable by owner
    match /Products/{document} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && 
        (request.auth.token.email == resource.data.email || request.auth.uid == resource.data.userId);
    }
    
    // Sliders are read-only for regular users
    match /Sliders/{document} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && hasAdminRole();
    }
    
    function hasAdminRole() {
      return request.auth.token.get('role', '') == 'admin';
    }
  }
}
```