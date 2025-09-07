# Jurisight Project Structure Documentation

## Current Project Structure (Desktop Application)

```
Jurisight_main/
├── docs/                              # Documentation directory
│   └── legal/                         # Legal documentation
│       ├── BUSINESS_OVERVIEW.md       # Business context, KPIs, and market analysis
│       ├── DEVELOPMENT_SETUP.md       # Development environment setup guide
│       ├── DOCUMENTATION_SYNC_SUMMARY.md # Summary of documentation harmonization
│       ├── IMPLEMENTATION_GUIDE.md    # Development roadmap and phases
│       ├── PROGRESS_CHECKLIST.md      # Detailed task tracking
│       ├── PROJECT_STRUCTURE.md       # This file - project structure documentation
│       ├── README.md                  # Main project documentation
│       ├── REPOSITORY_STRUCTURE.md    # Repository structure documentation
│       └── TECHNICAL_ARCHITECTURE.md  # System architecture documentation
│
└── jurisight-nextjs/                  # Main application directory
    ├── README.md                      # Application README
    ├── package.json                   # Node.js dependencies and scripts
    ├── pnpm-lock.yaml                 # Package manager lock file
    ├── next.config.mjs                # Next.js configuration
    ├── next-env.d.ts                  # Next.js TypeScript definitions
    ├── tsconfig.json                  # TypeScript configuration
    ├── postcss.config.mjs             # PostCSS configuration
    ├── components.json                # shadcn/ui component configuration
    │
    ├── app/                           # Next.js App Router
    │   ├── globals.css               # Global styles
    │   ├── layout.tsx                # Root layout component
    │   ├── loading.tsx               # Loading UI component
    │   └── page.tsx                  # Main application page (550+ lines)
    │
    ├── components/                    # React components
    │   ├── ElectronMenuHandler.tsx   # Electron menu integration
    │   ├── theme-provider.tsx        # Theme provider component
    │   └── ui/                       # shadcn/ui components
    │       ├── avatar.tsx
    │       ├── badge.tsx
    │       ├── button.tsx
    │       ├── card.tsx
    │       ├── dropdown-menu.tsx
    │       ├── input.tsx
    │       ├── scroll-area.tsx
    │       └── separator.tsx
    │
    ├── electron/                      # Electron main process
    │   ├── main.ts                   # Main Electron process (279 lines)
    │   ├── preload.ts                # Preload script for security
    │   ├── tsconfig.json             # Electron TypeScript config
    │   └── utils.ts                  # Electron utilities
    │
    ├── hooks/                         # React hooks
    │   ├── useElectron.ts           # Electron API hook
    │   └── useFileOperations.ts      # File operations hook
    │
    ├── lib/                          # Utility libraries
    │   └── utils.ts                  # Utility functions
    │
    ├── public/                       # Static assets
    │   ├── placeholder-logo.png
    │   ├── placeholder-logo.svg
    │   ├── placeholder-user.jpg
    │   ├── placeholder.jpg
    │   └── placeholder.svg
    │
    ├── styles/                       # Styling
    │   └── globals.css              # Additional global styles
    │
    └── types/                        # TypeScript type definitions
        └── electron.d.ts            # Electron API types
```

## Planned Project Structure (Future Microservices Architecture)

The following structure represents the target architecture for production deployment:
### Planned Backend Services (Future Implementation)

```
backend/                           # Backend microservices
├── services/                      # Individual microservices
│   ├── gateway-service/           # API Gateway (Port 8000)
│   ├── user-management-service/   # User Management (Port 8001)
│   ├── document-service/          # Document CRUD (Port 8002)
│   ├── ai-analysis-service/       # AI Processing (Port 8003)
│   ├── legal-research-service/    # Legal Research (Port 8004)
│   ├── agent-orchestration-service/ # Agent Management (Port 8005)
│   ├── ui-interaction-service/    # UI Automation (Port 8006)
│   ├── workflow-service/          # Workflow Management (Port 8007)
│   ├── integration-service/       # External Integrations (Port 8008)
│   ├── notification-service/      # Notifications (Port 8009)
│   └── audit-service/            # Audit & Compliance (Port 8010)
│
├── shared/                        # Shared libraries
│   ├── database/                  # Database utilities
│   ├── auth/                     # Authentication utilities
│   ├── messaging/                # Event messaging
│   └── monitoring/               # Observability tools
│
└── infrastructure/               # Infrastructure configuration
    ├── docker/                   # Docker configurations
    ├── kubernetes/               # K8s manifests
    └── terraform/                # Infrastructure as Code
```

## Current Technology Stack

### Desktop Application
- **Runtime**: Electron ^37.3.1
- **Frontend Framework**: Next.js ^15.5.0
- **JavaScript Library**: React ^19
- **Language**: TypeScript ^5
- **CSS Framework**: Tailwind CSS ^4.1.9
- **UI Components**: shadcn/ui + Radix UI
- **Icons**: Lucide React ^0.540.0
- **Notifications**: Sonner
- **Theme Management**: next-themes ^0.4.4

### Development Dependencies
- **Build Tool**: Electron Builder ^26.0.12
- **Process Management**: Concurrently ^9.1.0
- **PostCSS**: ^8.5
- **Animation**: tw-animate-css ^1.3.7

### Package Management
- **Package Manager**: pnpm (with lock file)
- **Node Version**: Compatible with Electron 37.3.1

## File Descriptions

### Core Application Files

#### `/jurisight-nextjs/app/page.tsx` (550 lines)
Main application interface containing:
- Tab-based navigation (Cases, Documents, Research, AI Analysis)
- Mock data for demonstration
- Complete UI layout with sidebar, content areas
- File upload, search, and filter interfaces
- Client and case management interfaces

#### `/jurisight-nextjs/electron/main.ts` (279 lines)
Electron main process containing:
- Window creation and management
- Security configurations (contextIsolation, webSecurity)
- IPC handlers for file operations
- Menu system with keyboard shortcuts
- Cross-platform compatibility

#### `/jurisight-nextjs/hooks/useFileOperations.ts`
React hook for file operations:
- Open file dialogs
- Save file dialogs
- Message box displays
- Error handling

#### `/jurisight-nextjs/components/ElectronMenuHandler.tsx`
Component handling Electron menu integration:
- Menu item click handlers
- Toast notifications for mock functionality
- Theme toggling

### Configuration Files

#### `/jurisight-nextjs/package.json`
Contains:
- Build scripts for Electron + Next.js
- Development and production dependencies
- Electron Builder configuration
- Cross-platform build targets (Windows, macOS, Linux)

#### `/jurisight-nextjs/next.config.mjs`
Next.js configuration for:
- Standalone output for Electron
- Image optimization settings
- Build optimizations

#### `/jurisight-nextjs/tsconfig.json`
TypeScript configuration with:
- Next.js optimized settings
- Path mapping for imports
- Strict type checking

## Development Workflow

### Current Development Commands
```bash
# Development
npm run dev              # Start development server
npm run dev:next         # Start Next.js only
npm run dev:electron     # Start Electron only

# Building
npm run build           # Build both Next.js and Electron
npm run build:next      # Build Next.js only
npm run build:electron  # Build Electron only

# Distribution
npm run dist           # Build and package for current platform
npm run dist:linux     # Build for Linux (AppImage)
npm run dist:mac       # Build for macOS (DMG)
npm run dist:win       # Build for Windows (NSIS)
```

### File Structure Patterns

#### Component Organization
```
components/
├── ui/                    # Reusable UI components (shadcn/ui)
├── ElectronMenuHandler.tsx # Electron-specific components
└── theme-provider.tsx     # Theme management components
```

#### Hook Organization
```
hooks/
├── useElectron.ts         # Electron API integration
└── useFileOperations.ts   # File system operations
```

#### Type Organization
```
types/
└── electron.d.ts          # Electron API type definitions
```

## Current Limitations vs Documentation

### What's Currently Working ✅
- Desktop application shell with Electron
- Next.js frontend with complete UI
- File open/save dialogs
- Theme switching (light/dark mode)
- Cross-platform window management
- TypeScript throughout codebase

### What's Missing (Documented but Not Implemented) ❌
- Backend microservices (11 planned services)
- Database integration (PostgreSQL, Redis, Pinecone)
- AI/ML services (OpenAI integration)
- Authentication system
- Document processing pipeline
- Legal research capabilities
- Agent orchestration
- Cloud deployment infrastructure
- Vector database for search
- External API integrations

### Mock Features (UI Only) 🎭
- Case management (hardcoded data)
- Document viewer (placeholder)
- AI analysis buttons (toast notifications only)
- Client management (static data)
- Research interface (no backend)
- Workflow management (UI mockup)

## Future Expansion

### Phase 2: Backend Foundation
1. Set up FastAPI backend services
2. Implement PostgreSQL database
3. Add authentication system
4. Create document upload/storage
5. Implement basic CRUD operations

### Phase 3: AI Integration
1. OpenAI API integration
2. Document text extraction
3. Vector database setup
4. Basic AI analysis features

### Phase 4: Advanced Features
1. Legal research capabilities
2. Agent orchestration system
3. Workflow automation
4. Advanced analytics

### Phase 5: Production Deployment
1. Microservices architecture
2. Kubernetes deployment
3. Monitoring and observability
4. Multi-tenant support
│   │   │   └── requirements.txt
│   │   │
│   │   ├── document-service/          # Document Management (Port 8002)
│   │   │   ├── __init__.py
│   │   │   ├── main.py
│   │   │   ├── models/
│   │   │   │   ├── __init__.py
│   │   │   │   ├── document.py        # Document metadata model
│   │   │   │   └── document_analysis.py # Analysis results model
│   │   │   ├── schemas/
│   │   │   │   ├── __init__.py
│   │   │   │   ├── document.py        # Document request/response schemas
│   │   │   │   └── upload.py          # File upload schemas
│   │   │   ├── services/
│   │   │   │   ├── __init__.py
│   │   │   │   ├── document_service.py
│   │   │   │   ├── storage_service.py # File storage abstraction
│   │   │   │   └── validation_service.py # File validation
│   │   │   ├── storage/               # Storage adapters
│   │   │   │   ├── __init__.py
│   │   │   │   ├── local_storage.py   # Local file storage
│   │   │   │   └── gcs_storage.py     # Google Cloud Storage
│   │   │   ├── routers/
│   │   │   │   ├── __init__.py
│   │   │   │   ├── documents.py       # Document CRUD routes
│   │   │   │   └── upload.py          # File upload routes
│   │   │   ├── tests/
│   │   │   ├── Dockerfile
│   │   │   └── requirements.txt
│   │   │
│   │   ├── ai-analysis-service/       # AI Document Analysis (Port 8003)
│   │   │   ├── __init__.py
│   │   │   ├── main.py
│   │   │   ├── processors/            # Document processing pipeline
│   │   │   │   ├── __init__.py
│   │   │   │   ├── text_extractor.py  # Text extraction from PDFs, DOCX
│   │   │   │   ├── document_classifier.py # Document type classification
│   │   │   │   ├── summarizer.py      # Document summarization
│   │   │   │   ├── entity_extractor.py # Named entity recognition
│   │   │   │   └── embedder.py        # Document embedding generation
│   │   │   ├── models/
│   │   │   │   ├── __init__.py
│   │   │   │   └── analysis.py        # Analysis result models
│   │   │   ├── services/
│   │   │   │   ├── __init__.py
│   │   │   │   ├── analysis_service.py
│   │   │   │   ├── openai_service.py  # OpenAI API integration
│   │   │   │   └── vector_service.py  # Vector database operations
│   │   │   ├── ai_models/             # AI model configurations
│   │   │   │   ├── __init__.py
│   │   │   │   ├── legal_bert.py      # Legal-specific BERT model
│   │   │   │   └── document_classifier.py
│   │   │   ├── routers/
│   │   │   │   ├── __init__.py
│   │   │   │   ├── analysis.py        # Document analysis routes
│   │   │   │   └── embeddings.py      # Embedding generation routes
│   │   │   ├── tests/
│   │   │   ├── Dockerfile
│   │   │   └── requirements.txt
│   │   │
│   │   ├── legal-research-service/    # Legal Research & RAG (Port 8004)
│   │   │   ├── __init__.py
│   │   │   ├── main.py
│   │   │   ├── services/
│   │   │   │   ├── __init__.py
│   │   │   │   ├── research_service.py # RAG implementation
│   │   │   │   ├── vector_search.py   # Vector similarity search
│   │   │   │   └── response_generator.py # AI response generation
│   │   │   ├── models/
│   │   │   │   ├── __init__.py
│   │   │   │   ├── query.py           # Research query models
│   │   │   │   └── response.py        # Research response models
│   │   │   ├── routers/
│   │   │   │   ├── __init__.py
│   │   │   │   └── research.py        # Research API routes
│   │   │   ├── tests/
│   │   │   ├── Dockerfile
│   │   │   └── requirements.txt
│   │   │
│   │   ├── agent-orchestration-service/ # Agent Management (Port 8005)
│   │   │   ├── __init__.py
│   │   │   ├── main.py
│   │   │   ├── agents/                # Agent implementations
│   │   │   │   ├── __init__.py
│   │   │   │   ├── base_agent.py      # Base agent class
│   │   │   │   ├── document_agent.py  # Document processing agent
│   │   │   │   ├── research_agent.py  # Legal research agent
│   │   │   │   └── workflow_agent.py  # Workflow coordination agent
│   │   │   ├── orchestration/         # Agent orchestration logic
│   │   │   │   ├── __init__.py
│   │   │   │   ├── orchestrator.py    # Main orchestrator
│   │   │   │   ├── task_queue.py      # Task queue management
│   │   │   │   └── workflow_engine.py # Workflow execution engine
│   │   │   ├── models/
│   │   │   │   ├── __init__.py
│   │   │   │   ├── task.py            # Agent task models
│   │   │   │   └── workflow.py        # Workflow models
│   │   │   ├── routers/
│   │   │   │   ├── __init__.py
│   │   │   │   ├── agents.py          # Agent management routes
│   │   │   │   └── workflows.py       # Workflow routes
│   │   │   ├── tests/
│   │   │   ├── Dockerfile
│   │   │   └── requirements.txt
│   │   │
│   │   ├── ui-interaction-service/    # UI Automation (Port 8006)
│   │   │   ├── __init__.py
│   │   │   ├── main.py
│   │   │   ├── agents/
│   │   │   │   ├── __init__.py
│   │   │   │   ├── ui_agent.py        # UI interaction agent
│   │   │   │   └── screen_agent.py    # Screen automation agent
│   │   │   ├── controllers/           # UI control mechanisms
│   │   │   │   ├── __init__.py
│   │   │   │   ├── screen_controller.py # Screen capture and control
│   │   │   │   ├── form_filler.py     # Automated form filling
│   │   │   │   └── element_detector.py # UI element detection
│   │   │   ├── vision/                # Computer vision components
│   │   │   │   ├── __init__.py
│   │   │   │   ├── ocr_processor.py   # OCR text recognition
│   │   │   │   └── element_classifier.py # UI element classification
│   │   │   ├── models/
│   │   │   │   ├── __init__.py
│   │   │   │   ├── ui_element.py      # UI element models
│   │   │   │   └── interaction.py     # Interaction result models
│   │   │   ├── routers/
│   │   │   │   ├── __init__.py
│   │   │   │   └── interactions.py    # UI interaction routes
│   │   │   ├── tests/
│   │   │   ├── Dockerfile
│   │   │   └── requirements.txt
│   │   │
│   │   ├── workflow-service/          # Workflow Management (Port 8007)
│   │   │   ├── __init__.py
│   │   │   ├── main.py
│   │   │   ├── models/
│   │   │   │   ├── __init__.py
│   │   │   │   ├── workflow.py        # Workflow definition models
│   │   │   │   └── execution.py       # Workflow execution models
│   │   │   ├── services/
│   │   │   │   ├── __init__.py
│   │   │   │   ├── workflow_service.py
│   │   │   │   └── execution_service.py
│   │   │   ├── templates/             # Workflow templates
│   │   │   │   ├── __init__.py
│   │   │   │   ├── contract_review.py # Contract review workflow
│   │   │   │   └── document_analysis.py # Document analysis workflow
│   │   │   ├── routers/
│   │   │   │   ├── __init__.py
│   │   │   │   ├── workflows.py       # Workflow management routes
│   │   │   │   └── executions.py      # Execution monitoring routes
│   │   │   ├── tests/
│   │   │   ├── Dockerfile
│   │   │   └── requirements.txt
│   │   │
│   │   ├── integration-service/       # Third-party Integrations (Port 8008)
│   │   │   ├── __init__.py
│   │   │   ├── main.py
│   │   │   ├── connectors/            # Third-party service connectors
│   │   │   │   ├── __init__.py
│   │   │   │   ├── legal_databases.py # Legal database APIs
│   │   │   │   ├── crm_systems.py     # CRM system integrations
│   │   │   │   └── document_management.py # Document management systems
│   │   │   ├── models/
│   │   │   │   ├── __init__.py
│   │   │   │   └── integration.py     # Integration configuration models
│   │   │   ├── services/
│   │   │   │   ├── __init__.py
│   │   │   │   └── integration_service.py
│   │   │   ├── routers/
│   │   │   │   ├── __init__.py
│   │   │   │   └── integrations.py    # Integration management routes
│   │   │   ├── tests/
│   │   │   ├── Dockerfile
│   │   │   └── requirements.txt
│   │   │
│   │   ├── notification-service/      # Notifications (Port 8009)
│   │   │   ├── __init__.py
│   │   │   ├── main.py
│   │   │   ├── providers/             # Notification providers
│   │   │   │   ├── __init__.py
│   │   │   │   ├── email_provider.py  # Email notifications
│   │   │   │   ├── sms_provider.py    # SMS notifications
│   │   │   │   └── websocket_provider.py # Real-time notifications
│   │   │   ├── models/
│   │   │   │   ├── __init__.py
│   │   │   │   └── notification.py    # Notification models
│   │   │   ├── services/
│   │   │   │   ├── __init__.py
│   │   │   │   └── notification_service.py
│   │   │   ├── routers/
│   │   │   │   ├── __init__.py
│   │   │   │   └── notifications.py   # Notification routes
│   │   │   ├── tests/
│   │   │   ├── Dockerfile
│   │   │   └── requirements.txt
│   │   │
│   │   └── audit-service/             # Audit & Compliance (Port 8010)
│   │       ├── __init__.py
│   │       ├── main.py
│   │       ├── models/
│   │       │   ├── __init__.py
│   │       │   ├── audit_log.py       # Audit log models
│   │       │   └── security_event.py  # Security event models
│   │       ├── services/
│   │       │   ├── __init__.py
│   │       │   ├── audit_service.py
│   │       │   └── compliance_service.py
│   │       ├── analyzers/             # Log analysis components
│   │       │   ├── __init__.py
│   │       │   ├── security_analyzer.py
│   │       │   └── compliance_checker.py
│   │       ├── routers/
│   │       │   ├── __init__.py
│   │       │   ├── audit.py           # Audit log routes
│   │       │   └── compliance.py      # Compliance reporting routes
│   │       ├── tests/
│   │       ├── Dockerfile
│   │       └── requirements.txt
│   │
│   ├── tests/                         # Integration tests
│   │   ├── __init__.py
│   │   ├── conftest.py                # Pytest configuration
│   │   ├── integration/               # Cross-service integration tests
│   │   │   ├── test_auth_flow.py
│   │   │   ├── test_document_pipeline.py
│   │   │   └── test_agent_workflows.py
│   │   └── performance/               # Performance tests
│   │       ├── test_api_performance.py
│   │       └── locustfile.py          # Load testing with Locust
│   │
│   └── alembic/                       # Database migrations
│       ├── alembic.ini                # Alembic configuration
│       ├── env.py                     # Migration environment
│       ├── script.py.mako             # Migration script template
│       └── versions/                  # Migration files
│           └── 001_initial_schema.py
│
├── frontend/                          # Next.js Web Application
│   ├── package.json                   # Node.js dependencies and scripts
│   ├── package-lock.json              # Locked dependency versions
│   ├── next.config.js                 # Next.js configuration
│   ├── tailwind.config.js             # Tailwind CSS configuration
│   ├── postcss.config.js              # PostCSS configuration
│   ├── tsconfig.json                  # TypeScript configuration
│   ├── .eslintrc.json                 # ESLint configuration
│   ├── .prettierrc                    # Prettier configuration
│   │
│   ├── public/                        # Static assets
│   │   ├── favicon.ico
│   │   ├── logo.svg
│   │   ├── manifest.json              # PWA manifest
│   │   └── icons/                     # PWA and app icons
│   │       ├── icon-192x192.png
│   │       └── icon-512x512.png
│   │
│   ├── src/                           # Source code
│   │   ├── app/                       # Next.js 14 App Router
│   │   │   ├── globals.css            # Global styles
│   │   │   ├── layout.tsx             # Root layout component
│   │   │   ├── page.tsx               # Home page
│   │   │   ├── loading.tsx            # Global loading UI
│   │   │   ├── error.tsx              # Global error UI
│   │   │   ├── not-found.tsx          # 404 page
│   │   │   │
│   │   │   ├── auth/                  # Authentication pages
│   │   │   │   ├── login/
│   │   │   │   │   └── page.tsx       # Login page
│   │   │   │   ├── register/
│   │   │   │   │   └── page.tsx       # Registration page
│   │   │   │   └── forgot-password/
│   │   │   │       └── page.tsx       # Password reset page
│   │   │   │
│   │   │   ├── dashboard/             # Main dashboard
│   │   │   │   ├── page.tsx           # Dashboard home
│   │   │   │   ├── layout.tsx         # Dashboard layout
│   │   │   │   └── loading.tsx        # Dashboard loading state
│   │   │   │
│   │   │   ├── documents/             # Document management
│   │   │   │   ├── page.tsx           # Document list
│   │   │   │   ├── upload/
│   │   │   │   │   └── page.tsx       # Document upload
│   │   │   │   └── [id]/              # Dynamic document routes
│   │   │   │       ├── page.tsx       # Document detail
│   │   │   │       ├── edit/
│   │   │   │       │   └── page.tsx   # Document edit
│   │   │   │       └── analysis/
│   │   │   │           └── page.tsx   # Document analysis results
│   │   │   │
│   │   │   ├── research/              # Legal research
│   │   │   │   ├── page.tsx           # Research interface
│   │   │   │   └── results/
│   │   │   │       └── page.tsx       # Research results
│   │   │   │
│   │   │   ├── agents/                # Agent management
│   │   │   │   ├── page.tsx           # Agent dashboard
│   │   │   │   ├── tasks/
│   │   │   │   │   └── page.tsx       # Agent tasks
│   │   │   │   └── workflows/
│   │   │   │       └── page.tsx       # Workflow management
│   │   │   │
│   │   │   ├── settings/              # Application settings
│   │   │   │   ├── page.tsx           # Settings home
│   │   │   │   ├── profile/
│   │   │   │   │   └── page.tsx       # User profile
│   │   │   │   ├── organization/
│   │   │   │   │   └── page.tsx       # Organization settings
│   │   │   │   └── security/
│   │   │   │       └── page.tsx       # Security settings
│   │   │   │
│   │   │   └── api/                   # API routes (if needed)
│   │   │       └── auth/
│   │   │           └── route.ts       # Authentication API route
│   │   │
│   │   ├── components/                # Reusable UI components
│   │   │   ├── ui/                    # Base UI components
│   │   │   │   ├── button.tsx         # Button component
│   │   │   │   ├── input.tsx          # Input component
│   │   │   │   ├── card.tsx           # Card component
│   │   │   │   ├── dialog.tsx         # Modal dialog component
│   │   │   │   ├── dropdown.tsx       # Dropdown component
│   │   │   │   ├── table.tsx          # Table component
│   │   │   │   ├── toast.tsx          # Toast notification component
│   │   │   │   └── loading.tsx        # Loading spinner component
│   │   │   │
│   │   │   ├── layout/                # Layout components
│   │   │   │   ├── header.tsx         # Main header
│   │   │   │   ├── sidebar.tsx        # Navigation sidebar
│   │   │   │   ├── footer.tsx         # Footer component
│   │   │   │   └── breadcrumbs.tsx    # Breadcrumb navigation
│   │   │   │
│   │   │   ├── auth/                  # Authentication components
│   │   │   │   ├── login-form.tsx     # Login form
│   │   │   │   ├── register-form.tsx  # Registration form
│   │   │   │   └── auth-guard.tsx     # Route protection component
│   │   │   │
│   │   │   ├── documents/             # Document-related components
│   │   │   │   ├── document-list.tsx  # Document listing
│   │   │   │   ├── document-card.tsx  # Document card component
│   │   │   │   ├── document-viewer.tsx # Document viewer
│   │   │   │   ├── upload-zone.tsx    # File upload area
│   │   │   │   └── analysis-results.tsx # Analysis results display
│   │   │   │
│   │   │   ├── research/              # Research components
│   │   │   │   ├── search-input.tsx   # Research query input
│   │   │   │   ├── search-results.tsx # Search results display
│   │   │   │   ├── citation-card.tsx  # Legal citation component
│   │   │   │   └── filters.tsx        # Search filters
│   │   │   │
│   │   │   ├── agents/                # Agent-related components
│   │   │   │   ├── agent-dashboard.tsx # Agent status dashboard
│   │   │   │   ├── task-list.tsx      # Agent task list
│   │   │   │   ├── workflow-builder.tsx # Workflow creation interface
│   │   │   │   └── approval-dialog.tsx # Agent approval interface
│   │   │   │
│   │   │   └── common/                # Common utility components
│   │   │       ├── error-boundary.tsx # Error boundary wrapper
│   │   │       ├── page-header.tsx    # Page header component
│   │   │       ├── data-table.tsx     # Reusable data table
│   │   │       └── status-badge.tsx   # Status indicator badge
│   │   │
│   │   ├── lib/                       # Utility libraries
│   │   │   ├── api.ts                 # API client configuration
│   │   │   ├── auth.ts                # Authentication utilities
│   │   │   ├── utils.ts               # General utility functions
│   │   │   ├── constants.ts           # Application constants
│   │   │   ├── validations.ts         # Form validation schemas
│   │   │   └── hooks/                 # Custom React hooks
│   │   │       ├── use-auth.ts        # Authentication hook
│   │   │       ├── use-documents.ts   # Document management hook
│   │   │       ├── use-research.ts    # Research functionality hook
│   │   │       ├── use-agents.ts      # Agent management hook
│   │   │       └── use-toast.ts       # Toast notification hook
│   │   │
│   │   ├── store/                     # State management (Zustand)
│   │   │   ├── auth-store.ts          # Authentication state
│   │   │   ├── document-store.ts      # Document management state
│   │   │   ├── research-store.ts      # Research state
│   │   │   ├── agent-store.ts         # Agent management state
│   │   │   └── ui-store.ts            # UI state (modals, notifications)
│   │   │
│   │   ├── types/                     # TypeScript type definitions
│   │   │   ├── auth.ts                # Authentication types
│   │   │   ├── user.ts                # User and organization types
│   │   │   ├── document.ts            # Document-related types
│   │   │   ├── research.ts            # Research-related types
│   │   │   ├── agent.ts               # Agent and workflow types
│   │   │   ├── api.ts                 # API response types
│   │   │   └── common.ts              # Common utility types
│   │   │
│   │   └── styles/                    # Additional styles
│   │       ├── globals.css            # Global CSS styles
│   │       ├── components.css         # Component-specific styles
│   │       └── themes/                # Theme configurations
│   │           ├── light.css          # Light theme
│   │           └── dark.css           # Dark theme
│   │
│   └── tests/                         # Frontend tests
│       ├── __tests__/                 # Jest tests
│       │   ├── components/            # Component tests
│       │   ├── pages/                 # Page tests
│       │   └── utils/                 # Utility function tests
│       ├── e2e/                       # End-to-end tests
│       │   ├── auth.spec.ts           # Authentication E2E tests
│       │   ├── documents.spec.ts      # Document management E2E tests
│       │   └── research.spec.ts       # Research functionality E2E tests
│       ├── jest.config.js             # Jest configuration
│       ├── jest.setup.js              # Jest setup file
│       └── playwright.config.ts       # Playwright E2E test configuration
│
├── shared/                            # Shared libraries and utilities
│   ├── __init__.py
│   ├── common/                        # Common utilities
│   │   ├── __init__.py
│   │   ├── database/                  # Database utilities
│   │   │   ├── __init__.py
│   │   │   ├── client.py              # Database client
│   │   │   ├── connection.py          # Connection management
│   │   │   └── migrations.py          # Migration utilities
│   │   ├── auth/                      # Authentication utilities
│   │   │   ├── __init__.py
│   │   │   ├── jwt_handler.py         # JWT token handling
│   │   │   ├── password.py            # Password hashing utilities
│   │   │   └── permissions.py         # Permission checking
│   │   ├── security/                  # Security utilities
│   │   │   ├── __init__.py
│   │   │   ├── encryption.py          # Data encryption utilities
│   │   │   ├── audit.py               # Audit logging utilities
│   │   │   └── compliance.py          # Compliance checking utilities
│   │   ├── storage/                   # Storage utilities
│   │   │   ├── __init__.py
│   │   │   ├── file_storage.py        # File storage abstraction
│   │   │   └── cloud_storage.py       # Cloud storage utilities
│   │   ├── ai/                        # AI/ML utilities
│   │   │   ├── __init__.py
│   │   │   ├── embeddings.py          # Embedding generation utilities
│   │   │   ├── models.py              # AI model management
│   │   │   └── prompts.py             # Prompt templates
│   │   ├── monitoring/                # Monitoring utilities
│   │   │   ├── __init__.py
│   │   │   ├── metrics.py             # Metrics collection
│   │   │   ├── logging.py             # Structured logging
│   │   │   └── health_checks.py       # Health check utilities
│   │   └── utils/                     # General utilities
│   │       ├── __init__.py
│   │       ├── datetime.py            # Date/time utilities
│   │       ├── validation.py          # Data validation utilities
│   │       ├── serialization.py       # Data serialization utilities
│   │       └── text_processing.py     # Text processing utilities
│   │
│   ├── events/                        # Event schemas and handling
│   │   ├── __init__.py
│   │   ├── schemas/                   # Event schema definitions
│   │   │   ├── __init__.py
│   │   │   ├── document_events.py     # Document-related events
│   │   │   ├── user_events.py         # User-related events
│   │   │   ├── agent_events.py        # Agent-related events
│   │   │   └── system_events.py       # System-level events
│   │   ├── handlers/                  # Event handlers
│   │   │   ├── __init__.py
│   │   │   ├── document_handlers.py   # Document event handlers
│   │   │   ├── user_handlers.py       # User event handlers
│   │   │   └── agent_handlers.py      # Agent event handlers
│   │   └── bus/                       # Event bus implementation
│   │       ├── __init__.py
│   │       ├── kafka_bus.py           # Kafka event bus
│   │       ├── redis_bus.py           # Redis event bus
│   │       └── memory_bus.py          # In-memory event bus (testing)
│   │
│   └── models/                        # Shared data models
│       ├── __init__.py
│       ├── base.py                    # Base model classes
│       ├── user.py                    # User-related models
│       ├── document.py                # Document-related models
│       ├── agent.py                   # Agent-related models
│       └── events.py                  # Event model definitions
│
├── infrastructure/                    # Infrastructure as Code
│   ├── docker/                        # Docker configurations
│   │   ├── Dockerfile.gateway         # Gateway service Dockerfile
│   │   ├── Dockerfile.backend         # Generic backend service Dockerfile
│   │   ├── Dockerfile.frontend        # Frontend Dockerfile
│   │   ├── docker-compose.prod.yml    # Production Docker Compose
│   │   └── nginx/                     # Nginx configuration
│   │       ├── nginx.conf             # Nginx main configuration
│   │       └── sites/                 # Site-specific configurations
│   │           ├── api.conf           # API gateway configuration
│   │           └── frontend.conf      # Frontend configuration
│   │
│   ├── terraform/                     # Terraform Infrastructure as Code
│   │   ├── main.tf                    # Main Terraform configuration
│   │   ├── variables.tf               # Variable definitions
│   │   ├── outputs.tf                 # Output definitions
│   │   ├── versions.tf                # Provider version constraints
│   │   ├── modules/                   # Terraform modules
│   │   │   ├── gcp/                   # Google Cloud Platform modules
│   │   │   │   ├── compute/           # Compute Engine resources
│   │   │   │   ├── storage/           # Cloud Storage resources
│   │   │   │   ├── database/          # Cloud SQL resources
│   │   │   │   └── kubernetes/        # GKE cluster resources
│   │   │   ├── networking/            # Networking modules
│   │   │   │   ├── vpc.tf             # VPC configuration
│   │   │   │   ├── subnets.tf         # Subnet configuration
│   │   │   │   └── firewall.tf        # Firewall rules
│   │   │   └── security/              # Security modules
│   │   │       ├── iam.tf             # IAM configurations
│   │   │       └── secrets.tf         # Secret management
│   │   ├── environments/              # Environment-specific configurations
│   │   │   ├── development/
│   │   │   │   ├── main.tf
│   │   │   │   └── terraform.tfvars
│   │   │   ├── staging/
│   │   │   │   ├── main.tf
│   │   │   │   └── terraform.tfvars
│   │   │   └── production/
│   │   │       ├── main.tf
│   │   │       └── terraform.tfvars
│   │   └── scripts/                   # Terraform helper scripts
│   │       ├── deploy.sh              # Deployment script
│   │       └── destroy.sh             # Cleanup script
│   │
│   ├── kubernetes/                    # Kubernetes manifests
│   │   ├── namespaces/                # Namespace definitions
│   │   │   ├── development.yaml
│   │   │   ├── staging.yaml
│   │   │   └── production.yaml
│   │   ├── services/                  # Service manifests
│   │   │   ├── gateway-service.yaml   # Gateway service K8s manifest
│   │   │   ├── user-service.yaml      # User management service
│   │   │   ├── document-service.yaml  # Document service
│   │   │   └── ai-analysis-service.yaml # AI analysis service
│   │   ├── deployments/               # Deployment manifests
│   │   │   ├── gateway-deployment.yaml
│   │   │   ├── user-deployment.yaml
│   │   │   ├── document-deployment.yaml
│   │   │   └── ai-analysis-deployment.yaml
│   │   ├── configmaps/                # Configuration maps
│   │   │   ├── app-config.yaml        # Application configuration
│   │   │   └── nginx-config.yaml      # Nginx configuration
│   │   ├── secrets/                   # Secret manifests
│   │   │   ├── database-secrets.yaml  # Database credentials
│   │   │   ├── api-keys.yaml          # API key secrets
│   │   │   └── tls-secrets.yaml       # TLS certificates
│   │   ├── ingress/                   # Ingress configurations
│   │   │   ├── api-ingress.yaml       # API ingress
│   │   │   └── frontend-ingress.yaml  # Frontend ingress
│   │   ├── monitoring/                # Monitoring configurations
│   │   │   ├── prometheus.yaml        # Prometheus configuration
│   │   │   ├── grafana.yaml           # Grafana configuration
│   │   │   └── alertmanager.yaml      # Alert manager configuration
│   │   └── istio/                     # Istio service mesh configurations
│   │       ├── virtual-services.yaml  # Virtual service definitions
│   │       ├── destination-rules.yaml # Destination rules
│   │       └── gateways.yaml          # Istio gateways
│   │
│   ├── helm/                          # Helm charts
│   │   ├── jurisight/                 # Main application Helm chart
│   │   │   ├── Chart.yaml             # Chart metadata
│   │   │   ├── values.yaml            # Default values
│   │   │   ├── values-dev.yaml        # Development values
│   │   │   ├── values-prod.yaml       # Production values
│   │   │   └── templates/             # Kubernetes template files
│   │   │       ├── deployment.yaml    # Deployment template
│   │   │       ├── service.yaml       # Service template
│   │   │       ├── ingress.yaml       # Ingress template
│   │   │       ├── configmap.yaml     # ConfigMap template
│   │   │       └── secrets.yaml       # Secret template
│   │   └── dependencies/              # Third-party Helm charts
│   │       ├── postgresql/            # PostgreSQL chart
│   │       ├── redis/                 # Redis chart
│   │       └── kafka/                 # Kafka chart
│   │
│   └── monitoring/                    # Monitoring configurations
│       ├── prometheus/                # Prometheus configuration
│       │   ├── prometheus.yml         # Main Prometheus config
│       │   ├── rules/                 # Alerting rules
│       │   │   ├── application.yml    # Application-specific rules
│       │   │   └── infrastructure.yml # Infrastructure rules
│       │   └── targets/               # Scraping targets
│       │       └── services.yml       # Service discovery targets
│       ├── grafana/                   # Grafana configuration
│       │   ├── datasources/           # Data source configurations
│       │   │   └── prometheus.yml     # Prometheus datasource
│       │   └── dashboards/            # Dashboard definitions
│       │       ├── api-dashboard.json # API metrics dashboard
│       │       ├── business-dashboard.json # Business metrics dashboard
│       │       └── infrastructure-dashboard.json # Infrastructure dashboard
│       ├── alertmanager/              # Alert manager configuration
│       │   ├── alertmanager.yml       # Main configuration
│       │   └── templates/             # Alert templates
│       │       ├── email.tmpl         # Email alert template
│       │       └── slack.tmpl         # Slack alert template
│       └── jaeger/                    # Distributed tracing
│           └── jaeger-config.yml      # Jaeger configuration
│
├── scripts/                           # Utility and automation scripts
│   ├── setup.sh                       # Development environment setup
│   ├── init_db.sql                    # Database initialization script
│   ├── backup.sh                      # Database backup script
│   ├── restore.sh                     # Database restore script
│   ├── deploy.sh                      # Deployment automation script
│   ├── test.sh                        # Test execution script
│   ├── lint.sh                        # Code quality check script
│   ├── build.sh                       # Build automation script
│   ├── migration/                     # Database migration scripts
│   │   ├── create_migration.py        # Create new migration
│   │   ├── run_migrations.py          # Execute migrations
│   │   └── rollback.py                # Rollback migrations
│   ├── data/                          # Data management scripts
│   │   ├── seed_dev_data.py           # Development data seeding
│   │   ├── export_data.py             # Data export utility
│   │   └── import_data.py             # Data import utility
│   ├── monitoring/                    # Monitoring scripts
│   │   ├── health_check.py            # Service health monitoring
│   │   ├── performance_test.py        # Performance testing
│   │   └── log_analyzer.py            # Log analysis utility
│   └── security/                      # Security scripts
│       ├── audit_security.py          # Security audit script
│       ├── update_secrets.py          # Secret rotation script
│       └── compliance_check.py        # Compliance verification
│
└── storage/                           # Local development storage
    ├── documents/                     # Uploaded documents (development)
    ├── temp/                          # Temporary files
    ├── logs/                          # Application logs
    │   ├── application.log            # Main application log
    │   ├── error.log                  # Error logs
    │   ├── access.log                 # Access logs
    │   └── audit.log                  # Audit logs
    └── backups/                       # Local backups
        ├── database/                  # Database backups
        └── files/                     # File backups
```

## Service Port Mapping

| Service | Port | Purpose |
|---------|------|---------|
| API Gateway | 8000 | Main API entry point, routing, authentication |
| User Management | 8001 | User authentication, profiles, organizations |
| Document Service | 8002 | Document CRUD, storage, metadata management |
| AI Analysis | 8003 | Document processing, text extraction, analysis |
| Legal Research | 8004 | RAG-powered legal research, vector search |
| Agent Orchestration | 8005 | Agent lifecycle management, task coordination |
| UI Interaction | 8006 | Screen automation, form filling, web interaction |
| Workflow Management | 8007 | Task and workflow automation |
| Integration Service | 8008 | Third-party API connections |
| Notification Service | 8009 | Real-time notifications, alerts |
| Audit Service | 8010 | Compliance logging, security auditing |

## Database Schema Organization

| Schema | Purpose | Tables |
|--------|---------|--------|
| `core` | Users, organizations, basic entities | users, organizations, roles, permissions |
| `documents` | Document metadata and analyses | documents, document_analyses, document_embeddings |
| `agents` | Agent tasks and workflows | agent_tasks, workflows, workflow_executions |
| `audit` | Audit logs and compliance tracking | audit_logs, security_events |

## Technology Stack Summary

### Backend
- **Framework:** FastAPI (Python 3.11+)
- **Database:** PostgreSQL 15+ with pgvector
- **Cache:** Redis 7+
- **Message Queue:** Apache Kafka
- **Vector Database:** Pinecone (production), Chroma (development)
- **AI/ML:** OpenAI GPT-4, LangChain, Sentence Transformers
- **Authentication:** JWT with bcrypt password hashing
- **API Documentation:** OpenAPI/Swagger

### Frontend
- **Framework:** Next.js 14+ with App Router
- **Language:** TypeScript 5+
- **Styling:** Tailwind CSS
- **State Management:** Zustand + React Query
- **Forms:** React Hook Form + Zod validation
- **Icons:** Lucide React
- **HTTP Client:** Axios

### Infrastructure
- **Containerization:** Docker + Docker Compose
- **Orchestration:** Kubernetes (GKE)
- **Cloud Platform:** Google Cloud Platform
- **Infrastructure as Code:** Terraform
- **Service Mesh:** Istio
- **Monitoring:** Prometheus + Grafana
- **Logging:** ELK Stack (Elasticsearch, Logstash, Kibana)
- **CI/CD:** GitHub Actions

### Development Tools
- **Code Quality:** Black, Flake8, MyPy, ESLint, Prettier
- **Testing:** Pytest, Jest, Playwright
- **API Testing:** OpenAPI, Postman/Insomnia
- **Database Migrations:** Alembic
- **Version Control:** Git with GitHub

## Development Workflow

1. **Development Environment:** Docker Compose with local services
2. **Code Organization:** Microservices with shared libraries
3. **API Design:** OpenAPI-first with automatic documentation
4. **Database Management:** Schema-based organization with migrations
5. **Frontend Architecture:** Component-based with TypeScript
6. **State Management:** Centralized with Zustand stores
7. **Testing Strategy:** Unit, integration, and E2E tests
8. **Deployment:** Containerized services with Kubernetes
9. **Monitoring:** Comprehensive observability with metrics and logs
10. **Security:** Zero-trust architecture with comprehensive auditing

---

**Document Version:** 1.0  
**Last Updated:** August 8, 2025  
**Maintained By:** Development Team
