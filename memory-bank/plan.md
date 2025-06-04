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

### Phase 1: Data Structure Generation

- File crawler to traverse Kenney asset directories
- Generate data structures representing the folder/file tree
- Use `./Kenney Game Assets All-in-1 3.0.0/` as test folder (read-only)
- Create npm run commands for client-side execution

### Phase 2: Browsing Experience

- React/TypeScript application using antd components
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
