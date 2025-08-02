# 3D Solar System & Milky Way Animation

This project is a web-based interactive 3D simulation of the Solar System and a Milky Way galaxy animation, built with [Three.js](https://threejs.org/). It demonstrates 3D graphics, animation, and user interaction using only HTML, CSS, and JavaScript (no frameworks).

## Features
- **Home Page:** Animated 3D Milky Way galaxy with interactive camera.
- **Solar System Page:**
  - Realistic 3D Sun and 8 planets (Mercury to Neptune)
  - Animated orbits and self-rotation for each planet
  - Orbital rings, planet textures, and starry background
  - Labels and tooltips for each planet
  - Control panel to adjust orbital speed of each planet in real time
  - Pause/Resume animation button
  - Dark/Light mode toggle
  - Camera focus/zoom on planet label click
- **Responsive:** Works in all modern browsers, loads quickly, no build step required.

## File Structure
```
index.html            # Home page (Milky Way animation)
solar-system.html      # Solar System simulation page
milkyway.js            # JS for Milky Way animation
main.js                # JS for Solar System simulation
README.md              # This file
```

## How to Run
1. **No installation required!**
2. Download or clone all files into a folder.
3. Open `index.html` in your browser to start from the Milky Way home page.
   - Click "Explore the Solar System" to view the Solar System simulation.
4. Alternatively, open `solar-system.html` directly to view the Solar System.

### (Optional) Run with a Local Server
If you want to use a local server (recommended for best experience):
- **Python:**
  ```sh
  python -m http.server 8000
  ```
  Then open [http://localhost:8000](http://localhost:8000)
- **Node.js (serve):**
  ```sh
  npm install -g serve
  serve .
  ```

## Credits & Resources
- [Three.js](https://threejs.org/) for 3D rendering
- Planet textures: [solarsystemscope.com](https://www.solarsystemscope.com/textures/)
- Starfield texture: [three.js examples](https://github.com/mrdoob/three.js/tree/master/examples/textures)
- All code and UI by [Your Name]

---
Enjoy exploring the universe! 