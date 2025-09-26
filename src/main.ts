import * as THREE from 'three';
import { vertexShader, fragmentShader } from './shaders.ts';

// Scene setup
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

const uniforms = {
    u_time: { type: 'f', value: 0 },
    u_resolution: {type: 'v2', value: new THREE.Vector2(window.innerWidth, window.innerHeight)
        .multiplyScalar(window.devicePixelRatio)
    }
}

// Create a plane
const geometry = new THREE.PlaneGeometry(10, 10, 30, 30);
const material = new THREE.ShaderMaterial({ 
    wireframe: true,
    vertexShader,
    fragmentShader,
    uniforms
});
const plane = new THREE.Mesh(geometry, material);
scene.add(plane);

// Position camera
camera.position.z = 5;

// Handle window resize
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// Animation loop
const clock = new THREE.Clock();
function animate() {
    uniforms.u_time.value = clock.getElapsedTime();
    requestAnimationFrame(animate);
    
   // plane.rotation.z += 0.03 * uniforms.u_mouse.value.x;
    renderer.render(scene, camera);
}

// Start the animation loop
animate();
