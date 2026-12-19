import { useEffect, useRef } from "react";
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, Points, BufferGeometry, BufferAttribute,
  TorusKnotGeometry, IcosahedronGeometry, MeshBasicMaterial, PointsMaterial, Color,
} from "three";

const GOLD = new Color("#C8A96A");

/* Skroll bilan boshqariladigan fon sahnasi: oltin sim to'r shakllar va zarralar */
export default function ThreeScene() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    let renderer;
    try {
      renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
    } catch {
      return; // WebGL yo'q bo'lsa sayt fon sahnasiz ishlayveradi
    }
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));

    const scene = new Scene();
    const camera = new PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.z = 6;

    const group = new Group();
    const knotMat = new MeshBasicMaterial({ color: GOLD, wireframe: true, transparent: true });
    const coreMat = new MeshBasicMaterial({ color: GOLD, wireframe: true, transparent: true });
    const knot = new Mesh(new TorusKnotGeometry(1.1, 0.3, 180, 24), knotMat);
    const core = new Mesh(new IcosahedronGeometry(0.55, 1), coreMat);
    group.add(knot, core);
    scene.add(group);

    const N = 700;
    const pos = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      const r = 4 + Math.random() * 7;
      const a = Math.random() * Math.PI * 2;
      const b = Math.acos(2 * Math.random() - 1);
      pos.set([r * Math.sin(b) * Math.cos(a), r * Math.sin(b) * Math.sin(a), r * Math.cos(b)], i * 3);
    }
    const dustGeo = new BufferGeometry();
    dustGeo.setAttribute("position", new BufferAttribute(pos, 3));
    const dustMat = new PointsMaterial({ color: GOLD, size: 0.025, transparent: true, opacity: 0.55 });
    const dust = new Points(dustGeo, dustMat);
    scene.add(dust);

    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let wide = true;
    const resize = () => {
      const w = innerWidth, h = innerHeight;
      wide = w > 820;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      group.scale.setScalar(wide ? 1 : 0.7);
      knotMat.opacity = wide ? 0.34 : 0.2;
      coreMat.opacity = wide ? 0.5 : 0.3;
      if (reduce) draw(0, 0);
    };

    const scrollProgress = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      return max > 0 ? Math.min(Math.max(scrollY / max, 0), 1) : 0;
    };

    function draw(p, t) {
      group.rotation.y = p * Math.PI * 3 + t * 0.00007;
      group.rotation.x = p * 1.4 + 0.3;
      group.position.x = (wide ? 2.5 : 0) * Math.cos(p * Math.PI * 2.5);
      group.position.y = Math.sin(p * Math.PI * 2) * 0.45 - p * 0.5;
      core.rotation.y = -t * 0.0002;
      camera.position.z = 6 - Math.sin(p * Math.PI) * 1.3;
      dust.rotation.y = p * 0.9 + t * 0.00002;
      dust.rotation.x = p * 0.3;
      renderer.render(scene, camera);
    }

    let smooth = scrollProgress();
    let raf = 0;
    const loop = (t) => {
      smooth += (scrollProgress() - smooth) * 0.06; // yumshoq ergashish
      draw(smooth, t);
      raf = requestAnimationFrame(loop);
    };

    addEventListener("resize", resize);
    resize();
    if (!reduce) raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("resize", resize);
      [knot.geometry, core.geometry, dustGeo, knotMat, coreMat, dustMat].forEach((x) => x.dispose());
      renderer.dispose();
    };
  }, []);

  return <canvas ref={ref} className="scene" aria-hidden="true" />;
}
