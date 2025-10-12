# Verification Service

A high-performance microservice for verifying Aadhaar credentials with Redis caching support. This service provides fast credential verification by checking cache first, then falling back to the database when needed.

## 🚀 Features

- **Redis Caching**: Fast credential lookup with cache-first strategy
- **Database Integration**: PostgreSQL with Drizzle ORM for persistent storage
- **Deterministic Encryption**: Secure credential ID generation using Aadhaar numbers
- **Shared Types**: Consistent schemas across services using `@kube-credential/shared`
- **Error Handling**: Comprehensive error handling and validation
- **TypeScript**: Full type safety and IntelliSense support
- **Unit Tests**: Complete test coverage with Jest

## 📋 Prerequisites

- Node.js 18+
- PostgreSQL 12+
- Redis 6+
- pnpm (recommended) or npm

## 🛠️ Installation

1. **Install dependencies:**

   ```bash
   pnpm install
   ```

2. **Set up environment variables:**

   ```bash
   cp env.example .env
   ```

   Update the `.env` file with your configuration:

   ```env
   # Server Configuration
   PORT=3002
   NODE_ENV=development

   # Database Configuration
   DATABASE_URL=postgresql://chiraglalwani@localhost:5432/kube_credential

   # Redis Configuration
   REDIS_URL=redis://localhost:6379
   REDIS_PASSWORD=
   REDIS_DB=0

   # CORS Configuration
   CORS_ORIGIN=http://localhost:3000

   # Credential Configuration
   CREDENTIAL_SALT=kube-credential-salt-2024

   # Cache Configuration
   CACHE_TTL=3600
   CACHE_PREFIX=credential:

   # Worker Pod
   WORKER_POD=Local-Pod
   ```

3. **Start Redis:**

   ```bash
   # Using Docker
   docker run -d -p 6379:6379 redis:alpine

   # Or using Homebrew (macOS)
   brew services start redis
   ```

4. **Start PostgreSQL:**
   ```bash
   # Using Homebrew (macOS)
   brew services start postgresql@14
   ```

## 🚀 Running the Service

### Development Mode

```bash
pnpm run dev
```

### Production Mode

```bash
pnpm run build
pnpm start
```

### Health Check

```bash
curl http://localhost:3002/health
```

## 📚 API Documentation

### Base URL

```
http://localhost:3002/api/v1/verification
```

### Endpoints

#### POST `/verify`

Verify an Aadhaar credential by Aadhaar number.

**Request Body:**

```json
{
  "aadhaarNumber": "123456789012"
}
```

**Response (Success):**

```json
{
  "success": true,
  "credentialId": "CRED-ABC123...",
  "issuedBy": "worker-pod-1",
  "message": "Credential verified successfully",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

**Response (Not Found):**

```json
{
  "success": true,
  "credentialId": "CRED-ABC123...",
  "issuedBy": "system-pod",
  "message": "Credential not found",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

**Response (Error):**

```json
{
  "success": false,
  "error": "Invalid request data",
  "message": "12 digits required",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

## 🏗️ Architecture

### Service Components

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Controller    │───▶│  Verification   │───▶│   Cache Service │
│                 │    │    Service      │    │                 │
└─────────────────┘    └─────────────────┘    └─────────────────┘
                                │
                                ▼
                       ┌─────────────────┐
                       │   PostgreSQL    │
                       │   Database      │
                       └─────────────────┘
```

### Cache Strategy

1. **Cache Hit**: Return credential from Redis
2. **Cache Miss**: Query PostgreSQL database
3. **Cache Update**: Store result in Redis for future requests
4. **TTL**: Configurable cache expiration (default: 1 hour)

### Credential ID Generation

The service uses deterministic encryption to generate credential IDs:

```typescript
// Format: CRED-{32-char-hash}-{8-char-checksum}
const credentialId = generateCredentialId(aadhaarNumber, secretSalt);
```

**Process:**

1. Combine Aadhaar number with secret salt
2. Apply SHA-256 hash
3. Apply SHA-512 hash with additional entropy
4. Extract first 32 characters
5. Generate MD5 checksum for integrity
6. Format as `CRED-{hash}-{checksum}`

## 🧪 Testing

### Run Tests

```bash
# Run all tests
pnpm test

# Run tests in watch mode
pnpm run test:watch

# Run tests with coverage
pnpm run test:coverage
```

### Test Structure

```
src/__tests__/
├── controllers/
│   └── verificationController.test.ts
├── services/
│   ├── cacheService.test.ts
│   └── verificationService.test.ts
└── helpers/
    └── mockDatabase.ts
```

## 🔧 Configuration

### Environment Variables

| Variable          | Description                  | Default                  | Required |
| ----------------- | ---------------------------- | ------------------------ | -------- |
| `PORT`            | Server port                  | `3002`                   | No       |
| `NODE_ENV`        | Environment                  | `development`            | No       |
| `DATABASE_URL`    | PostgreSQL connection string | -                        | Yes      |
| `REDIS_URL`       | Redis connection string      | `redis://localhost:6379` | No       |
| `CORS_ORIGIN`     | Allowed CORS origin          | `http://localhost:3000`  | No       |
| `CREDENTIAL_SALT` | Secret salt for encryption   | -                        | Yes      |
| `CACHE_TTL`       | Cache TTL in seconds         | `3600`                   | No       |

### Redis Configuration

The service supports various Redis configurations:

```env
# Local Redis
REDIS_URL=redis://localhost:6379

# Redis with password
REDIS_URL=redis://:password@localhost:6379

# Redis with database selection
REDIS_URL=redis://localhost:6379/1

# Redis Cloud
REDIS_URL=redis://username:password@host:port
```

## 📊 Monitoring

### Health Check

```bash
curl http://localhost:3002/health
```

**Response:**

```json
{
  "status": "healthy",
  "service": "verification-service",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

### Logging

The service uses structured logging with different levels:

- **Info**: Service startup, successful operations
- **Error**: Failed operations, exceptions
- **Debug**: Detailed operation information

## 🔒 Security

### Data Protection

- Aadhaar numbers are never stored directly
- Credential IDs are deterministically encrypted
- Secret salt is required for encryption
- Input validation using Zod schemas

### Rate Limiting

- Implement rate limiting middleware as needed
- Redis can be used for distributed rate limiting

## 🚀 Deployment

### Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install --production
COPY dist ./dist
EXPOSE 3002
CMD ["node", "dist/index.js"]
```

### Environment Setup

1. Set production environment variables
2. Ensure Redis and PostgreSQL are accessible
3. Configure load balancer for multiple instances
4. Set up monitoring and logging

## 🤝 Contributing

1. Follow TypeScript best practices
2. Write tests for new features
3. Update documentation
4. Use conventional commit messages

## 📝 License

ISC License - see LICENSE file for details

## 🆘 Troubleshooting

### Common Issues

**Redis Connection Failed:**

```bash
# Check if Redis is running
redis-cli ping

# Check Redis logs
docker logs redis-container
```

**Database Connection Failed:**

```bash
# Check PostgreSQL status
brew services list | grep postgresql

# Test connection
psql $DATABASE_URL
```

**Port Already in Use:**

```bash
# Find process using port 3002
lsof -i :3002

# Kill process
kill -9 <PID>
```

### Debug Mode

```bash
# Enable debug logging
NODE_ENV=development DEBUG=* pnpm run dev
```

## 📞 Support

For issues and questions:

1. Check the troubleshooting section
2. Review the logs for error details
3. Ensure all dependencies are properly configured
4. Verify environment variables are set correctly
