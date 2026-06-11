# Learning ThreeJS 

## 1. Core Working Model of ThreeJS 
* **Scene** : the room/world that holds everything 
* **Camera** : where you're looking from 
* **Renderer** : what converts the 3D scene into pixels on screen 
* **Mesh** : any 3D object. A Mesh = Geometry (shape) + Material (appearance)  
* **Light** : illuminates objects (needed for most materials) 
* **Animation Loop** : `requestAnimationFrame` runs every frame, re-renders 


### Skeleton of every Three.js app. Everything else is a variations on this. 
```js
// The bare minimum Three.js setup (vanilla JS, not R3F)
import * as THREE from 'three';

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ antialias: true });

renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement); // attaches a <canvas>

camera.position.z = 5;

// Create a mesh
const geometry = new THREE.BoxGeometry(1, 1, 1);
const material = new THREE.MeshStandardMaterial({ color: 0x00ff88 });
const cube = new THREE.Mesh(geometry, material);
scene.add(cube);

// Light
const light = new THREE.PointLight(0xffffff, 1);
light.position.set(5, 5, 5);
scene.add(light);

// Animation loop
function animate() {
  requestAnimationFrame(animate);
  cube.rotation.x += 0.01;
  renderer.render(scene, camera);
}
animate();
```

## 2. Geometry -- Shape 
Geometry defines the shape (vertex positions). The most important built-ins: 
```js
// Primitives 
new THREE.BoxGeometry(w, h, d) 
new THREE.SphereGeometry(radius, widthSegments, heightSegments) 
new THREE.PlaneGeometry(w, h) 
new THREE.CylinderGeometry(radiusTop, radiusBottom, height, segments) 
new THREE.TorusGeometry(radius, tube, radialSeg, tubularSeg) 

// For ML viz 
new THREE.BufferGeometry() // used to render raw point clouds 
```

## 3. Materials -- Appearance  
Materials control how surfaces look.  
```js
// MeshStandardMaterial - physically based, need lights 
new THREE.MeshStandardMaterial({
  color: 0xff6600, 
  roughness: 0.5, 
  metalness: 0.1, 
  opacity: 0.6, 
  transparent: true 
})

// MeshBasicMaterial - flat color, ignores lights (fast) 
new THREE.MeshBasicMaterial({ color: 0x00ff00, wireframe: true }) 

// PointsMaterial - for point clouds 
new THREE.PointsMaterial({
  size: 0.15, 
  vertexColors: true, 
  sizeAttenuation: true 
})

// LineBasicMaterial - for lines/axes/grid 
new THREE.LineBasicMaterial({ color: 0xffffff, opacity: 0.3 })

// MeshPhongMaterial - good for shiny surfaces, decision boundary meshes 
new THREE.MeshPhongMaterial({
  color: 0x4488ff, 
  transparent: true, 
  opacity: 0.3, 
  side: THREE.DoubleSide // render both faces (crucial for boundary meshes) 
})

```
For a decision boundary mesh, a semi-transparent `MeshPhongMaterial` with `DoubleSide` is used so the surface looks correct from any angle. 

## 4. Camera Types and Positioning 
```js
// PerspectiveCamera - 3D perspective (things far away look similar) 
// fov, aspect ratio, near clip, far clip 
const camera = new THREE.PerspectiveCamera(60, w/h, 0.01, 1000); 
camera.position.set(0,0,10); // back on Z axis looking at origin  
camera.lookAt(0,0,0); 

// OrthographicCamera - no perspective (good for 2D overlays) 
// left, right, top, bottom, near, far 
const cam = new THREE.OrthographicCamera(-w/2, w/2, h/2, -h/2, 0.1, 100); 

```

## 5. OrbitControls - Most Important Add-on 
This lets users rotate, pan, and zoom by dragging.  
```js
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'; 

const controls = new OrbitControls(camera, renderer.domElement); 
controls.enableDamping = true; // smooth inertia effect 
controls.dampingFactor = 0.05; 
controls.enableZoom = true; 
controls.autoRotate = false;  

// IMPORTANT: call this in the animation loop 
function animate() {
  requestAnimationFrame(animate); 
  controls.update(); // required when damping is enabled 
  renderer.render(scene, camera); 
}

```
In R3F (react-three-fiber) you use it like this: 
```js
import { OrbitControls } from '@react-three-fiber/drei'; 

function Scene() {
  return (
    <>
      <OrbitControls enableDamping dampingFactor={0.05} /> 
      {/* 3D objects */}
    </>
  )
}

```

## 6. Lights 
Without lights, `MeshStandardMaterial` and `MeshPhongMaterial` render as completely black. `MeshBasicMaterial` is the exception as it ignores lighting. 

```js
// AmbientLight - uniform light from all directions (no shadows) 
const ambient = new THREE.AmbientLight(0xffffff, 0.4); 
scene.add(ambient); 

// DirectionalLight - like the sun, parallel rays 
const dirLight = new THREE.DirectionalLight(0xffffff, 1.0); 
dirLight.position.set(5,10,7); 
scene.add(dirLight); 

// PointLight - like a bulb, radiates in all directions 
const point = new THREE.PointLight(0xffffff, 1.5, 100); 
point.positions.set(0,5,0); 
scene.add(point); 

```
For ML viz scenes, a simpole setup is one `AmbientLight` (0.4 intensity) + one `DirectionalLight` (1.0 intensity) 

## 7. Raycasting - Hover Tooltips 
This is how you detect when the user hovers over a 3D point. This is critical for data point tooltips. 
```js
const raycaster = new THREE.Raycaster()
const mouse = new THREE.Vector2(); 

// Set raycaste threshold for points (how close to count as  hit) 
raycaster.params.Points.threshold = 0.15; 

window.addEventListener('mousemove', (e) => {
  // Convert screen coords to normalized device coords (-1 to +1) 
  mouse.x = (e.clientX / window.innerWidth) * 2 - 1; 
  mouse.y = (e.clientY / window.innerHeight) * 2 + 1; 
}); 

function animate() {
  requestAnimationFrame(animate); 

  raycaster.setFrameCamera(mouse, camera); 
  const intersects = raycaster.intersectObject(pointsMesh); 

  if (intersects.length > 0) {
    const hitIndex = intersects[0].index; // which point was hit 
    // Use hitIndex to look up data array and show tooltip
    console.log('Hovered point index:', hitIndex); 
  }
  renderer.render(scene, camera); 
}

```
`hitIndex` maps directly to the row in the `points` array from the backend (`/viz/{runId}` returns `{points: [{x,y,z,label,originalIndex},...] }`). So, hovering reveals the original row data. 

