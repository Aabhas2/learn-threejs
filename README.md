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

