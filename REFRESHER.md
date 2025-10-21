# Build Strategy Refresher

## Why Two Builds?

### Problem
The app needs to work in **two different environments**:
1. **GitHub Pages** (http://) - Can fetch JSON files at runtime
2. **Local Offline** (file://) - Cannot fetch files due to browser security (CORS)

### Solution: Dual-Mode Design

The app **automatically detects** which environment it's running in:

```typescript
// From environment-context.ts
const protocol = window.location.protocol
const hasEmbeddedData = !!window.__EMBEDDED_DATA__

if (protocol === 'file:' || hasEmbeddedData) {
  mode = 'file-embedded'  // Use embedded data
} else {
  mode = 'http-server'     // Fetch data at runtime
}
```

## The Code vs The Data

### What's in BOTH builds (index.html AND local-3.1.0.html):
```javascript
// This is compiled app code that CHECKS for embedded data
if (window.__EMBEDDED_DATA__) {
  // Use embedded data
} else {
  // Fetch from server
}
```
**↑ This is just the detection logic (part of your app code)**

### What's ONLY in local-3.1.0.html:
```html
<script>
window.__EMBEDDED_DATA__ = {
  "1-bit-input-prompts-pixel-16": { /* ...10MB of data... */ },
  "alien-ufo-pack": { /* ... */ }
  /* 248 more collections */
}
</script>
```
**↑ This is the actual 10MB of embedded data**

## File Sizes Explained

| File | Size | Why? |
|------|------|------|
| `index.html` | 1.9MB | App code + detection logic only |
| `local/local-3.1.0.html` | 9.6MB | App code + **10MB embedded data** |

## Builds

### `npm run build:gh-pages` → index.html
- ✅ App code with detection logic
- ❌ NO embedded data
- → Fetches `public/kenney-assets-3.1.0.json` at runtime
- → Works on GitHub Pages (https://username.github.io/repo/)

### `npm run build:local-viewer` → local/local-3.1.0.html
- ✅ App code with detection logic
- ✅ **10MB embedded data injected into HTML**
- → Works when opened directly from filesystem (file:///)
- → 100% offline, no network required

## Why This Matters

**GitHub Pages:**
- Small HTML file (fast initial load)
- Downloads JSON separately (can be cached)
- Total: ~2MB HTML + 11MB JSON = 13MB (but parallelized)

**Local Viewer:**
- Single 9.6MB file
- No network requests
- Can be emailed, put on USB, opened anywhere

## The "WPF/Desktop Compat" Confusion

There's no WPF here! This is pure web tech.

The **file:// protocol detection** is for:
- Opening HTML files directly from disk (double-click)
- Running in Electron apps
- Working offline
- Not being blocked by CORS

It's NOT about:
- Windows desktop apps
- .NET/WPF
- Native applications

It's just: **"Can I fetch JSON files? No? Then data must be embedded."**
