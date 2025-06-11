# Three.js 3D Thumbnails and Previews Reference

## Overview
This document contains research and best practices for rendering 3D models as thumbnails and previews using Three.js, covering camera setup, lighting, materials, file loading, and performance optimization.

## File Format Recommendations

### GLB vs GLTF vs OBJ
- **GLB (preferred)**: Binary format, single file, significantly smaller size, contains models, animations, geometries, materials, lights, cameras, or entire scenes
- **GLTF**: Uncompressed, human-readable, useful for debugging
- **OBJ**: Legacy format - doesn't support hierarchies, modern materials, shaders, lights/cameras, or geometry groups. Avoid for modern applications.

**Recommendation**: Use GLB for production, GLTF for debugging. Avoid OBJ unless legacy support is required.

## Camera Setup for Thumbnails

### Perspective Camera
```javascript
const camera = new THREE.PerspectiveCamera(
  75,                           // Field of view (vertical amplitude angle in degrees)
  sizes.width / sizes.height,   // Aspect ratio
  1,                           // Near clipping plane
  100                          // Far clipping plane
);
```

**Key Parameters:**
- **Field of view**: Controls zoom level and perspective distortion
- **Aspect ratio**: Match your render canvas to prevent distortion
- **Near/Far**: Set as tight as possible for better performance and depth precision

### Orthographic Camera
```javascript
const camera = new THREE.OrthographicCamera(
  width / -2,  // Left frustum plane
  width / 2,   // Right frustum plane
  height / 2,  // Top frustum plane
  height / -2, // Bottom frustum plane
  near,        // Near clipping plane
  far          // Far clipping plane
);
```

**Best Practices:**
- **For thumbnails**: Orthographic cameras prevent perspective distortion and maintain consistent object sizing
- **For realistic previews**: Perspective cameras provide natural 3D appearance
- **Positioning**: For orthographic cameras, use `zoom` property instead of moving camera forward/backward
- **Aspect ratio**: Match frustum dimensions to canvas aspect ratio to prevent distortion

## Lighting Setup

### Ambient Lighting
```javascript
// Basic ambient light
const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);

// Hemisphere light (recommended for performance)
const hemisphereLight = new THREE.HemisphereLight(
  0xffffff, // Sky color
  0x444444, // Ground color
  0.6       // Intensity
);
```

**Performance Notes:**
- Ambient lights are computationally cheap
- HemisphereLight provides better results than AmbientLight for minimal cost
- Suitable for low-power devices

### Directional Lighting
```javascript
const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
directionalLight.position.set(5, 5, 5);
directionalLight.target.position.set(0, 0, 0);
```

**Characteristics:**
- Simulates sun/distant light source
- Light rays don't fade with distance
- Can cast shadows (expensive)
- Requires target positioning

### Point and Spot Lights
```javascript
// Point light
const pointLight = new THREE.PointLight(0xffffff, 1, 100);

// Spot light
const spotLight = new THREE.SpotLight(0xffffff, 1);
spotLight.angle = Math.PI / 4; // Cone angle in radians
spotLight.target.position.set(0, 0, 0);
```

### Image-Based Lighting (IBL)
```javascript
// Environment map setup
const loader = new THREE.CubeTextureLoader();
const envMap = loader.load([
  'px.jpg', 'nx.jpg', 'py.jpg', 'ny.jpg', 'pz.jpg', 'nz.jpg'
]);
scene.environment = envMap;

// For materials
material.envMap = envMap;
material.envMapIntensity = 1.0;
```

**Benefits:**
- Pre-calculated lighting information stored in textures
- Essential for realistic PBR materials
- Formats: cube maps and equirectangular maps

### Performance Considerations
- **Limit lights**: Each additional light hurts performance
- **Shadows**: Only enable for 1-2 lights maximum, especially on mobile
- **Shadow casting**: Only directional lights can cast shadows
- **Recommended setup**: Hemisphere + 1 directional light with shadows

## Materials and PBR

### MeshStandardMaterial (Recommended)
```javascript
const material = new THREE.MeshStandardMaterial({
  color: 0xffffff,
  metalness: 0.0,      // 0 = non-metal, 1 = metal
  roughness: 0.5,      // 0 = mirror, 1 = completely rough
  envMap: envMap,      // Essential for realistic rendering
  envMapIntensity: 1.0
});
```

**Properties:**
- Uses Metallic-Roughness PBR workflow
- Physically accurate light interaction
- Higher computational cost than basic materials
- Requires lighting in scene

### MeshPhysicalMaterial (Advanced)
```javascript
const material = new THREE.MeshPhysicalMaterial({
  color: 0xffffff,
  metalness: 0.0,
  roughness: 0.5,
  clearcoat: 0.0,      // Additional clear coating layer
  transmission: 0.0,    // Glass-like transparency
  thickness: 1.0,       // For transmission effects
  envMap: envMap
});
```

**Features:**
- Extension of MeshStandardMaterial
- Additional effects: clearcoat, transmission, subsurface scattering
- Higher performance cost
- Most effects disabled by default

### Essential Requirements
- **Environment map**: Always specify for realistic results, especially metals
- **Lighting**: PBR materials require light sources in the scene
- **Texture types**: 
  - Base color/diffuse maps
  - Normal maps for surface details
  - Roughness maps (grayscale)
  - Metallic maps
  - Ambient occlusion maps

### Performance Materials
```javascript
// For matte objects (faster alternative)
const lambertMaterial = new THREE.MeshLambertMaterial({
  color: 0xffffff
});

// For basic objects (fastest)
const basicMaterial = new THREE.MeshBasicMaterial({
  color: 0xffffff
});
```

## File Loading Best Practices

### GLTFLoader with Async
```javascript
const loader = new THREE.GLTFLoader();

// Modern Promise-based approach
const loadModel = async (path) => {
  try {
    const gltf = await loader.loadAsync(path);
    return gltf;
  } catch (error) {
    console.error('Loading failed:', error);
  }
};

// Loading multiple dependent models
const parentModel = await loader.loadAsync('parent.glb');
const childModel = await loader.loadAsync('child.glb');
parentModel.scene.add(childModel.scene);
```

### Draco Compression Setup
```javascript
const loader = new THREE.GLTFLoader();
const dracoLoader = new THREE.DRACOLoader();
dracoLoader.setDecoderPath('./js/libs/draco/');
loader.setDRACOLoader(dracoLoader);

const gltf = await loader.loadAsync('compressed-model.glb');
```

**Trade-offs:**
- **File size**: Can reduce to <10% of original size
- **Loading time**: CPU decompression overhead may increase total load time
- **Memory**: Must decompress to full size in memory before rendering
- **Alternative**: Consider gltfpack for better performance in some cases

### OBJLoader (Legacy)
```javascript
const loader = new THREE.OBJLoader();
const obj = await loader.loadAsync('model.obj');

// Usually requires separate material loading
const mtlLoader = new THREE.MTLLoader();
const materials = await mtlLoader.loadAsync('model.mtl');
loader.setMaterials(materials);
```

## Performance Optimization

### Level of Detail (LOD)
```javascript
const lod = new THREE.LOD();
lod.addLevel(highDetailMesh, 0);    // Close distance
lod.addLevel(mediumDetailMesh, 50); // Medium distance
lod.addLevel(lowDetailMesh, 100);   // Far distance
scene.add(lod);
```

### Frustum Culling
```javascript
// Enable automatic frustum culling
mesh.frustumCulled = true; // Default is true

// Custom frustum culling
const frustum = new THREE.Frustum();
const cameraMatrix = new THREE.Matrix4();
cameraMatrix.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
frustum.setFromProjectionMatrix(cameraMatrix);

if (frustum.intersectsObject(mesh)) {
  // Object is visible, render it
}
```

### Instancing for Multiple Objects
```javascript
const geometry = new THREE.BoxGeometry(1, 1, 1);
const material = new THREE.MeshStandardMaterial();
const instancedMesh = new THREE.InstancedMesh(geometry, material, count);

// Set positions for each instance
const matrix = new THREE.Matrix4();
for (let i = 0; i < count; i++) {
  matrix.setPosition(x, y, z);
  instancedMesh.setMatrixAt(i, matrix);
}
instancedMesh.instanceMatrix.needsUpdate = true;
```

### Advanced Instancing (InstancedMesh2)
- Per-instance frustum culling
- Spatial indexing with BVH
- Sorting for transparency
- LOD support
- Enhanced raycasting performance

### General Performance Tips

#### Renderer Settings
```javascript
const renderer = new THREE.WebGLRenderer({
  powerPreference: "high-performance", // Use high-performance GPU
  antialias: false,                   // Disable for better performance
  stencil: false,                     // Disable if not needed
  depth: true                         // Usually needed
});
```

#### Geometry Optimization
- Use simpler geometries when possible
- Prefer primitive geometries (Box, Sphere, Cylinder)
- Reduce vertex counts for distant objects
- Use geometry instancing for repeated objects

#### Material Optimization
- Use MeshLambertMaterial for matte surfaces instead of MeshPhongMaterial
- Use MeshBasicMaterial for objects that don't need lighting
- Limit the number of materials in the scene
- Reuse materials when possible

#### Scene Optimization
- Keep scene graph as simple as possible
- Use object pooling for dynamic objects
- Remove objects from scene when not needed
- Minimize the number of lights
- Set frustum as tight as possible
- Use GPU-based animation instead of CPU

#### Texture Optimization
- Use appropriate texture sizes (power of 2)
- Compress textures when possible
- Use mipmaps for distant objects
- Consider texture atlasing

## Thumbnail Generation Workflow

### Basic Thumbnail Setup
```javascript
// 1. Create scene with optimized settings
const scene = new THREE.Scene();
const camera = new THREE.OrthographicCamera(-5, 5, 5, -5, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ 
  preserveDrawingBuffer: true,
  powerPreference: "high-performance"
});

// 2. Setup lighting
const ambientLight = new THREE.HemisphereLight(0xffffff, 0x444444, 0.6);
const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
directionalLight.position.set(5, 5, 5);
scene.add(ambientLight, directionalLight);

// 3. Load and position model
const gltf = await loader.loadAsync('model.glb');
const model = gltf.scene;

// Center and scale model
const box = new THREE.Box3().setFromObject(model);
const center = box.getCenter(new THREE.Vector3());
const size = box.getSize(new THREE.Vector3());
model.position.sub(center);
const scale = 4 / Math.max(size.x, size.y, size.z);
model.scale.setScalar(scale);

scene.add(model);

// 4. Position camera
camera.position.set(5, 5, 5);
camera.lookAt(0, 0, 0);

// 5. Render to canvas
renderer.render(scene, camera);

// 6. Extract image data
const dataURL = renderer.domElement.toDataURL('image/png');
```

### Batch Thumbnail Generation
```javascript
const generateThumbnails = async (modelPaths) => {
  const thumbnails = [];
  
  for (const path of modelPaths) {
    // Load model
    const gltf = await loader.loadAsync(path);
    
    // Clear previous model
    scene.clear();
    scene.add(ambientLight, directionalLight);
    
    // Setup model
    const model = gltf.scene;
    setupModelForThumbnail(model);
    scene.add(model);
    
    // Render
    renderer.render(scene, camera);
    
    // Capture
    thumbnails.push({
      path,
      dataURL: renderer.domElement.toDataURL('image/png')
    });
  }
  
  return thumbnails;
};
```

## Common Issues and Solutions

### Material Issues
- **Problem**: Models render differently than in original software
- **Solution**: Ensure proper environment map setup, check material export settings, verify PBR workflow

### Lighting Issues
- **Problem**: Overlit or underlit renders
- **Solution**: Adjust light intensities, use hemisphere light for base illumination, check environment map intensity

### Performance Issues
- **Problem**: Slow rendering or loading
- **Solution**: Use LOD, enable frustum culling, optimize geometry, limit lights, consider instancing

### Compression Issues
- **Problem**: Draco compression increases load time
- **Solution**: Test with and without compression, consider gltfpack alternative, optimize geometry before compression

## References and Further Reading

- [Three.js Official Documentation](https://threejs.org/docs/)
- [Discover Three.js - PBR and Lighting](https://discoverthreejs.com/book/first-steps/physically-based-rendering/)
- [Three.js Fundamentals - Materials](https://threejsfundamentals.org/threejs/lessons/threejs-materials.html)
- [glTF 2.0 Specification](https://github.com/KhronosGroup/glTF/tree/master/specification/2.0)
- [Draco 3D Compression](https://github.com/google/draco)
- [gltfpack Optimization Tool](https://github.com/zeux/meshoptimizer)