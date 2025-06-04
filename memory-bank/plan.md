# Plan for Kenney Asset Viewer

## Approach

Building a TypeScript/React asset viewer that generates data structures from Kenney asset directories and provides a comprehensive browsing experience.

## Technology Stack

- **Frontend**: TypeScript, React, Vite
- **UI Components**: Ant Design (antd)
- **Data Processing**: Node.js scripts for file crawling
- **Build Tool**: Vite
- **Styling**: Box-shadow enhancements for depth, comprehensive antd components

## System Architecture

### Critical Separation Rule ⚠️

**NEVER mix client scripts and web source files**
- **Client Scripts**: Node.js scripts in `scripts/` directory (file system access, data generation)
- **Web Source Files**: Browser code in `src/` directory (React components, web APIs)
- These must remain completely separate - no shared utilities between them
- Use different file structures and avoid cross-contamination

### Critical Fix Applied ✅

**Issue Discovered**: `src/library/file-crawler.ts` was incorrectly using Node.js `fs` APIs in browser-intended code
**Resolution**: 
- Moved filesystem crawler to `scripts/file-crawler.ts` where it belongs
- Cleaned up `src/library/types.ts` to only contain web-compatible interfaces
- Removed Node.js specific interfaces from browser code
- Ensured complete separation between server-side and client-side functionality

### Phase 1: Data Structure Generation

- File crawler to traverse Kenney asset directories (scripts/ directory only)
- Generate data structures representing the folder/file tree
- Use `./Kenney Game Assets All-in-1 3.0.0/` as test folder (read-only)
- Create npm run commands for client-side execution

### Phase 2: Browsing Experience

- React/TypeScript application using antd components (src/ directory only)
- Searchable and indexable data structure
- Features:
  - Asset Search with filters
  - Preview/zoom functionality for images
  - Asset viewer with multiple viewing modes
- Deployment via index.html bundle approach

## Framework

The application will follow a modular architecture:

1. **Data Layer**: File system crawler and data structure generator
2. **UI Layer**: React components with antd styling
3. **Search Layer**: Optimized search and filtering system
4. **Preview Layer**: Image viewing and zooming capabilities

## Current Status

Project is in initial setup phase. Spec has been defined and memory bank is being established.

## Next Steps

1. Set up project structure with Vite + React + TypeScript
2. Implement file crawler for Phase 1
3. Design data structures for asset representation
4. Create npm scripts for data generation
5. Begin React UI development with antd components
