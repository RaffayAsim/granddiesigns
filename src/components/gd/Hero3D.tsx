import { useEffect, useRef, useState } from "react";
import { GdMark } from "./ui";

/**
 * 3D version of the Grand Designs mark: the navy and cyan halves fly in and lock
 * together, then the mark floats inside orbiting hexagon rings and tiles and tilts
 * toward the pointer. Three.js is loaded only in the browser.
 */
export default function Hero3D() {
  const hostRef = useRef<HTMLDivElement>(null);
  const [noGl, setNoGl] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    let disposed = false;
    let cleanup = () => {};

    import("three").then((THREE) => {
      if (disposed) return;
      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      } catch {
        setNoGl(true);
        return;
      }
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setClearColor(0x000000, 0);
      host.insertBefore(renderer.domElement, host.firstChild);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
      camera.position.set(0, 0, 28);

      scene.add(new THREE.AmbientLight(0xa9bdf5, 1.4));
      const key = new THREE.DirectionalLight(0xffffff, 2.6);
      key.position.set(6, 9, 12);
      scene.add(key);
      const rimC = new THREE.PointLight(0x00e5ff, 3.2, 40, 0);
      rimC.position.set(-7, -4, 7);
      scene.add(rimC);
      const rimB = new THREE.PointLight(0x6d8cff, 2.2, 40, 0);
      rimB.position.set(9, 5, -3);
      scene.add(rimB);

      const shapeFrom = (pts: number[][]) => {
        const s = new THREE.Shape();
        pts.forEach((p, i) => {
          const x = (p[0] - 50) / 10, y = (56 - p[1]) / 10;
          if (i) s.lineTo(x, y); else s.moveTo(x, y);
        });
        s.closePath();
        return s;
      };
      const L = [[46, 4], [6, 27], [6, 85], [46, 108], [46, 80], [28, 70], [28, 42], [46, 32]];
      const R = L.map((p) => [100 - p[0], p[1]]).reverse();
      const BAR = [[40, 50], [62, 50], [62, 62], [40, 62]];
      const ext = { depth: 1.5, bevelEnabled: true, bevelThickness: 0.2, bevelSize: 0.14, bevelSegments: 4, curveSegments: 1 };

      const matNavy = new THREE.MeshStandardMaterial({ color: 0x3557c9, metalness: 0.55, roughness: 0.28 });
      const matCyan = new THREE.MeshStandardMaterial({ color: 0x00b4d8, metalness: 0.35, roughness: 0.22, emissive: 0x00b4d8, emissiveIntensity: 0.28 });
      const edgeMat = new THREE.LineBasicMaterial({ color: 0x9fd8ff, transparent: true, opacity: 0.55 });
      const disposables: { dispose: () => void }[] = [matNavy, matCyan, edgeMat];

      const piece = (pts: number[][], mat: InstanceType<typeof THREE.Material>) => {
        const g = new THREE.ExtrudeGeometry(shapeFrom(pts), ext);
        g.translate(0, 0, -0.75);
        const eg = new THREE.EdgesGeometry(g, 30);
        disposables.push(g, eg);
        const m = new THREE.Mesh(g, mat);
        m.add(new THREE.LineSegments(eg, edgeMat));
        return m;
      };
      const mark = new THREE.Group();
      const leftG = new THREE.Group();
      leftG.add(piece(L, matNavy), piece(BAR, matNavy));
      const rightG = new THREE.Group();
      rightG.add(piece(R, matCyan));
      mark.add(leftG, rightG);
      scene.add(mark);

      const hexRing = (r: number, color: number, op: number) => {
        const pts = [];
        for (let i = 0; i <= 6; i++) {
          const a = Math.PI / 6 + (i * Math.PI) / 3;
          pts.push(new THREE.Vector3(Math.cos(a) * r, Math.sin(a) * r, 0));
        }
        const g = new THREE.BufferGeometry().setFromPoints(pts);
        const m = new THREE.LineBasicMaterial({ color, transparent: true, opacity: op });
        disposables.push(g, m);
        return new THREE.Line(g, m);
      };
      const ring1 = hexRing(6.9, 0x00e5ff, 0.55);
      ring1.rotation.x = 1.15;
      const ring2 = hexRing(7.7, 0x6d8cff, 0.35);
      ring2.rotation.set(0.3, 1.0, 0);
      scene.add(ring1, ring2);

      const orbit = new THREE.Group();
      const tileGeo = new THREE.CylinderGeometry(0.42, 0.42, 0.22, 6);
      const tileMats = [
        matCyan,
        new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 0.2, roughness: 0.35 }),
        new THREE.MeshBasicMaterial({ color: 0x00e5ff, wireframe: true, transparent: true, opacity: 0.7 }),
      ];
      disposables.push(tileGeo, tileMats[1], tileMats[2]);
      const tiles: { mesh: InstanceType<typeof THREE.Mesh>; spin: number }[] = [];
      for (let i = 0; i < 16; i++) {
        const t = new THREE.Mesh(tileGeo, tileMats[i % 3]);
        const a = (i / 16) * Math.PI * 2, r = 6.1 + (i % 4) * 0.45;
        t.position.set(Math.cos(a) * r, Math.sin(a * 2) * 1.3, Math.sin(a) * r);
        t.rotation.set(Math.random() * 3, Math.random() * 3, 0);
        const s = 0.55 + (i % 5) * 0.18;
        t.scale.set(s, s, s);
        orbit.add(t);
        tiles.push({ mesh: t, spin: 0.004 + Math.random() * 0.01 });
      }
      orbit.rotation.x = 0.32;
      scene.add(orbit);

      const N = 220;
      const pos = new Float32Array(N * 3);
      for (let j = 0; j < N; j++) {
        const rr = 6 + Math.random() * 9, th = Math.random() * Math.PI * 2, ph = Math.acos(2 * Math.random() - 1);
        pos[j * 3] = rr * Math.sin(ph) * Math.cos(th);
        pos[j * 3 + 1] = rr * Math.cos(ph) * 0.7;
        pos[j * 3 + 2] = rr * Math.sin(ph) * Math.sin(th);
      }
      const pg = new THREE.BufferGeometry();
      pg.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      const pm = new THREE.PointsMaterial({ color: 0x9fe9ff, size: 0.07, transparent: true, opacity: 0.75 });
      disposables.push(pg, pm);
      const dust = new THREE.Points(pg, pm);
      scene.add(dust);

      let baseZ = 28, sy = 0;
      const resize = () => {
        const w = host.clientWidth, h = host.clientHeight;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        baseZ = (w < 520 ? 33 : 28) * Math.max(1, (0.9 * h) / w);
        camera.position.z = baseZ;
        camera.updateProjectionMatrix();
      };
      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(host);

      let mx = 0, my = 0, tx = 0, ty = 0;
      const section = host.closest("section") ?? host;
      const onMove = (e: Event) => {
        const pe = e as PointerEvent;
        const b = host.getBoundingClientRect();
        tx = ((pe.clientX - b.left) / b.width - 0.5) * 2;
        ty = ((pe.clientY - b.top) / b.height - 0.5) * 2;
      };
      section.addEventListener("pointermove", onMove);

      let visible = true;
      const io = new IntersectionObserver((en) => { visible = en[0].isIntersecting; });
      io.observe(host);

      const ease = (x: number) => 1 - Math.pow(1 - x, 3);
      const start = performance.now();
      const INTRO = 1600;
      let raf = 0;

      const render = (now: number) => {
        const el = now - start;
        const e = ease(reduce ? 1 : Math.min(el / INTRO, 1));
        const t = el / 1000;
        leftG.position.x = -11 * (1 - e);
        leftG.rotation.y = -1.3 * (1 - e);
        rightG.position.x = 11 * (1 - e);
        rightG.rotation.y = 1.3 * (1 - e);
        const sc = 0.6 + 0.4 * e;
        mark.scale.set(sc, sc, sc);
        mx += (tx - mx) * 0.05;
        my += (ty - my) * 0.05;
        if (!reduce) {
          // Scroll-linked: the mark spins further and the scene pulls back as the page scrolls.
          const sp = Math.min(window.scrollY / 700, 1);
          sy += (sp - sy) * 0.08;
          camera.position.z = baseZ * (1 + sy * 0.35);
          orbit.position.y = -sy * 2;
          mark.rotation.z = sy * 0.25;
          mark.rotation.y = Math.sin(t * 0.55) * 0.42 + mx * 0.4 + sy * Math.PI;
          mark.rotation.x = Math.cos(t * 0.4) * 0.08 + my * 0.22;
          mark.position.y = Math.sin(t * 0.9) * 0.25;
          orbit.rotation.y = t * 0.18;
          ring1.rotation.z = t * 0.12;
          ring2.rotation.z = -t * 0.08;
          dust.rotation.y = t * 0.03;
          tiles.forEach((o) => { o.mesh.rotation.x += o.spin; o.mesh.rotation.y += o.spin * 0.7; });
          rimC.position.x = Math.cos(t * 0.6) * 8;
          rimC.position.y = Math.sin(t * 0.6) * 5;
        }
        renderer.render(scene, camera);
      };
      const loop = (now: number) => {
        if (visible) render(now);
        raf = requestAnimationFrame(loop);
      };
      if (reduce) render(start + INTRO);
      else raf = requestAnimationFrame(loop);

      cleanup = () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        io.disconnect();
        section.removeEventListener("pointermove", onMove);
        disposables.forEach((d) => d.dispose());
        renderer.dispose();
        renderer.domElement.remove();
      };
    }).catch(() => setNoGl(true));

    return () => { disposed = true; cleanup(); };
  }, []);

  return (
    <div className="gd-hero3d" ref={hostRef} aria-hidden="true">
      {noGl && <GdMark className="gd-gl-fallback" />}
      <span className="gd-chip gd-cut c1"><i />Logo design</span>
      <span className="gd-chip gd-cut c2"><i />Websites</span>
      <span className="gd-chip gd-cut c3"><i />Marketing</span>
      <span className="gd-chip gd-cut c4"><i />AI automation</span>
    </div>
  );
}
