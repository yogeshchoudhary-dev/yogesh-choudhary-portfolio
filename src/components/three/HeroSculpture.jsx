import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useTheme } from '../../context/ThemeContext';

function StaticFallback({ theme }) {
  const stroke = theme === 'dark' ? '#a78bfa' : '#6d28d9';
  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <svg
        viewBox="0 0 320 320"
        className="h-64 w-64 sm:h-80 sm:w-80 opacity-85"
        aria-hidden="true"
      >
        <circle cx="160" cy="160" r="118" fill="none" stroke={stroke} strokeOpacity="0.22" strokeDasharray="4 6" />
        <circle cx="160" cy="160" r="84" fill="none" stroke={stroke} strokeOpacity="0.35" />
        <polygon
          points="160,48 258,104 258,216 160,272 62,216 62,104"
          fill="none"
          stroke={stroke}
          strokeOpacity="0.7"
          strokeWidth="1.5"
        />
        <polygon
          points="160,82 228,120 228,200 160,238 92,200 92,120"
          fill={stroke}
          fillOpacity="0.08"
          stroke={stroke}
          strokeOpacity="0.5"
        />
      </svg>
    </div>
  );
}

export default function HeroSculpture() {
  const containerRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const { theme } = useTheme();
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    if (reducedMotion || !containerRef.current) return undefined;

    const container = containerRef.current;
    let renderer;
    let frameId = 0;
    let isVisible = true;

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return undefined;
    }

    const width = container.clientWidth || 360;
    const height = container.clientHeight || 360;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(width, height);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.z = 5.4;

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const accentHex = theme === 'dark' ? 0x8b5cf6 : 0x6d28d9;
    const brightHex = theme === 'dark' ? 0xc4b5fd : 0x7c3aed;
    const coreHex = theme === 'dark' ? 0x11111d : 0xe9e7f5;

    // Outer architectural wireframe icosahedron
    const outerGeo = new THREE.IcosahedronGeometry(1.55, 1);
    const wireframeGeo = new THREE.WireframeGeometry(outerGeo);
    const wireframeMat = new THREE.LineBasicMaterial({
      color: brightHex,
      transparent: true,
      opacity: theme === 'dark' ? 0.55 : 0.45,
    });
    const outerMesh = new THREE.LineSegments(wireframeGeo, wireframeMat);
    rootGroup.add(outerMesh);

    // Inner faceted core
    const innerGeo = new THREE.OctahedronGeometry(0.92, 0);
    const innerMat = new THREE.MeshStandardMaterial({
      color: coreHex,
      emissive: accentHex,
      emissiveIntensity: theme === 'dark' ? 0.35 : 0.16,
      metalness: 0.72,
      roughness: 0.25,
      flatShading: true,
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    rootGroup.add(innerMesh);

    // Subtle orbital ring
    const ringGeo = new THREE.TorusGeometry(2.05, 0.012, 12, 96);
    const ringMat = new THREE.MeshBasicMaterial({
      color: accentHex,
      transparent: true,
      opacity: 0.42,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI * 0.36;
    ringMesh.rotation.y = -Math.PI * 0.18;
    rootGroup.add(ringMesh);

    // Subtle node particles
    const particleCount = 48;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i += 1) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / particleCount);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const radius = 2.2 + (i % 3) * 0.18;
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: brightHex,
      size: 0.045,
      transparent: true,
      opacity: 0.75,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    rootGroup.add(particles);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.85);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(brightHex, 2.2);
    keyLight.position.set(3, 4, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x4c1d95, 1.5);
    rimLight.position.set(-4, -3, -2);
    scene.add(rimLight);

    let targetX = 0;
    let targetY = 0;

    const onPointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      const ny = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1;
      targetX = Math.max(-0.45, Math.min(0.45, nx * 0.35));
      targetY = Math.max(-0.45, Math.min(0.45, ny * 0.35));
    };

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 360;
      const h = container.clientHeight || 360;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();

    const renderLoop = () => {
      frameId = window.requestAnimationFrame(renderLoop);
      if (!isVisible || document.hidden) return;

      const t = clock.getElapsedTime();
      outerMesh.rotation.y = t * 0.18;
      outerMesh.rotation.x = Math.sin(t * 0.25) * 0.18;

      innerMesh.rotation.y = -t * 0.32;
      innerMesh.rotation.z = t * 0.14;

      ringMesh.rotation.z = t * 0.12;
      particles.rotation.y = -t * 0.08;

      rootGroup.rotation.y += (targetX - rootGroup.rotation.y) * 0.05;
      rootGroup.rotation.x += (targetY - rootGroup.rotation.x) * 0.05;

      renderer.render(scene, camera);
    };

    renderLoop();

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      observer.disconnect();

      outerGeo.dispose();
      wireframeGeo.dispose();
      wireframeMat.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();
      if (renderer.domElement && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [reducedMotion, theme]);

  if (reducedMotion || webglFailed) {
    return <StaticFallback theme={theme} />;
  }

  return (
    <div
      ref={containerRef}
      className="h-full w-full min-h-[280px] sm:min-h-[360px]"
      aria-label="Interactive 3D geometric architecture sculpture"
      role="img"
    />
  );
}
