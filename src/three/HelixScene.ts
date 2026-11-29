import * as THREE from 'three';
import { vertexShader, fragmentShader } from './helixShaders';

export interface HelixOptions {
  canvas: HTMLCanvasElement;
  /** 'hero' = diagonal top-right→bottom-left; 'vertical' = upright column. */
  orientation?: 'hero' | 'vertical';
}

const C = {
  colorA: new THREE.Color('#1B52C9'),
  colorB: new THREE.Color('#5B86E8'),
  colorMid: new THREE.Color('#C9D9FB'),
  glow: new THREE.Color('#FF8A80'),
};

export class HelixScene {
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera: THREE.PerspectiveCamera;
  private points!: THREE.Points;
  private material!: THREE.ShaderMaterial;
  private group = new THREE.Group();
  private raf = 0;
  private clock = new THREE.Clock();
  private mouseTarget = new THREE.Vector3(999, 999, 999);
  private mouse = new THREE.Vector3(999, 999, 999);
  private mouseStr = 0;
  private scroll = 0;
  private scrollTarget = 0;
  private running = false;
  private isTouch = false;

  constructor(opts: HelixOptions) {
    this.isTouch = window.matchMedia('(pointer: coarse)').matches;
    this.renderer = new THREE.WebGLRenderer({
      canvas: opts.canvas,
      alpha: true,
      antialias: false,
      powerPreference: 'high-performance',
    });
    this.renderer.setClearColor(0x000000, 0);
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    this.renderer.setPixelRatio(dpr);

    this.camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
    this.camera.position.set(0, 0, 14);

    this.buildPoints(dpr);
    this.scene.add(this.group);

    if (opts.orientation === 'hero') {
      this.group.rotation.z = -0.5; // diagonal flow
      this.group.position.x = 2.2;
    }

    this.resize();
    window.addEventListener('resize', this.resize);
    document.addEventListener('visibilitychange', this.onVisibility);
    if (!this.isTouch) window.addEventListener('pointermove', this.onPointerMove);
  }

  private buildPoints(dpr: number) {
    const mobile = window.innerWidth < 760;
    const perStrand = mobile ? 9000 : 20000;
    const rungs = mobile ? 70 : 120;
    const perRung = mobile ? 60 : 120;
    const turns = 5;
    const height = 17;
    const radius = 2.4;

    const total = perStrand * 2 + rungs * perRung;
    const positions = new Float32Array(total * 3);
    const strand = new Float32Array(total);
    const seed = new Float32Array(total);
    const scatter = new Float32Array(total);

    let i = 0;
    const put = (x: number, y: number, z: number, s: number, sc: number) => {
      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;
      strand[i] = s;
      seed[i] = Math.random();
      scatter[i] = sc;
      i++;
    };

    // two helical strands as soft clouds
    for (let s = 0; s < 2; s++) {
      const phase = s === 0 ? 0 : Math.PI;
      for (let n = 0; n < perStrand; n++) {
        const u = n / perStrand;
        const ang = u * turns * Math.PI * 2 + phase;
        const y = (u - 0.5) * height;
        // cloud scatter around the ideal strand point
        const rr = radius + (Math.random() - 0.5) * 0.35;
        const jx = (Math.random() - 0.5) * 0.32;
        const jy = (Math.random() - 0.5) * 0.32;
        const jz = (Math.random() - 0.5) * 0.32;
        put(Math.cos(ang) * rr + jx, y + jy, Math.sin(ang) * rr + jz, s, 0.35 + Math.random() * 0.6);
      }
    }
    // base-pair rungs
    for (let r = 0; r < rungs; r++) {
      const u = r / rungs;
      const ang = u * turns * Math.PI * 2;
      const y = (u - 0.5) * height;
      const ax = Math.cos(ang) * radius;
      const az = Math.sin(ang) * radius;
      const bx = Math.cos(ang + Math.PI) * radius;
      const bz = Math.sin(ang + Math.PI) * radius;
      for (let p = 0; p < perRung; p++) {
        const t = p / (perRung - 1);
        const jx = (Math.random() - 0.5) * 0.18;
        const jy = (Math.random() - 0.5) * 0.18;
        const jz = (Math.random() - 0.5) * 0.18;
        put(ax + (bx - ax) * t + jx, y + jy, az + (bz - az) * t + jz, 2, 0.25 + Math.random() * 0.4);
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('aStrand', new THREE.BufferAttribute(strand, 1));
    geo.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1));
    geo.setAttribute('aScatter', new THREE.BufferAttribute(scatter, 1));

    this.material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      transparent: true,
      depthWrite: false,
      // Normal (not additive) blending so the green "ink" reads as dark
      // particles on the site's white background rather than washing out.
      blending: THREE.NormalBlending,
      uniforms: {
        uTime: { value: 0 },
        uScroll: { value: 0 },
        uMouse: { value: this.mouse },
        uMouseStr: { value: 0 },
        uPixelRatio: { value: dpr },
        uSize: { value: 15 },
        uColorA: { value: C.colorA },
        uColorB: { value: C.colorB },
        uColorMid: { value: C.colorMid },
        uGlow: { value: C.glow },
      },
    });

    this.points = new THREE.Points(geo, this.material);
    this.group.add(this.points);
  }

  private onPointerMove = (e: PointerEvent) => {
    // project pointer to a plane at z=0 in world space
    const nx = (e.clientX / window.innerWidth) * 2 - 1;
    const ny = -(e.clientY / window.innerHeight) * 2 + 1;
    const v = new THREE.Vector3(nx, ny, 0.5).unproject(this.camera);
    const dir = v.sub(this.camera.position).normalize();
    const dist = -this.camera.position.z / dir.z;
    this.mouseTarget = this.camera.position.clone().add(dir.multiplyScalar(dist));
    // invert group transform so repulsion lands in local space
    this.mouseTarget.applyMatrix4(new THREE.Matrix4().copy(this.group.matrix).invert());
    this.mouseStr = 1;
  };

  private onVisibility = () => {
    if (document.hidden) this.pause();
    else this.start();
  };

  private resize = () => {
    const { innerWidth: w, innerHeight: h } = window;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  };

  /** 0..1 — how far past the hero we've scrolled (fades the cloud). */
  setScroll(v: number) {
    this.scrollTarget = THREE.MathUtils.clamp(v, 0, 1);
  }

  private tick = () => {
    if (!this.running) return;
    const t = this.clock.getElapsedTime();

    // slow rotation ~1 turn / 30s
    this.group.rotation.y = t * ((Math.PI * 2) / 30);

    // damped mouse + decay
    this.mouse.lerp(this.mouseTarget, 0.12);
    this.mouseStr *= 0.94;
    this.scroll += (this.scrollTarget - this.scroll) * 0.08;

    this.material.uniforms.uTime.value = t;
    this.material.uniforms.uMouseStr.value = this.isTouch ? 0 : this.mouseStr;
    this.material.uniforms.uScroll.value = this.scroll;

    this.renderer.render(this.scene, this.camera);
    this.raf = requestAnimationFrame(this.tick);
  };

  start() {
    if (this.running) return;
    this.running = true;
    this.clock.start();
    this.raf = requestAnimationFrame(this.tick);
  }

  pause() {
    this.running = false;
    cancelAnimationFrame(this.raf);
  }

  dispose() {
    this.pause();
    window.removeEventListener('resize', this.resize);
    document.removeEventListener('visibilitychange', this.onVisibility);
    window.removeEventListener('pointermove', this.onPointerMove);
    this.points.geometry.dispose();
    this.material.dispose();
    this.renderer.dispose();
  }
}
