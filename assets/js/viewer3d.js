import * as THREE from 'three';
import { OrbitControls } from '../vendor/OrbitControls.js';
import { BUILDERS, HOTSPOTS } from './models3d.js';

export class HardwareViewer3D {
  constructor(stageEl, hotspotLayerEl, onHotspotSelect) {
    this.stageEl = stageEl;
    this.hotspotLayerEl = hotspotLayerEl;
    this.onHotspotSelect = onHotspotSelect;
    this.currentKey = 'automarine';
    this.explode = 0;
    this.wireframe = false;
    this.motion = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.autoOrbit = this.motion;
    this.visible = true;
    this.activeHotspotId = 1;
    this.pinEls = [];
    this.rafId = 0;
    this.disposed = false;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(42, 1.4, 0.1, 100);
    this.camera.position.set(3.8, 2.5, 4.2);

    try {
      this.renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance'
      });
    } catch (_err) {
      this.disposed = true;
      this.stageEl.insertAdjacentHTML('beforeend', '<div class="sim-tag" style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%)">WebGL unavailable in this browser session</div>');
      return;
    }
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.15;
    this.stageEl.appendChild(this.renderer.domElement);

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.06;
    this.controls.minDistance = 2.0;
    this.controls.maxDistance = 9.5;
    this.controls.minPolarAngle = 0.12;
    this.controls.maxPolarAngle = Math.PI * 0.48;
    this.controls.autoRotate = this.autoOrbit;
    this.controls.autoRotateSpeed = 0.8;

    this.controls.addEventListener('start', () => {
      this.autoOrbit = false;
      this.controls.autoRotate = false;
    });

    this.setupLights();
    this.modelGroup = null;
    this.projectedVec = new THREE.Vector3();

    this.resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(260, entry.contentRect.width);
        const h = Math.max(300, entry.contentRect.height);
        this.camera.aspect = w / h;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(w, h, false);
      }
    });
    this.resizeObserver.observe(this.stageEl);

    if ('IntersectionObserver' in window) {
      this.io = new IntersectionObserver((entries) => {
        this.visible = entries[0] ? entries[0].isIntersecting : true;
        if (this.visible && !this.rafId) this.loop();
      }, { threshold: 0.05 });
      this.io.observe(this.stageEl);
    }

    this.loadProject('automarine');
    this.loop();
  }

  setupLights() {
    const hemi = new THREE.HemisphereLight(0xe2e8f0, 0x1e293b, 1.15);
    this.scene.add(hemi);

    const key = new THREE.DirectionalLight(0xffffff, 1.65);
    key.position.set(5, 7, 5);
    this.scene.add(key);

    const rim = new THREE.DirectionalLight(0x38bdf8, 0.85);
    rim.position.set(-5, 3, -4);
    this.scene.add(rim);

    const grid = new THREE.GridHelper(9, 18, 0x334155, 0x1e293b);
    grid.position.y = -0.35;
    grid.material.opacity = 0.45;
    grid.material.transparent = true;
    this.scene.add(grid);
    this.grid = grid;
  }

  disposeCurrentModel() {
    if (!this.modelGroup) return;
    this.scene.remove(this.modelGroup);
    if (Array.isArray(this.modelGroup.userData.disposables)) {
      this.modelGroup.userData.disposables.forEach((t) => {
        if (t && typeof t.dispose === 'function') t.dispose();
      });
    }
    this.modelGroup.traverse((obj) => {
      if (obj.geometry) obj.geometry.dispose();
      if (obj.material) {
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        mats.forEach((m) => {
          if (m.map) m.map.dispose();
          if (m.emissiveMap) m.emissiveMap.dispose();
          m.dispose();
        });
      }
    });
    this.modelGroup = null;
  }

  loadProject(key, lang = 'tr') {
    this.currentKey = key;
    if (this.disposed) return;
    this.disposeCurrentModel();
    const builder = BUILDERS[key] || BUILDERS.automarine;
    this.modelGroup = builder();
    this.scene.add(this.modelGroup);
    this.applyWireframe(this.wireframe);
    this.applyExplode(this.explode);
    this.resetCamera();
    this.buildHotspotPins(lang);
  }

  buildHotspotPins(lang = 'tr') {
    this.hotspotLayerEl.innerHTML = '';
    this.pinEls = [];
    const list = HOTSPOTS[this.currentKey] || [];
    list.forEach((item, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'hotspot-pin' + (idx === 0 ? ' on' : '');
      btn.textContent = String(item.id);
      const label = (item[lang] || item.tr).title;
      btn.setAttribute('aria-label', `${item.id}: ${label}`);
      btn.addEventListener('click', () => {
        this.activeHotspotId = item.id;
        this.pinEls.forEach((p) => p.btn.classList.toggle('on', p.item.id === item.id));
        if (this.onHotspotSelect) this.onHotspotSelect(item);
      });
      this.hotspotLayerEl.appendChild(btn);
      this.pinEls.push({ btn, item });
    });
    if (list[0] && this.onHotspotSelect) {
      this.activeHotspotId = list[0].id;
      this.onHotspotSelect(list[0]);
    }
  }

  updateHotspotsLang(lang) {
    const list = HOTSPOTS[this.currentKey] || [];
    this.pinEls.forEach((p, idx) => {
      const item = list[idx];
      if (!item) return;
      const t = (item[lang] || item.tr);
      p.btn.setAttribute('aria-label', `${item.id}: ${t.title}`);
      if (item.id === this.activeHotspotId && this.onHotspotSelect) {
        this.onHotspotSelect(item);
      }
    });
  }

  applyExplode(factor) {
    this.explode = factor;
    if (!this.modelGroup || this.disposed) return;
    this.modelGroup.traverse((obj) => {
      if (obj.userData.basePos && obj.userData.explodeVec) {
        obj.position.copy(obj.userData.basePos).addScaledVector(obj.userData.explodeVec, factor);
      }
    });
  }

  applyWireframe(enabled) {
    this.wireframe = enabled;
    if (!this.modelGroup) return;
    this.modelGroup.traverse((obj) => {
      if (obj.isMesh && obj.material && !Array.isArray(obj.material)) {
        if (obj.material.userData?.origWire === undefined) {
          obj.material.userData = obj.material.userData || {};
          obj.material.userData.origWire = !!obj.material.wireframe;
        }
        obj.material.wireframe = enabled ? true : obj.material.userData.origWire;
      }
    });
  }

  setMotion(enabled) {
    this.motion = enabled;
    this.autoOrbit = enabled;
    if (this.controls) this.controls.autoRotate = enabled;
  }

  applyMockupState(state) {
    if (this.modelGroup?.userData?.onMockupUpdate) {
      this.modelGroup.userData.onMockupUpdate(state);
      this.applyExplode(this.explode);
    }
  }

  resetCamera() {
    if (this.disposed || !this.controls) return;
    const presets = {
      automarine: { pos: [3.9, 2.35, 4.1], target: [0, 0.55, 0] },
      raas: { pos: [3.8, 2.65, 3.9], target: [0, 0.85, 0] },
      omenspace: { pos: [3.2, 2.1, 3.4], target: [0, 0.5, -0.2] },
      microdrone: { pos: [2.7, 1.7, 2.8], target: [0, 0.15, 0] },
      alwayson: { pos: [3.1, 2.0, 3.2], target: [-0.2, 0.45, -0.1] }
    };
    const p = presets[this.currentKey] || presets.automarine;
    this.camera.position.set(...p.pos);
    this.controls.target.set(...p.target);
    this.controls.update();
  }

  nudgeOrbit(dAzimuth, dPolar, scale = 1) {
    if (this.disposed || !this.controls) return;
    this.autoOrbit = false;
    this.controls.autoRotate = false;
    const offset = this.camera.position.clone().sub(this.controls.target);
    const sph = new THREE.Spherical().setFromVector3(offset);
    sph.theta += dAzimuth;
    sph.phi = Math.max(0.16, Math.min(Math.PI * 0.47, sph.phi + dPolar));
    sph.radius = Math.max(this.controls.minDistance, Math.min(this.controls.maxDistance, sph.radius * scale));
    offset.setFromSpherical(sph);
    this.camera.position.copy(this.controls.target).add(offset);
    this.controls.update();
  }

  updateHotspotPositions() {
    const w = this.stageEl.clientWidth;
    const h = this.stageEl.clientHeight;
    if (!w || !h) return;
    for (const p of this.pinEls) {
      this.projectedVec.set(
        p.item.pos[0],
        p.item.pos[1] + this.explode * 0.35,
        p.item.pos[2]
      );
      this.projectedVec.project(this.camera);
      const visible = this.projectedVec.z < 1 && this.projectedVec.z > -1;
      const sx = Math.max(24, Math.min(w - 24, (this.projectedVec.x * 0.5 + 0.5) * w));
      const sy = Math.max(54, Math.min(h - 96, (-this.projectedVec.y * 0.5 + 0.5) * h));
      p.btn.style.left = `${sx}px`;
      p.btn.style.top = `${sy}px`;
      p.btn.style.opacity = visible ? '1' : '0.15';
    }
  }

  loop() {
    if (this.disposed || !this.visible) {
      this.rafId = 0;
      return;
    }
    this.rafId = requestAnimationFrame(() => this.loop());
    if (this.motion && this.modelGroup) {
      this.modelGroup.traverse((obj) => {
        if (obj.userData.spinY) obj.rotation.y += obj.userData.spinY;
        if (obj.userData.spinZ) obj.rotation.z += obj.userData.spinZ;
      });
    }
    this.controls.update();
    this.renderer.render(this.scene, this.camera);
    this.updateHotspotPositions();
  }
}
