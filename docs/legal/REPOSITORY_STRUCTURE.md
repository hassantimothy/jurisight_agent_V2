# Jurisight Repository Structure & Setup Guide

This document describes the **recommended repository structure**, **development workflow**, and **desktop integration strategy** for the Jurisight Legal AI Assistant.

It is designed for a **solo developer now**, but structured to **scale** to a full team later.

---

## 1. Overview

Jurisight is a **Legal AI Assistant** with:
- **Backend**: FastAPI-based modular services
- **Desktop App**: Electron-based (Joplin fork) for agentic document handling
- **Web App** *(optional)*: Next.js frontend
- **Documentation**: Technical and user guides

We will **start as a monorepo** for simplicity and switch to a multi-repo setup when the team grows.

---

## 2. Why Monorepo First?

### Benefits for Solo Development
- **One clone, one setup** — run backend & desktop from the same repo.
- **Shared `.env`** — same config for both projects.
- **Single CI/CD pipeline** — easier automation.
- **Easier refactoring** — shared libraries in one place.

### Scalability
When the project grows:
- We can **split** the monorepo into separate repos while keeping Git history (`git filter-repo` or `git subtree split`).
- Each service/app will then have independent CI/CD.

---

## 3. Recommended Structure

```plaintext
jurisight/
├── backend/                  # FastAPI backend services
│   ├── gateway-service/       # Entry point, API gateway
│   ├── user-management-service/
│   ├── document-service/
│   └── shared/                # Common utilities, models
│
├── desktop-app/               # Joplin fork for desktop agent
│   ├── electron/               # Main process code
│   ├── renderer/               # React-based UI
│   └── preload/                 # Secure IPC bridge
│
├── web/                        # Optional Next.js web app
│   └── src/
│
├── docs/                       # Documentation & guides
│   ├── architecture.md
│   ├── setup-guide.md
│   └── api-reference.md
│
├── docker-compose.yml          # Local dev stack runner
└── PROJECT_STRUCTURE.md        # High-level explanation of repo layout
```

---

## 4. Desktop App Strategy (Joplin Fork)

### Why Joplin?
- **MIT License** ✅ — can be forked and rebranded
- **Proven Architecture** — Electron + React + TypeScript + SQLite
- **Document Management** — already handles file import/export
- **Local Database** — SQLite for embeddings & metadata
- **Multi-platform** — Windows, macOS, Linux support

### Adaptation Plan
1. **Fork Joplin** into `desktop-app/`
2. **Rebrand** — change app name, icons, branding
3. **Replace Features**:
   - Markdown editor → AI-assisted legal document viewer
   - Sync features → FastAPI RAG search integration
   - Note tagging → Legal document categorization
4. **Add Agent Mode** — screen automation in Electron main process

### Key Modifications
```typescript
// desktop-app/electron/main.ts
class JurisightAgent {
  // Screen capture & OCR
  // Form automation
  // RAG search integration
  // Document analysis
}
```

---

## 5. Development Workflow

### Initial Setup
```bash
# Clone the repo
git clone <your-jurisight-repo>
cd jurisight

# Setup backend
cd backend
python -m venv venv
source venv/bin/activate  # Linux/Mac
pip install -r requirements.txt

# Setup desktop app (after Joplin fork)
cd ../desktop-app
npm install
npm run dev

# Run everything with Docker (optional)
docker-compose up
```

### Daily Development
```bash
# Backend development
cd backend
source venv/bin/activate
uvicorn gateway-service.main:app --reload --port 8001

# Desktop development
cd desktop-app
npm run dev  # Hot reload Electron app

# Full stack testing
docker-compose up
```

---

## 6. Git Strategy

### Monorepo Workflow
```bash
# Feature development
git checkout -b feature/legal-document-parser
# Work on both backend & desktop
git add backend/ desktop-app/
git commit -m "Add legal document parsing to both backend and desktop"

# Release process
git tag v1.0.0
git push origin v1.0.0
```

### Future Multi-repo Migration
```bash
# When ready to split (preserves history)
git subtree split --prefix=backend -b backend-only
git subtree split --prefix=desktop-app -b desktop-only

# Create separate repos
git clone --branch backend-only jurisight jurisight-backend
git clone --branch desktop-only jurisight jurisight-desktop
```

---

## 7. Integration Points

### Backend ↔ Desktop Communication
```typescript
// desktop-app/src/api/backend.ts
const API_BASE = process.env.JURISIGHT_API_URL || 'http://localhost:8001';

export class BackendAPI {
  async searchDocuments(query: string) {
    return await fetch(`${API_BASE}/search`, {
      method: 'POST',
      body: JSON.stringify({ query }),
    });
  }
  
  async analyzeDocument(file: File) {
    const formData = new FormData();
    formData.append('file', file);
    return await fetch(`${API_BASE}/analyze`, {
      method: 'POST',
      body: formData,
    });
  }
}
```

### Shared Configuration
```bash
# .env (shared by both backend and desktop)
JURISIGHT_API_URL=http://localhost:8001
JURISIGHT_DB_URL=sqlite:///jurisight.db
OPENAI_API_KEY=your_key_here
PINECONE_API_KEY=your_key_here
```

---

## 8. CI/CD Pipeline

### GitHub Actions (Monorepo)
```yaml
# .github/workflows/main.yml
name: Jurisight CI/CD

on: [push, pull_request]

jobs:
  backend-tests:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Test Backend
        run: |
          cd backend
          pip install -r requirements.txt
          pytest

  desktop-build:
    runs-on: ${{ matrix.os }}
    strategy:
      matrix:
        os: [ubuntu-latest, windows-latest, macos-latest]
    steps:
      - uses: actions/checkout@v3
      - name: Build Desktop App
        run: |
          cd desktop-app
          npm install
          npm run build
          npm run dist
```

---

## 9. Deployment Strategy

### Backend Deployment
- **Development**: Local Docker containers
- **Production**: Cloud services (AWS ECS, Google Cloud Run)
- **Database**: PostgreSQL for production, SQLite for local dev

### Desktop App Distribution
- **Windows**: NSIS installer (`.exe`)
- **macOS**: DMG package (`.dmg`)
- **Linux**: AppImage or deb package
- **Auto-updates**: Built-in Electron updater

---

## 10. Migration Timeline

### Phase 1: Monorepo Setup (Current)
- ✅ Fork Joplin into `desktop-app/`
- ✅ Integrate with existing FastAPI backend
- ✅ Basic rebranding and customization
- ✅ Local development workflow

### Phase 2: Feature Development
- 📝 Legal document parsing
- 📝 RAG search integration
- 📝 Agent mode for screen automation
- 📝 User authentication flow

### Phase 3: Production Ready
- 📝 CI/CD pipeline
- 📝 Auto-update mechanism
- 📝 Production deployment
- 📝 User documentation

### Phase 4: Scale & Split (Future)
- 📝 Multi-repo migration
- 📝 Team collaboration workflows
- 📝 Independent service CI/CD
- 📝 Microservice architecture

---

## 11. Key Benefits of This Approach

### Technical Benefits
- **Rapid prototyping** — leverage Joplin's mature codebase
- **Cross-platform** — Windows, macOS, Linux support out of the box
- **Local-first** — SQLite database for offline functionality
- **Extensible** — plugin architecture for custom features

### Business Benefits
- **Faster time-to-market** — don't reinvent document management
- **Professional UI** — polished interface from day one
- **Scalable architecture** — can grow with user base
- **Cost-effective** — open source foundation

### Legal Industry Benefits
- **Document security** — local storage, encrypted database
- **Offline capability** — work without internet connection
- **Professional appearance** — enterprise-grade desktop app
- **Integration ready** — APIs for future law firm tool integration

---

## 12. Next Steps

1. **Clone Joplin** into `desktop-app/` directory
2. **Initial rebranding** — app name, icons, package.json
3. **Backend integration** — connect to FastAPI services
4. **Core feature development** — legal document features
5. **Testing & packaging** — cross-platform builds

This structure gives you the **flexibility of a monorepo** during development while **preserving the option** to split into multiple repositories as the project scales.
