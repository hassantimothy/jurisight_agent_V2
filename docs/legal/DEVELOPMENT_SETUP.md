# Development Environment Setup Guide

## Current Implementation: Desktop Application

### System Requirements
- **OS:** Linux (Ubuntu 20.04+), macOS (10.15+), or Windows 10+
- **RAM:** Minimum 8GB (16GB recommended)
- **Storage:** 10GB+ free space
- **CPU:** 2+ cores recommended

### Required Software

#### Core Development Tools (Current)
```bash
# 1. Node.js 18+ and npm/pnpm
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install pnpm (recommended package manager)
npm install -g pnpm

# 2. Git
sudo apt-get install git

# 3. TypeScript globally (optional)
npm install -g typescript
```

#### Development IDEs and Extensions
```bash
# VS Code (recommended)
# Download from https://code.visualstudio.com/

# Required VS Code Extensions for Current Implementation:
# - TypeScript and JavaScript
# - Tailwind CSS IntelliSense
# - ES7+ React/Redux/React-Native snippets
# - GitLens
# - Prettier
# - ESLint
# - Auto Rename Tag
```

## Quick Start (Desktop Application)

### 1. Clone Repository
```bash
git clone <repository-url>
cd Jurisight_main/jurisight-nextjs
```

### 2. Install Dependencies
```bash
pnpm install
```

### 3. Development Mode
```bash
# Start development server (Next.js + Electron)
pnpm run dev

# Or start components separately:
pnpm run dev:next     # Next.js development server on localhost:3000
pnpm run dev:electron # Electron app (connects to Next.js server)
```

### 4. Build Application
```bash
# Build for development
pnpm run build

# Build and package for distribution
pnpm run dist          # Current platform
pnpm run dist:linux    # Linux AppImage
pnpm run dist:mac      # macOS DMG
pnpm run dist:win      # Windows NSIS installer
```

## Development Scripts

### Available Commands
```json
{
  "dev": "Start development mode (Next.js + Electron)",
  "dev:next": "Start Next.js development server only",
  "dev:electron": "Start Electron in development mode",
  "build": "Build both Next.js and Electron",
  "build:next": "Build Next.js production",
  "build:electron": "Compile Electron TypeScript",
  "dist": "Build and package for current platform",
  "dist:linux": "Package for Linux (AppImage)",
  "dist:mac": "Package for macOS (DMG)", 
  "dist:win": "Package for Windows (NSIS)"
}
```

### Project Structure
```
jurisight-nextjs/
├── app/           # Next.js App Router pages
├── components/    # React components
├── electron/      # Electron main process
├── hooks/         # React hooks
├── lib/           # Utility libraries
├── public/        # Static assets
├── styles/        # Additional styles
├── types/         # TypeScript definitions
└── package.json   # Dependencies and scripts
```

## Planned Setup (Future Microservices)

### System Requirements (Production)
- **OS:** Linux (Ubuntu 20.04+), macOS (10.15+), or Windows 10+ with WSL2
- **RAM:** Minimum 16GB (32GB recommended)
- **Storage:** 50GB+ free space
- **CPU:** 4+ cores recommended

### Required Software (Future)

#### Core Development Tools (Planned)
```bash
# 1. Python 3.11+
sudo apt update
sudo apt install python3.11 python3.11-venv python3.11-dev

# 2. Node.js 18+ and npm (already installed)

# 3. Docker and Docker Compose
sudo apt-get install docker.io docker-compose
sudo usermod -aG docker $USER

# 4. PostgreSQL Client
sudo apt-get install postgresql-client

# 5. Redis CLI
sudo apt-get install redis-tools
```

#### Development IDEs and Extensions (Future)
```bash
# Additional VS Code Extensions for Microservices:
# - Python
# - Docker
# - REST Client
# - Database Client
```

## Project Setup

### 1. Clone Repository
```bash
git clone <repository-url>
cd Jurisight
```

### 2. Backend Setup
```bash
# Create Python virtual environment
python3.11 -m venv venv
source venv/bin/activate  # Linux/Mac
# or
venv\Scripts\activate     # Windows

# Install Python dependencies
pip install -r requirements.txt
pip install -r requirements-dev.txt

# Set up pre-commit hooks
pre-commit install
```

### 3. Frontend Setup
```bash
cd frontend
npm install
cd ..
```

### 4. Environment Configuration
```bash
# Copy environment template
cp .env.example .env

# Edit .env with your local settings
nano .env
```

#### Environment Variables Template (.env)
```bash
# Database Configuration
DATABASE_URL=postgresql://jurisight_user:password@localhost:5432/jurisight_dev
REDIS_URL=redis://localhost:6379/0

# API Keys
OPENAI_API_KEY=your_openai_key_here
PINECONE_API_KEY=your_pinecone_key_here
PINECONE_ENVIRONMENT=your_pinecone_env_here

# JWT Configuration
JWT_SECRET_KEY=your_super_secret_jwt_key_here
JWT_ALGORITHM=HS256
JWT_EXPIRATION_HOURS=24

# Cloud Storage (Development - use local storage)
STORAGE_TYPE=local  # or 'gcs' for Google Cloud Storage
STORAGE_BUCKET=jurisight-dev-bucket
GOOGLE_CLOUD_PROJECT=your_project_id

# External Services
EMAIL_PROVIDER=console  # or 'sendgrid', 'smtp'
SENTRY_DSN=your_sentry_dsn_here

# Development Flags
DEBUG=true
LOG_LEVEL=DEBUG
ENVIRONMENT=development
```

### 5. Database Setup

#### Using Docker (Recommended for Development)
```bash
# Start PostgreSQL and Redis
docker-compose -f docker-compose.dev.yml up -d postgres redis

# Wait for services to start
sleep 10

# Run database migrations
cd backend
python -m alembic upgrade head
cd ..
```

#### Manual Installation (Alternative)
```bash
# PostgreSQL
sudo apt-get install postgresql postgresql-contrib
sudo -u postgres createuser --interactive jurisight_user
sudo -u postgres createdb jurisight_dev -O jurisight_user

# Redis
sudo apt-get install redis-server
sudo systemctl start redis-server
```

### 6. Initialize Development Data
```bash
# Run database seeders
python scripts/seed_dev_data.py

# Create default admin user
python scripts/create_admin_user.py
```

### 7. Verify Installation
```bash
# Test backend services
cd backend
python -m pytest tests/health/
uvicorn main:app --reload --port 8000

# Test frontend (in new terminal)
cd frontend
npm run dev

# Test database connection
python scripts/test_db_connection.py
```

## Development Workflow

### Starting Development Environment
```bash
# Terminal 1: Start infrastructure
docker-compose -f docker-compose.dev.yml up

# Terminal 2: Start backend
cd backend
source venv/bin/activate
uvicorn main:app --reload --port 8000

# Terminal 3: Start frontend
cd frontend
npm run dev

# Terminal 4: Monitor logs
tail -f logs/application.log
```

### Running Tests
```bash
# Backend tests
cd backend
python -m pytest

# Frontend tests
cd frontend
npm test

# End-to-end tests
npm run test:e2e

# Coverage reports
python -m pytest --cov=app --cov-report=html
npm run test:coverage
```

### Code Quality Checks
```bash
# Python linting and formatting
black .
flake8 .
mypy .

# JavaScript/TypeScript linting
npm run lint
npm run format

# Security scanning
bandit -r backend/
npm audit

# Pre-commit checks (runs automatically on commit)
pre-commit run --all-files
```

## Database Operations

### Migrations
```bash
# Create new migration
cd backend
python -m alembic revision --autogenerate -m "description"

# Apply migrations
python -m alembic upgrade head

# Rollback migration
python -m alembic downgrade -1
```

### Database Reset
```bash
# Reset development database
python scripts/reset_dev_db.py

# Or manual reset
dropdb jurisight_dev && createdb jurisight_dev
python -m alembic upgrade head
python scripts/seed_dev_data.py
```

## Service Architecture

### Local Development Services
```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Frontend      │    │   API Gateway   │    │   Backend       │
│   (Next.js)     │    │   (Kong/FastAPI)│    │   Services      │
│   Port: 3000    │────│   Port: 8000    │────│   Port: 8001+   │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │                       │                       │
         └───────────────────────┼───────────────────────┘
                                 │
         ┌───────────────────────┼───────────────────────┐
         │                       │                       │
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   PostgreSQL    │    │     Redis       │    │   Vector DB     │
│   Port: 5432    │    │   Port: 6379    │    │   (Pinecone)    │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

### Service Ports (Development)
- **Frontend:** http://localhost:3000
- **API Gateway:** http://localhost:8000
- **User Service:** http://localhost:8001
- **Document Service:** http://localhost:8002
- **AI Analysis Service:** http://localhost:8003
- **PostgreSQL:** localhost:5432
- **Redis:** localhost:6379
- **Grafana:** http://localhost:3001 (when enabled)
- **Prometheus:** http://localhost:9090 (when enabled)

## Docker Development Environment

### Docker Compose Services
```yaml
# docker-compose.dev.yml structure
services:
  postgres:     # PostgreSQL database
  redis:        # Redis cache and session store
  zookeeper:    # Kafka dependency
  kafka:        # Message queue
  prometheus:   # Metrics collection
  grafana:      # Metrics visualization
```

### Managing Docker Services
```bash
# Start all services
docker-compose -f docker-compose.dev.yml up -d

# View service logs
docker-compose -f docker-compose.dev.yml logs -f postgres

# Stop services
docker-compose -f docker-compose.dev.yml down

# Reset volumes (data loss!)
docker-compose -f docker-compose.dev.yml down -v
```

## Debugging and Troubleshooting

### Common Issues

#### Port Already in Use
```bash
# Find process using port
lsof -i :8000
# Kill process
kill -9 <PID>
```

#### Database Connection Issues
```bash
# Check if PostgreSQL is running
sudo systemctl status postgresql
# Or with Docker
docker-compose -f docker-compose.dev.yml ps postgres

# Test connection
psql -h localhost -U jurisight_user -d jurisight_dev
```

#### Python Import Errors
```bash
# Ensure virtual environment is activated
source venv/bin/activate

# Reinstall dependencies
pip install -r requirements.txt

# Check Python path
python -c "import sys; print(sys.path)"
```

#### Frontend Build Issues
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Check Node.js version
node --version  # Should be 18+
```

### Debugging Tools

#### API Testing
```bash
# Test API endpoints with curl
curl -X GET http://localhost:8000/health
curl -X POST http://localhost:8000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"password"}'

# Or use the REST Client extension in VS Code
# Create .http files with requests
```

#### Database Debugging
```bash
# Access PostgreSQL directly
docker exec -it jurisight_postgres psql -U jurisight_user -d jurisight_dev

# Common queries
\dt                    # List tables
\d users              # Describe users table
SELECT * FROM users;  # Query users
```

#### Log Monitoring
```bash
# Application logs
tail -f logs/application.log

# Service-specific logs
tail -f logs/user-service.log
tail -f logs/document-service.log

# Docker service logs
docker-compose -f docker-compose.dev.yml logs -f
```

## Performance Monitoring

### Local Metrics (when enabled)
- **Grafana Dashboard:** http://localhost:3001 (admin/admin)
- **Prometheus Metrics:** http://localhost:9090
- **Redis Monitor:** redis-cli monitor

### Performance Testing
```bash
# Install performance testing tools
pip install locust

# Run load tests
cd tests/performance
locust -f locustfile.py --host=http://localhost:8000
```

## VS Code Configuration

### Recommended Settings (.vscode/settings.json)
```json
{
  "python.defaultInterpreterPath": "./venv/bin/python",
  "python.formatting.provider": "black",
  "python.linting.enabled": true,
  "python.linting.pylintEnabled": false,
  "python.linting.flake8Enabled": true,
  "typescript.preferences.importModuleSpecifier": "relative",
  "editor.formatOnSave": true,
  "editor.codeActionsOnSave": {
    "source.organizeImports": true
  }
}
```

### Launch Configuration (.vscode/launch.json)
```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "name": "Python: FastAPI",
      "type": "python",
      "request": "launch",
      "program": "${workspaceFolder}/backend/main.py",
      "console": "integratedTerminal",
      "envFile": "${workspaceFolder}/.env"
    }
  ]
}
```

## Next Steps

1. Complete this setup guide
2. Verify all services are running correctly
3. Review the [IMPLEMENTATION_GUIDE.md](./IMPLEMENTATION_GUIDE.md)
4. Start with Phase 1 development tasks
5. Set up your IDE with project-specific configurations

## Getting Help

- **Documentation:** Check `/docs/` folder for detailed guides
- **Issues:** Create GitHub issues for bugs or feature requests
- **Development:** Use team Slack/Discord for daily communication
- **Architecture:** Review design documents in `/docs/architecture/`

---

**Last Updated:** August 8, 2025  
**Maintained By:** Development Team
