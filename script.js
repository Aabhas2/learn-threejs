// The bare minimum Three.js setup  
import * as THREE from 'three'; 

const scene = new THREE.Scene(); 
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ antialias: true }); 

renderer.setSize(window.innerWidth, window.innerHeight); 
document.body.appendChild(renderer.domElement); // attaches a <canvas> 

camera.position.z = 5; 

// Create a mesh 

// 3D Scatter plot  
const n = 1000; // number of data points 
const positions = new Float32Array(n * 3); // x,y,z for each point 
const colors = new Float32Array(n * 3); // r,g,b for each point 

for (let i = 0; i < n; i++) {
  positions[i * 3] = (Math.random() - 0.5) * 10; // x 
  positions[i * 3 + 1] = (Math.random() - 0.5) * 10; // y 
  positions[i * 3 + 2] = (Math.random() - 0.5) * 10; // z 

  colors[i * 3] = Math.random(); // r 
  colors[i * 3 + 1] = Math.random(); // g 
  colors[i * 3 + 2] = Math.random(); // b 
}

// Using THREE.BufferGeometry for Scatter plot 
const geometry = new THREE.BufferGeometry(); 
geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3)); 
geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3)); // Fixed typo here

const material = new THREE.PointsMaterial({
  size: 0.1,
  vertexColors: true, // uses the color attribute per point 
  sizeAttenuation: true // points shrink with distance (perspective) 
}); 

const points = new THREE.Points(geometry, material); // Fixed capitalization here
scene.add(points); 

// Light 
const light = new THREE.PointLight(0xffffff, 2); 
light.position.set(5, 5, 5); 
scene.add(light); 

// Animation Loop 
function animate() {
  requestAnimationFrame(animate); 
  
  // Rotates the scatter plot instead of the missing cube
  points.rotation.y += 0.002; 
  points.rotation.x += 0.001; 
  
  renderer.render(scene, camera); 
}
animate(); 
