# Kenney Asset Viewer

A modern web-based asset browser for [Kenney Game Assets](https://kenney.nl/assets) collections, built with TypeScript, React, and Ant Design.

## Overview

The Kenney Asset Viewer provides an intuitive interface to browse, search, and preview assets from Kenney's game asset collections. Features include asset search with filters, zoomable image previews, and an optimized browsing experience for game developers.

## Current Status

🚧 **Beta / Testing Phase** 🚧

The application is currently in active development and testing. We are perfecting the release distribution system that will generate self-contained HTML bundles for different Kenney asset collection versions.

## Technology Stack

- **Frontend**: React + TypeScript + Vite
- **UI Components**: Ant Design (antd)
- **Build System**: Vite
- **Asset Processing**: Node.js scripts
- **Target Output**: Single HTML bundle with embedded assets

## Preview

### Application Demo
<img src="./app-images/kenney-viewer-03.gif" alt="Kenney Asset Viewer Demo" width="45%"> <img src="./app-images/kenney-viewer-04.gif" alt="Kenney Asset Viewer Advanced Features" width="45%">

### Screenshots

#### Home Page
[<img src="./preview-images/home-page.png" width="300" alt="Kenney Asset Viewer Home Page">](./preview-images/home-page.png)

#### Asset Browser
[<img src="./preview-images/asset-browser.png" width="300" alt="Asset Browser Interface">](./preview-images/asset-browser.png)

#### Single Asset View
[<img src="./preview-images/single-asset.png" width="300" alt="Single Asset Detail View">](./preview-images/single-asset.png)

#### Asset Sample Image View
[<img src="./preview-images/asset-sample-image-view.png" width="300" alt="Asset Sample Image Viewer">](./preview-images/asset-sample-image-view.png)

## Features

- 🔍 **Asset Search** - Find assets quickly with intelligent search
- 🏷️ **Smart Filtering** - Filter by asset type, category, and more
- 🔍 **Zoomable Previews** - Inspect assets with built-in zoom functionality
- 📁 **Directory Explorer** - Browse asset collections by folder structure
- 📱 **Responsive Design** - Works seamlessly across devices

## Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Run asset crawler
npm run crawl
```

## Release Goal

The final output will be version-specific `kenney-viewer.html` files that serve as self-contained asset browsers for different Kenney asset collection releases, requiring no external dependencies or server setup.

## License

This project is open source. See [LICENSE](LICENSE) for details.

---

*Note: This viewer is designed specifically for Kenney Game Assets collections and is not affiliated with Kenney directly.* 