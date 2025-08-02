// Basic Three.js setup for Solar System

// Scene
const scene = new THREE.Scene();

// Camera
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
camera.position.set(0, 20, 50);

// Renderer
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.getElementById('container').appendChild(renderer.domElement);

// OrbitControls
const controls = new THREE.OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.05;
controls.minDistance = 10;
controls.maxDistance = 100;

// Lighting
const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
scene.add(ambientLight);
const pointLight = new THREE.PointLight(0xffffff, 1.2, 0);
pointLight.position.set(0, 0, 0);
scene.add(pointLight);

// Sun
const sunGeometry = new THREE.SphereGeometry(5, 32, 32);
const sunMaterial = new THREE.MeshBasicMaterial({ color: 0xFDB813 });
const sun = new THREE.Mesh(sunGeometry, sunMaterial);
scene.add(sun);

// Texture URLs for planets (public domain/NASA)
const planetTextures = {
  Mercury: 'https://www.solarsystemscope.com/textures/download/2k_mercury.jpg',
  Venus:   'https://www.solarsystemscope.com/textures/download/2k_venus_surface.jpg',
  Earth:   'https://www.solarsystemscope.com/textures/download/2k_earth_daymap.jpg',
  Mars:    'https://www.solarsystemscope.com/textures/download/2k_mars.jpg',
  Jupiter: 'https://www.solarsystemscope.com/textures/download/2k_jupiter.jpg',
  Saturn:  'https://www.solarsystemscope.com/textures/download/2k_saturn.jpg',
  Uranus:  'https://www.solarsystemscope.com/textures/download/2k_uranus.jpg',
  Neptune: 'https://www.solarsystemscope.com/textures/download/2k_neptune.jpg',
};

const textureLoader = new THREE.TextureLoader();

const planets = [];

planetsData.forEach((planet, i) => {
  const geometry = new THREE.SphereGeometry(planet.size, 32, 32);
  let material;
  const textureUrl = planetTextures[planet.name];
  if (textureUrl) {
    const texture = textureLoader.load(
      textureUrl,
      undefined,
      undefined,
      () => { /* onError fallback to color */ }
    );
    material = new THREE.MeshStandardMaterial({ map: texture });
  } else {
    material = new THREE.MeshStandardMaterial({ color: planet.color });
  }
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.x = planet.distance;
  scene.add(mesh);
  planets.push({ mesh, ...planet, angle: Math.random() * Math.PI * 2 });
});

// Add orbital rings for each planet
planetsData.forEach((planet) => {
  const ringGeometry = new THREE.RingGeometry(planet.distance - 0.05, planet.distance + 0.05, 128);
  const ringMaterial = new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide, transparent: true, opacity: 0.3 });
  const ring = new THREE.Mesh(ringGeometry, ringMaterial);
  ring.rotation.x = Math.PI / 2;
  scene.add(ring);
});

// Add a starry background
const starTextureUrl = 'https://cdn.jsdelivr.net/gh/mrdoob/three.js@master/examples/textures/galaxy_starfield.png';
const starGeometry = new THREE.SphereGeometry(200, 64, 64);
const starMaterial = new THREE.MeshBasicMaterial({
  map: new THREE.TextureLoader().load(starTextureUrl),
  side: THREE.BackSide
});
const starField = new THREE.Mesh(starGeometry, starMaterial);
scene.add(starField);

// Create labels for each planet
const labelContainer = document.createElement('div');
labelContainer.style.position = 'absolute';
labelContainer.style.top = '0';
labelContainer.style.left = '0';
labelContainer.style.pointerEvents = 'none';
labelContainer.style.width = '100vw';
labelContainer.style.height = '100vh';
labelContainer.style.zIndex = '10';
document.body.appendChild(labelContainer);

const planetLabels = planets.map((planet) => {
  const label = document.createElement('div');
  label.textContent = planet.name;
  label.style.position = 'absolute';
  label.style.color = '#fff';
  label.style.fontSize = '14px';
  label.style.fontWeight = 'bold';
  label.style.textShadow = '0 0 4px #000, 0 0 8px #000';
  labelContainer.appendChild(label);
  return label;
});

// --- Tooltip for planet labels ---
const tooltip = document.createElement('div');
tooltip.style.position = 'fixed';
tooltip.style.pointerEvents = 'none';
tooltip.style.background = 'rgba(30,30,30,0.95)';
tooltip.style.color = '#ffd700';
tooltip.style.padding = '7px 14px';
tooltip.style.borderRadius = '7px';
tooltip.style.fontSize = '15px';
tooltip.style.fontWeight = 'bold';
tooltip.style.boxShadow = '0 2px 8px #000a';
tooltip.style.zIndex = '9999';
tooltip.style.display = 'none';
document.body.appendChild(tooltip);

planetLabels.forEach((label, i) => {
  label.addEventListener('mouseenter', (e) => {
    const planet = planets[i];
    tooltip.innerHTML = `<strong>${planet.name}</strong><br>Distance: ${planet.distance} AU<br>Speed: ${planet.speed.toFixed(4)}`;
    tooltip.style.display = 'block';
  });
  label.addEventListener('mousemove', (e) => {
    tooltip.style.left = (e.clientX + 16) + 'px';
    tooltip.style.top = (e.clientY + 8) + 'px';
  });
  label.addEventListener('mouseleave', () => {
    tooltip.style.display = 'none';
  });
});

// --- Camera focus/zoom on label click ---
let cameraTween = null;
planetLabels.forEach((label, i) => {
  label.addEventListener('click', () => {
    if (isPaused) return;
    if (cameraTween) cancelAnimationFrame(cameraTween.rafId);
    const planet = planets[i];
    const targetPos = planet.mesh.position.clone();
    const camDir = camera.position.clone().sub(controls.target).normalize();
    const newCamPos = targetPos.clone().add(camDir.multiplyScalar(planet.size * 8 + 8));
    const startCamPos = camera.position.clone();
    const startTarget = controls.target.clone();
    const endTarget = targetPos;
    let t = 0;
    const duration = 40; // ~0.7s
    function animateCam() {
      t++;
      const alpha = Math.min(1, t / duration);
      camera.position.lerpVectors(startCamPos, newCamPos, alpha);
      controls.target.lerpVectors(startTarget, endTarget, alpha);
      controls.update();
      if (alpha < 1 && !isPaused) {
        cameraTween.rafId = requestAnimationFrame(animateCam);
      }
    }
    cameraTween = { rafId: requestAnimationFrame(animateCam) };
  });
});

// --- Control Panel for Orbital Speeds ---
const controlPanel = document.getElementById('control-panel');
const minSpeed = 0.0005;
const maxSpeed = 0.08;

planets.forEach((planet, i) => {
  const wrapper = document.createElement('div');
  wrapper.className = 'planet-control';

  const label = document.createElement('label');
  label.textContent = planet.name;
  label.setAttribute('for', `speed-${planet.name}`);

  const slider = document.createElement('input');
  slider.type = 'range';
  slider.min = minSpeed;
  slider.max = maxSpeed;
  slider.step = '0.0005';
  slider.value = planet.speed;
  slider.id = `speed-${planet.name}`;

  const number = document.createElement('input');
  number.type = 'number';
  number.min = minSpeed;
  number.max = maxSpeed;
  number.step = '0.0005';
  number.value = planet.speed;
  number.id = `speed-num-${planet.name}`;

  // Sync slider and number input
  slider.addEventListener('input', () => {
    planet.speed = parseFloat(slider.value);
    number.value = slider.value;
  });
  number.addEventListener('input', () => {
    let val = parseFloat(number.value);
    if (isNaN(val)) val = planet.speed;
    val = Math.max(minSpeed, Math.min(maxSpeed, val));
    planet.speed = val;
    slider.value = val;
    number.value = val;
  });

  wrapper.appendChild(label);
  wrapper.appendChild(slider);
  wrapper.appendChild(number);
  controlPanel.appendChild(wrapper);
});

// --- Pause/Resume Animation Button ---
const pauseBtn = document.getElementById('pause-btn');
let isPaused = false;
pauseBtn.addEventListener('click', () => {
  isPaused = !isPaused;
  pauseBtn.textContent = isPaused ? 'Resume' : 'Pause';
});

// --- Dark/Light Mode Toggle ---
const themeToggleBtn = document.getElementById('theme-toggle-btn');
let isLightTheme = false;

function setTheme(light) {
  isLightTheme = light;
  document.body.classList.toggle('light-theme', isLightTheme);
  themeToggleBtn.textContent = isLightTheme ? '☀️' : '🌙';
  // Update tooltip style
  tooltip.style.background = isLightTheme ? 'rgba(255,255,255,0.97)' : 'rgba(30,30,30,0.95)';
  tooltip.style.color = isLightTheme ? '#222' : '#ffd700';
  // Update label color
  planetLabels.forEach(label => {
    label.style.color = isLightTheme ? '#222' : '#fff';
    label.style.textShadow = isLightTheme ? '0 0 4px #fff, 0 0 8px #fff' : '0 0 4px #000, 0 0 8px #000';
  });
}

themeToggleBtn.addEventListener('click', () => {
  setTheme(!isLightTheme);
});

// Optional: set initial theme based on system preference
if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
  setTheme(true);
}

// Handle window resize
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// Animation loop
function animate() {
  requestAnimationFrame(animate);

  if (!isPaused) {
    // Animate planets' orbits
    planets.forEach((planet, i) => {
      planet.angle += planet.speed;
      planet.mesh.position.x = Math.cos(planet.angle) * planet.distance;
      planet.mesh.position.z = Math.sin(planet.angle) * planet.distance;
      planet.mesh.rotation.y += 0.01;

      // Update label position
      const vector = planet.mesh.position.clone();
      vector.project(camera);
      const x = (vector.x * 0.5 + 0.5) * window.innerWidth;
      const y = (1 - (vector.y * 0.5 + 0.5)) * window.innerHeight;
      planetLabels[i].style.transform = `translate(-50%, -50%) translate(${x}px,${y}px)`;
      planetLabels[i].style.display = (vector.z < 1) ? 'block' : 'none';
    });
  }

  controls.update();
  renderer.render(scene, camera);
}

animate(); 