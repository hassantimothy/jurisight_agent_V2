# Jurisight Legal AI Assistant

A revolutionary AI-powered platform for legal professionals that combines advanced document processing, legal research capabilities, and agentic AI automation.

## 🚀 Quick Start

### Prerequisites
- Python 3.11+
- Node.js 18+
- Docker & Docker Compose
- PostgreSQL 15+
- Redis

### Development Setup

1. **Clone and setup the project**
   ```bash
   git clone <repository-url>
   cd Jurisight
   chmod +x setup.sh
   ./setup.sh
   ```

2. **Configure environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your API keys and configuration
   ```

3. **Start development services**
   ```bash
   # Start infrastructure
   docker-compose -f docker-compose.dev.yml up -d
   
   # Start backend (in new terminal)
   source venv/bin/activate
   cd backend/services/gateway-service
   python main.py
   
   # Start frontend (in new terminal)
   cd frontend
   npm install
   npm run dev
   ```

4. **Access the application**
   - Frontend: http://localhost:3000
   - API Gateway: http://localhost:8000
   - API Documentation: http://localhost:8000/docs

## 📁 Project Structure

```
Jurisight/
├── backend/                    # Backend microservices
│   └── services/
│       ├── gateway-service/    # API Gateway (Port 8000)
│       ├── user-management-service/
│       ├── document-service/
│       ├── ai-analysis-service/
│       └── audit-service/
├── frontend/                   # Next.js web application
├── shared/                     # Shared libraries and utilities
│   ├── common/                 # Common utilities
│   └── events/                 # Event schemas
├── infrastructure/             # Infrastructure as code
│   ├── docker/                 # Docker configurations
│   ├── terraform/              # Terraform IaC
│   └── kubernetes/             # K8s manifests
├── scripts/                    # Utility scripts
├── docs/                       # Documentation
│   └── introductory/          # Original planning documents
├── docker-compose.dev.yml      # Development infrastructure
├── requirements.txt            # Python dependencies
└── .env.example               # Environment template
```

## 🏗️ Architecture

### Microservices
1. **Gateway Service** (8000) - API routing, authentication, rate limiting
2. **User Management Service** (8001) - User auth, profiles, organizations
3. **Document Service** (8002) - Document CRUD, storage, metadata
4. **AI Analysis Service** (8003) - Document processing, summarization
5. **Audit Service** (8010) - Compliance logging, security auditing

### Technology Stack
- **Backend:** FastAPI, PostgreSQL, Redis, Kafka
- **Frontend:** Next.js, React, TypeScript, Tailwind CSS
- **AI/ML:** OpenAI GPT-4, LangChain, Pinecone, Sentence Transformers
- **Infrastructure:** Docker, Kubernetes, Google Cloud Platform
- **Monitoring:** Prometheus, Grafana, ELK Stack

## 📚 Documentation

### Core Documents
- [Implementation Guide](./IMPLEMENTATION_GUIDE.md) - Development roadmap and phases
- [Progress Checklist](./PROGRESS_CHECKLIST.md) - Detailed task tracking
- [Development Setup](./DEVELOPMENT_SETUP.md) - Detailed setup instructions
- [Technical Architecture](./TECHNICAL_ARCHITECTURE.md) - System architecture

### Phase 1 Progress (Current)
- [x] Project structure created
- [x] Development environment setup
- [x] Docker infrastructure configuration
- [x] Basic API Gateway implementation
- [ ] User Management Service
- [ ] Document Service
- [ ] Frontend foundation
- [ ] Authentication system

## 🔧 Development Workflow

### Starting Development
```bash
# Activate Python environment
source venv/bin/activate

# Start infrastructure services
docker-compose -f docker-compose.dev.yml up -d

# Start gateway service
cd backend/services/gateway-service
python main.py

# In another terminal, start frontend
cd frontend
npm run dev
```

### Testing
```bash
# Backend tests
cd backend
python -m pytest

# Frontend tests
cd frontend
npm test

# API testing
curl http://localhost:8000/health
```

### Code Quality
```bash
# Python formatting and linting
black .
flake8 .
mypy .

# JavaScript/TypeScript linting
npm run lint
npm run type-check
```

## 🗄️ Database Schema

### Core Schemas
- **core:** Users, organizations, roles, permissions
- **documents:** Document metadata, analyses, embeddings
- **agents:** Agent tasks, workflows, execution results
- **audit:** Audit logs, security events, compliance tracking

### Quick Database Access
```bash
# Access development database
docker exec -it jurisight_postgres psql -U jurisight_user -d jurisight_dev

# Common queries
\dt                    # List tables
\d users              # Describe users table
SELECT * FROM core.users;
```

## 🔐 Security Features

- JWT-based authentication
- Role-based access control (RBAC)
- Data encryption at rest and in transit
- Comprehensive audit logging
- Rate limiting and DDoS protection
- Security middleware for all services

## 📊 Monitoring & Observability

- **Metrics:** Prometheus (http://localhost:9090)
- **Visualization:** Grafana (http://localhost:3001)
- **Logging:** ELK Stack
- **Health Checks:** Built-in service health endpoints
- **Performance:** Application performance monitoring

## 🚀 Deployment

### Development
- Local development with Docker Compose
- Hot reload for both backend and frontend
- Real-time monitoring and logging

### Production (Planned)
- Kubernetes deployment on Google Cloud Platform
- Multi-region setup with disaster recovery
- Auto-scaling based on demand
- Infrastructure as Code with Terraform

## 🎯 Roadmap

### Phase 1: Foundation (Weeks 1-8) - IN PROGRESS
- [x] Development environment setup
- [x] Basic project structure
- [ ] Core services implementation
- [ ] Authentication system
- [ ] Basic UI

### Phase 2: AI Core (Weeks 9-16)
- [ ] Document processing pipeline
- [ ] Vector search with Pinecone
- [ ] Legal research with RAG
- [ ] AI analysis services

### Phase 3: Advanced Features (Weeks 17-32)
- [ ] Agentic AI framework
- [ ] UI interaction agents
- [ ] Workflow automation
- [ ] Third-party integrations

### Phase 4: Scale & Production (Weeks 33-48)
- [ ] Performance optimization
- [ ] Enterprise features
- [ ] Compliance certifications
- [ ] Production deployment

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## 📄 License

Proprietary - Jurisight Legal AI Assistant

---

**Project Status:** Phase 1 Development  
**Last Updated:** August 8, 2025  
**Team:** Hassan Timothy (Lead Developer)
