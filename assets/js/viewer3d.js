import * as THREE from 'three';
import { OrbitControls } from '../vendor/OrbitControls.js';
import { BUILDERS, HOTSPOTS, CAMERA_PRESETS } from './models3d.js';

export class HardwareViewer3D {
  constructor(stageEl, hotspotLayerEl, onHotspotSelect, onTelemetry) {
    this.stageEl = stageEl;
    this.hotspotLayerEl = hotspotLayerEl;
    this.onHotspotSelect = onHotspotSelect;
    this.onTelemetry = onTelemetry;
    this.currentKey = 'automarine';
    this.explode = 0;
    this.targetExplode = 0;
    this.wireframe = false;
    this.motion = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.autoOrbit = false;
    this.pcbExtracted = false;
    this.pcbExtractAnim = 0;
    this.activeHotspotId = 1;
    this.pinEls = [];
    this.rafId = 0;
    this.disposed = false;
    this.camAnim = null;
    this.lastTelemetrySent = 0;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(40, 1.4, 0.1, 100);
    this.camera.position.set(4.1, 2.35, 4.3);

    try {
      this.renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance'
      });
    } catch (_err) {
      this.disposed = true;
      this.stageEl.insertAdjacentHTML(
        'beforeend',
        '<div class="hud-chip" style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%)">WebGL unavailable in this browser</div>'
      );
      return;
    }

    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.1;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.stageEl.prepend(this.renderer.domElement);

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.07;
    this.controls.minDistance = 1.15;
    this.controls.maxDistance = 11.5;
    this.controls.maxPolarAngle = Math.PI * 0.495;
    this.controls.addEventListener('start', () => {
      this.autoOrbit = false;
      this.camAnim = null;
    });

    this.setupLights();
    this.modelRoot = new THREE.Group();
    this.scene.add(this.modelRoot);
    this.currentBuild = null;

    this.handleResize = () => this.resize();
    window.addEventListener('resize', this.handleResize);
    if ('ResizeObserver' in window) {
      this.ro = new ResizeObserver(() => this.resize());
      this.ro.observe(this.stageEl);
    }

    this.stageEl.addEventListener('keydown', (e) => this.onKey(e));

    this.clock = new THREE.Clock();
    this.resize();
    this.setProject('raas');
    this.start();
  }

  setupLights() {
    const hemi = new THREE.HemisphereLight(0xffffff, 0xd8d3c8, 1.35);
    this.scene.add(hemi);

    const key = new THREE.DirectionalLight(0xfffaf0, 2.2);
    key.position.set(5.5, 8.5, 5.2);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.camera.near = 1;
    key.shadow.camera.far = 22;
    const d = 4.2;
    key.shadow.camera.left = -d;
    key.shadow.camera.right = d;
    key.shadow.camera.top = d;
    key.shadow.camera.bottom = -d;
    key.shadow.bias = -0.0004;
    this.scene.add(key);

    const fill = new THREE.DirectionalLight(0xeef4ff, 0.95);
    fill.position.set(-6.0, 4.0, -3.5);
    this.scene.add(fill);

    const rim = new THREE.DirectionalLight(0xffffff, 0.75);
    rim.position.set(0.5, 4.5, -6.5);
    this.scene.add(rim);

    const floorGeo = new THREE.PlaneGeometry(24, 24);
    const floorMat = new THREE.ShadowMaterial({ opacity: 0.14 });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.01;
    floor.receiveShadow = true;
    this.scene.add(floor);
  }

  resize() {
    if (this.disposed) return;
    const w = Math.max(260, this.stageEl.clientWidth);
    const h = Math.max(260, this.stageEl.clientHeight);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h, false);
  }

  flyTo(pos, target) {
    this.camAnim = {
      toPos: new THREE.Vector3(...pos),
      toTarget: new THREE.Vector3(...target)
    };
  }

  shouldAutoOrbit() {
    return this.motion && !this.pcbExtracted && this.currentKey !== 'raas';
  }

  setProject(key, opts = {}) {
    if (this.disposed || !BUILDERS[key]) return;
    this.currentKey = key;
    this.pcbExtracted = Boolean(opts.inspectPcb && key === 'automarine');
    this.pcbExtractAnim = this.pcbExtracted ? 1 : 0;

    while (this.modelRoot.children.length) {
      const ch = this.modelRoot.children.pop();
      this.disposeObj(ch);
    }

    this.currentBuild = BUILDERS[key]();
    this.modelRoot.add(this.currentBuild.group);
    this.applyWireframe(this.wireframe);

    const preset = this.pcbExtracted && CAMERA_PRESETS.automarinePcb
      ? CAMERA_PRESETS.automarinePcb
      : (CAMERA_PRESETS[key] || { pos: [4.0, 2.3, 4.2], target: [0, 0.5, 0] });

    if (opts.instantCamera === false) {
      this.flyTo(preset.pos, preset.target);
    } else {
      this.camera.position.set(...preset.pos);
      this.controls.target.set(...preset.target);
      this.camAnim = null;
    }

    this.controls.update();
    this.autoOrbit = this.shouldAutoOrbit();
    this.rebuildHotspots();
    if (this.currentBuild.setExplode) {
      this.currentBuild.setExplode(this.explode, this.pcbExtractAnim);
    }
    if (this.currentBuild.getTelemetry && this.onTelemetry) {
      this.onTelemetry(this.currentKey, this.currentBuild.getTelemetry());
    }
  }

  setPcbExtracted(extracted) {
    if (this.disposed || this.currentKey !== 'automarine') return;
    this.pcbExtracted = Boolean(extracted);
    this.autoOrbit = this.shouldAutoOrbit();
    const preset = this.pcbExtracted ? CAMERA_PRESETS.automarinePcb : CAMERA_PRESETS.automarine;
    this.flyTo(preset.pos, preset.target);
  }

  disposeObj(obj) {
    obj.traverse((n) => {
      if (n.geometry) n.geometry.dispose();
      if (n.material) {
        const mats = Array.isArray(n.material) ? n.material : [n.material];
        mats.forEach((m) => {
          if (m.map && m.map.dispose) m.map.dispose();
          m.dispose();
        });
      }
    });
  }

  rebuildHotspots() {
    this.hotspotLayerEl.innerHTML = '';
    this.pinEls = [];
    const list = HOTSPOTS[this.currentKey] || [];
    list.forEach((spot, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'hotspot-dot' + (idx === 0 ? ' on' : '');
      btn.textContent = String(spot.id);
      btn.setAttribute('aria-label', spot.tr.title);
      btn.addEventListener('click', () => {
        this.activeHotspotId = spot.id;
        this.pinEls.forEach((el, i) => el.classList.toggle('on', i === idx));
        if (this.onHotspotSelect) this.onHotspotSelect(spot);
      });
      this.hotspotLayerEl.appendChild(btn);
      this.pinEls.push(btn);
    });
    if (list[0]) {
      this.activeHotspotId = list[0].id;
      if (this.onHotspotSelect) this.onHotspotSelect(list[0]);
    }
  }

  applyWireframe(flag) {
    this.wireframe = flag;
    if (this.disposed) return;
    this.modelRoot.traverse((obj) => {
      if (obj.isMesh && obj.material && !obj.userData.keepSolid) {
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        mats.forEach((m) => { m.wireframe = flag; });
      }
    });
  }

  setExplode(val) {
    this.targetExplode = Math.max(0, Math.min(1, val));
    this.explode = this.targetExplode;
    if (this.currentBuild && this.currentBuild.setExplode) {
      this.currentBuild.setExplode(this.explode, this.pcbExtractAnim);
    }
  }

  setMotion(flag) {
    this.motion = flag;
    this.autoOrbit = this.shouldAutoOrbit();
  }

  applyMockupState(state) {
    if (this.currentBuild && this.currentBuild.applyState) {
      this.currentBuild.applyState(state);
    }
    if (this.currentKey === 'automarine' && state && typeof state.pcbExtracted === 'boolean') {
      if (state.pcbExtracted !== this.pcbExtracted) {
        this.setPcbExtracted(state.pcbExtracted);
      }
    }
    if (this.currentBuild && this.currentBuild.getTelemetry && this.onTelemetry) {
      this.onTelemetry(this.currentKey, this.currentBuild.getTelemetry());
    }
  }

  nudgeOrbit(deltaAzimuth) {
    if (this.disposed) return;
    this.autoOrbit = false;
    this.camAnim = null;
    const off = this.camera.position.clone().sub(this.controls.target);
    const sph = new THREE.Spherical().setFromVector3(off);
    sph.theta += deltaAzimuth;
    off.setFromSpherical(sph);
    this.camera.position.copy(this.controls.target).add(off);
    this.controls.update();
  }

  zoomStep(factor) {
    if (this.disposed) return;
    this.camAnim = null;
    const off = this.camera.position.clone().sub(this.controls.target);
    const len = THREE.MathUtils.clamp(off.length() * factor, this.controls.minDistance, this.controls.maxDistance);
    off.setLength(len);
    this.camera.position.copy(this.controls.target).add(off);
    this.controls.update();
  }

  resetView() {
    this.pcbExtracted = false;
    this.explode = 0;
    const p = CAMERA_PRESETS[this.currentKey] || { pos: [4.0, 2.3, 4.2], target: [0, 0.5, 0] };
    this.flyTo(p.pos, p.target);
    this.autoOrbit = this.shouldAutoOrbit();
  }

  onKey(e) {
    if (e.key === 'ArrowLeft') { e.preventDefault(); this.nudgeOrbit(0.18); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); this.nudgeOrbit(-0.18); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); this.zoomStep(0.88); }
    else if (e.key === 'ArrowDown') { e.preventDefault(); this.zoomStep(1.12); }
  }

  updateHotspots() {
    const list = HOTSPOTS[this.currentKey] || [];
    const w = this.stageEl.clientWidth;
    const h = this.stageEl.clientHeight;
    const v = new THREE.Vector3();
    list.forEach((spot, i) => {
      const btn = this.pinEls[i];
      if (!btn) return;
      v.set(spot.pos[0], spot.pos[1], spot.pos[2]);
      this.modelRoot.localToWorld(v);
      v.project(this.camera);
      if (v.z > 1 || v.z < -1) {
        btn.style.display = 'none';
        return;
      }
      const x = (v.x * 0.5 + 0.5) * w;
      const y = (-v.y * 0.5 + 0.5) * h;
      btn.style.display = (x > 20 && x < w - 20 && y > 60 && y < h - 78) ? 'block' : 'none';
      btn.style.left = `${x.toFixed(1)}px`;
      btn.style.top = `${y.toFixed(1)}px`;
    });
  }

  start() {
    if (this.disposed) return;
    const tick = () => {
      if (this.disposed) return;
      this.rafId = requestAnimationFrame(tick);

      const dt = Math.min(this.clock.getDelta(), 0.05);
      const t = this.clock.elapsedTime;

      if (this.camAnim) {
        const k = Math.min(1, dt * 6.5);
        this.camera.position.lerp(this.camAnim.toPos, k);
        this.controls.target.lerp(this.camAnim.toTarget, k);
        if (this.camera.position.distanceTo(this.camAnim.toPos) < 0.015 &&
            this.controls.target.distanceTo(this.camAnim.toTarget) < 0.015) {
          this.camera.position.copy(this.camAnim.toPos);
          this.controls.target.copy(this.camAnim.toTarget);
          this.camAnim = null;
        }
      } else if (this.autoOrbit && this.motion) {
        const off = this.camera.position.clone().sub(this.controls.target);
        off.applyAxisAngle(new THREE.Vector3(0, 1, 0), dt * 0.16);
        this.camera.position.copy(this.controls.target).add(off);
      }

      let targetPcb = this.pcbExtracted ? 1 : 0;
      if (this.currentKey === 'automarine' && !this.pcbExtracted) {
        const dist = this.camera.position.distanceTo(this.controls.target);
        if (dist < 3.1) {
          targetPcb = THREE.MathUtils.clamp((3.1 - dist) / 1.1, 0, 1);
        }
      }
      this.pcbExtractAnim += (targetPcb - this.pcbExtractAnim) * Math.min(1, dt * 7);

      if (this.currentBuild) {
        if (this.currentBuild.setExplode) {
          this.currentBuild.setExplode(this.explode, this.pcbExtractAnim);
        }
        if (this.motion && this.currentBuild.update) {
          this.currentBuild.update(dt, t);
        }
        if (this.onTelemetry && this.currentBuild.getTelemetry && t - this.lastTelemetrySent > 0.08) {
          this.lastTelemetrySent = t;
          this.onTelemetry(this.currentKey, this.currentBuild.getTelemetry());
        }
      }

      this.controls.update();
      this.renderer.render(this.scene, this.camera);
      this.updateHotspots();
    };
    this.rafId = requestAnimationFrame(tick);
  }
}
