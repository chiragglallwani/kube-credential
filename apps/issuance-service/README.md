# Credential Issuance Service

A Node.js TypeScript microservice for issuing Aadhaar card credentials with PostgreSQL database integration.

## Features

- **Aadhaar Credential Issuance**: Create unique credentials for 12-digit Aadhaar numbers
- **Deterministic Encryption**: Same Aadhaar number always generates the same credential ID
- **Privacy-First Design**: Aadhaar numbers are not stored in database, only used for credential ID generation
- **Duplicate Prevention**: Check if credential already exists by generating credential ID from Aadhaar
- **PostgreSQL Integration**: Using Drizzle ORM for database operations
- **Input Validation**: Zod schema validation matching frontend requirements
- **Error Handling**: Comprehensive error handling and logging
- **Unit Tests**: Complete test coverage for services and controllers
- **TypeScript**: Full TypeScript support with strict type checking
- **API Documentation**: RESTful API endpoints with proper HTTP status codes

## Credential ID Format

The service generates deterministic encrypted credential IDs based on Aadhaar numbers:

- **Pattern**: `CRED-{32-char-hex}-{8-char-checksum}`
- **Example**: `CRED-A1B2C3D4E5F6789012345678901234ABCD-12345678`
- **Length**: 46 characters total
- **Security**: Multi-layered SHA-256/SHA-512 hashing with MD5 checksum validation
- **Deterministic**: Same Aadhaar number always generates the same credential ID
- **Salt-based**: Uses secret salt for additional security

## API Endpoints

### Issue Credential

```http
POST /api/v1/credentials/issue
Content-Type: application/json

{
  "aadhaarData": {
    "fullName": "John Doe",
    "gender": "Male",
    "dob": "1990-01-01",
    "aadhaarNumber": "123456789012",
    "address": "123 Main Street, City, State - 123456"
  },
  "issuedBy": "worker-pod-1"
}
```

**Success Response (201):**

```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "credentialId": "CRED-A1B2C3D4E5F6789012345678901234ABCD-12345678",
    "issuedAt": "2024-01-01T00:00:00.000Z",
    "issuedBy": "worker-pod-1"
  },
  "message": "Credential issued successfully",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

**Duplicate Response (409):**

```json
{
  "success": false,
  "data": {
    "message": "Credential already exists for this Aadhaar number",
    "existingCredential": {
      "credentialId": "CRED-EXISTING1234567890ABCDEF1234567890-87654321",
      "issuedAt": "2024-01-01T00:00:00.000Z",
      "issuedBy": "worker-pod-1"
    }
  },
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

## Setup Instructions

### 1. Install Dependencies

```bash
pnpm install
```

### 2. Environment Configuration

Copy the example environment file:

```bash
cp env.example .env
```

Update the `.env` file with your PostgreSQL connection details:

```env
DATABASE_URL=postgresql://username:password@localhost:5432/kube_credential
PORT=3001
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000
CREDENTIAL_SALT=your-secret-credential-salt-here-change-in-production
```

### 3. Database Setup

```bash
# Generate migrations
pnpm run db:generate

# Run migrations
pnpm run db:migrate

# Open Drizzle Studio (optional)
pnpm run db:studio
```

### 4. Development

```bash
# Start development server
pnpm run dev

# Run tests
pnpm test

# Run tests with coverage
pnpm run test:coverage

# Run tests in watch mode
pnpm run test:watch
```

### 5. Production

```bash
# Build the application
pnpm run build

# Start production server
pnpm start
```

## Database Schema

### aadhaar_credentials

- `id` (UUID, Primary Key)
- `credential_id` (VARCHAR, Unique) - Generated credential identifier (deterministic from Aadhaar)
- `holder_name` (VARCHAR(100)) - Full name
- `gender` (VARCHAR(10)) - Male/Female/Other
- `date_of_birth` (VARCHAR(10)) - YYYY-MM-DD format
- `address` (TEXT) - Full address
- `issued_at` (TIMESTAMP) - When credential was issued
- `issued_by` (VARCHAR(100)) - Worker pod that issued the credential
- `created_at` (TIMESTAMP) - Record creation time

**Note**: Aadhaar numbers are not stored directly in the database. Instead, they are used to generate deterministic credential IDs that serve as unique identifiers.

## Testing

The service includes comprehensive unit tests covering:

- Credential service operations
- Controller logic
- Validation middleware
- Error handling

Run tests with:

```bash
pnpm test
pnpm run test:coverage
```

## Error Handling

The service handles various error scenarios:

- Invalid input validation
- Duplicate credential attempts
- Database connection errors
- Service unavailability

All errors return consistent JSON responses with appropriate HTTP status codes.

## Integration with Frontend

This service is designed to work seamlessly with the Next.js frontend. The API accepts the exact same data structure that the frontend's `AadhaarSchema` validates, ensuring perfect compatibility.

## Production Deployment

For production deployment:

1. Set up PostgreSQL database (AWS RDS recommended)
2. Configure environment variables
3. Run database migrations
4. Deploy the built application
5. Set up monitoring and logging

## License

ISC
