// Milky Way 3D Animation for Home Page

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(70, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(0, 0, 60);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.getElementById('container').appendChild(renderer.domElement);

// OrbitControls
const controls = new THREE.OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.07;
controls.minDistance = 20;
controls.maxDistance = 200;

// Create a spiral galaxy of points
const starCount = 2000;
const arms = 4;
const armSpread = 0.5;
const spiralRadius = 30;
const geometry = new THREE.BufferGeometry();
const positions = [];
const colors = [];

for (let i = 0; i < starCount; i++) {
  const arm = i % arms;
  const angle = (i / starCount) * Math.PI * 2 * arms + (arm * Math.PI * 2 / arms);
  const radius = Math.pow(Math.random(), 1.7) * spiralRadius;
  const x = Math.cos(angle) * radius + (Math.random() - 0.5) * armSpread * radius;
  const y = (Math.random() - 0.5) * 2.5;
  const z = Math.sin(angle) * radius + (Math.random() - 0.5) * armSpread * radius;
  positions.push(x, y, z);
  // Color: white to blueish
  const color = new THREE.Color().setHSL(0.6 + 0.1 * Math.random(), 0.7, 0.7 + 0.2 * Math.random());
  colors.push(color.r, color.g, color.b);
}
geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));

const material = new THREE.PointsMaterial({ size: 0.45, vertexColors: true });
const stars = new THREE.Points(geometry, material);
scene.add(stars);

// Add a soft glow at the center (galactic core)
const coreGeometry = new THREE.SphereGeometry(2.5, 32, 32);
const coreMaterial = new THREE.MeshBasicMaterial({ color: 0xffffcc, transparent: true, opacity: 0.7 });
const core = new THREE.Mesh(coreGeometry, coreMaterial);
scene.add(core);

// Responsive
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// Animation loop
function animate() {
  requestAnimationFrame(animate);
  stars.rotation.y += 0.0007;
  core.rotation.y += 0.0007;
  controls.update();
  renderer.render(scene, camera);
}

animate(); 