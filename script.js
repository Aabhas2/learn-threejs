// The bare minimum Three.js setup  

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
const light = new THREE.PointLight(0xffffff, 2); 
light.position.set(5, 5, 5); 
scene.add(light); 

// Animation Loop 
function animate() {
  requestAnimationFrame(animate); 
  cube.rotation.x += 0.01; 
  renderer.render(scene, camera) 
}
animate(); 