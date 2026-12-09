import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

const TECH_CATALOG = [
  { id: 'js', label: 'JavaScript (ES6)', category: 'Language', accent: '#EAB308' },
  { id: 'react', label: 'React.js', category: 'Frontend', accent: '#38BDF8' },
  { id: 'go', label: 'Golang', category: 'Backend', accent: '#00ADD8' },
  { id: 'python', label: 'Python', category: 'Language', accent: '#3776AB' },
  { id: 'fastapi', label: 'FastAPI', category: 'Backend API', accent: '#009688' },
  { id: 'docker', label: 'Docker', category: 'DevOps', accent: '#2496ED' },
  { id: 'tailwind', label: 'Tailwind CSS', category: 'Styling', accent: '#06B6D4' },
  { id: 'sql', label: 'SQL', category: 'Database', accent: '#3E6FF4' },
  { id: 'gin', label: 'Gin Framework', category: 'Go Web', accent: '#0284C7' },
  { id: 'mv3', label: 'Chrome Extension MV3', category: 'Web Security', accent: '#3E6FF4' },
  { id: 'cpp', label: 'C / C++', category: 'Systems', accent: '#1D4ED8' },
  { id: 'git', label: 'Git & GitHub', category: 'Version Control', accent: '#F05032' },
  { id: 'streamlit', label: 'Streamlit', category: 'Data Apps', accent: '#2563EB' },
  { id: 'htmlcss', label: 'HTML & CSS', category: 'Web Core', accent: '#3E6FF4' },
];

// 18 billiard balls — dense visual cluster with ultra-fast 60fps physics & GPU rendering
const BALL_SPECS = [
  { id: 'go', r: 1.04 },
  { id: 'react', r: 1.0 },
  { id: 'js', r: 1.02 },
  { id: 'python', r: 0.98 },
  { id: 'fastapi', r: 0.96 },
  { id: 'docker', r: 0.94 },
  { id: 'tailwind', r: 0.94 },
  { id: 'sql', r: 0.92 },
  { id: 'gin', r: 0.90 },
  { id: 'mv3', r: 0.92 },
  { id: 'cpp', r: 0.88 },
  { id: 'git', r: 0.88 },
  { id: 'streamlit', r: 0.86 },
  { id: 'htmlcss', r: 0.86 },
  { id: 'react', r: 0.88 },
  { id: 'go', r: 0.86 },
  { id: 'js', r: 0.84 },
  { id: 'python', r: 0.84 },
];

function drawTechGraphic(ctx, id, cx, cy, scale) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);

  switch (id) {
    case 'js': {
      ctx.fillStyle = '#F7DF1E';
      ctx.beginPath();
      ctx.roundRect(-84, -84, 168, 168, 20);
      ctx.fill();
      ctx.fillStyle = '#111827';
      ctx.font = '800 94px "Space Grotesk", system-ui, sans-serif';
      ctx.textAlign = 'right';
      ctx.textBaseline = 'bottom';
      ctx.fillText('JS', 72, 74);
      break;
    }
    case 'react': {
      ctx.strokeStyle = '#38BDF8';
      ctx.lineWidth = 9;
      for (let i = 0; i < 3; i++) {
        ctx.save();
        ctx.rotate((i * Math.PI) / 3);
        ctx.beginPath();
        ctx.ellipse(0, -12, 76, 28, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
      ctx.fillStyle = '#38BDF8';
      ctx.beginPath();
      ctx.arc(0, -12, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#0E1730';
      ctx.font = '700 32px "Space Grotesk", system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('React', 0, 82);
      break;
    }
    case 'go': {
      ctx.fillStyle = '#00ADD8';
      ctx.fillRect(-94, -22, 34, 9);
      ctx.fillRect(-102, 0, 42, 9);
      ctx.fillRect(-90, 22, 30, 9);
      ctx.font = 'italic 800 108px "Space Grotesk", system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('GO', 20, 4);
      break;
    }
    case 'python': {
      ctx.fillStyle = '#3776AB';
      ctx.beginPath();
      ctx.roundRect(-64, -76, 86, 70, 24);
      ctx.fill();
      ctx.fillStyle = '#FFD43B';
      ctx.beginPath();
      ctx.roundRect(-22, -2, 86, 70, 24);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(-36, -50, 9, 0, Math.PI * 2);
      ctx.arc(36, 42, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#0E1730';
      ctx.font = '700 28px "Space Grotesk", system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Python', 0, 98);
      break;
    }
    case 'fastapi': {
      ctx.fillStyle = '#009688';
      ctx.beginPath();
      ctx.arc(0, -12, 72, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.moveTo(10, -56);
      ctx.lineTo(-32, -4);
      ctx.lineTo(-2, -4);
      ctx.lineTo(-14, 34);
      ctx.lineTo(34, -20);
      ctx.lineTo(4, -20);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#0E1730';
      ctx.font = '700 28px "Space Grotesk", system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('FastAPI', 0, 90);
      break;
    }
    case 'docker': {
      ctx.fillStyle = '#2496ED';
      [
        [-48, -46], [-22, -46], [4, -46],
        [-22, -72], [4, -72], [30, -46],
      ].forEach(([bx, by]) => {
        ctx.beginPath();
        ctx.roundRect(bx, by, 21, 21, 4);
        ctx.fill();
      });
      ctx.beginPath();
      ctx.moveTo(-76, -18);
      ctx.lineTo(74, -18);
      ctx.quadraticCurveTo(66, 46, -12, 46);
      ctx.quadraticCurveTo(-74, 46, -76, -18);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(38, 4, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#0E1730';
      ctx.font = '700 28px "Space Grotesk", system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Docker', 0, 86);
      break;
    }
    case 'tailwind': {
      ctx.fillStyle = '#06B6D4';
      const drawWave = (ox, oy) => {
        ctx.beginPath();
        ctx.moveTo(ox - 54, oy + 6);
        ctx.bezierCurveTo(ox - 40, oy - 34, ox - 8, oy - 34, ox + 4, oy - 8);
        ctx.bezierCurveTo(ox + 16, oy + 16, ox + 40, oy + 14, ox + 54, oy - 16);
        ctx.bezierCurveTo(ox + 42, oy + 28, ox + 10, oy + 28, ox - 2, oy + 4);
        ctx.bezierCurveTo(ox - 14, oy - 18, ox - 38, oy - 16, ox - 54, oy + 6);
        ctx.fill();
      };
      drawWave(8, -28);
      drawWave(-10, 12);
      ctx.fillStyle = '#0E1730';
      ctx.font = '700 26px "Space Grotesk", system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Tailwind', 0, 84);
      break;
    }
    case 'sql': {
      ctx.fillStyle = '#3E6FF4';
      ctx.beginPath();
      ctx.roundRect(-84, -84, 168, 168, 22);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '800 72px "Space Grotesk", system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('SQL', 0, 4);
      break;
    }
    case 'gin': {
      ctx.strokeStyle = '#0284C7';
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.arc(0, 0, 78, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#0E1730';
      ctx.font = '700 74px "Space Grotesk", system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('gin', 0, 2);
      break;
    }
    case 'mv3': {
      ctx.fillStyle = '#3E6FF4';
      ctx.beginPath();
      ctx.moveTo(0, -76);
      ctx.lineTo(66, -46);
      ctx.lineTo(56, 18);
      ctx.quadraticCurveTo(34, 62, 0, 78);
      ctx.quadraticCurveTo(-34, 62, -56, 18);
      ctx.lineTo(-66, -46);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '800 44px "Space Grotesk", system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('MV3', 0, 2);
      break;
    }
    case 'cpp': {
      ctx.fillStyle = '#1D4ED8';
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3 - Math.PI / 6;
        const px = Math.cos(a) * 82;
        const py = Math.sin(a) * 82;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '800 56px "Space Grotesk", system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('C++', 0, 4);
      break;
    }
    case 'git': {
      ctx.save();
      ctx.rotate(Math.PI / 4);
      ctx.fillStyle = '#F05032';
      ctx.beginPath();
      ctx.roundRect(-58, -58, 116, 116, 16);
      ctx.fill();
      ctx.restore();
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.moveTo(-24, -26);
      ctx.lineTo(14, 12);
      ctx.moveTo(0, -2);
      ctx.lineTo(0, 34);
      ctx.stroke();
      ctx.fillStyle = '#FFFFFF';
      [[0, -2], [0, 34], [24, 22]].forEach(([gx, gy]) => {
        ctx.beginPath();
        ctx.arc(gx, gy, 11, 0, Math.PI * 2);
        ctx.fill();
      });
      break;
    }
    case 'streamlit': {
      ctx.fillStyle = '#3E6FF4';
      ctx.beginPath();
      ctx.moveTo(-72, 24);
      ctx.lineTo(-48, -42);
      ctx.lineTo(0, -4);
      ctx.lineTo(48, -42);
      ctx.lineTo(72, 24);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#0E1730';
      ctx.font = '700 26px "Space Grotesk", system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Streamlit', 0, 68);
      break;
    }
    default: {
      ctx.fillStyle = '#0E1730';
      ctx.font = '800 54px "Space Grotesk", system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('</>', 0, -14);
      ctx.fillStyle = '#3E6FF4';
      ctx.font = '700 28px "Space Grotesk", system-ui, sans-serif';
      ctx.fillText('HTML • CSS', 0, 50);
      break;
    }
  }
  ctx.restore();
}

function createBilliardTexture(id) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  const bg = ctx.createLinearGradient(0, 0, 0, 256);
  bg.addColorStop(0, '#FFFFFF');
  bg.addColorStop(0.55, '#F8FAFC');
  bg.addColorStop(1, '#E2E8F0');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 256);

  drawTechGraphic(ctx, id, 128, 128, 0.54);
  drawTechGraphic(ctx, id, 384, 128, 0.54);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export default function TechStack3D() {
  const mountRef = useRef(null);
  const [hoveredTech, setHoveredTech] = useState(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      34,
      container.clientWidth / container.clientHeight,
      0.1,
      40
    );
    camera.position.set(0, 0.1, 13.4);

    // Zero shadowMap + capped DPR for effortless 60fps
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.25));
    renderer.shadowMap.enabled = false;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;
    container.appendChild(renderer.domElement);

    // Crisp glossy specular lighting using fast MeshPhong/Standard specular sheen (NO heavy RoomEnvironment!)
    scene.add(new THREE.AmbientLight(0xffffff, 0.68));
    scene.add(new THREE.HemisphereLight(0xffffff, 0xcbd5e1, 0.65));

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.55);
    keyLight.position.set(5, 8, 10);
    scene.add(keyLight);

    const cobaltRim = new THREE.PointLight(0x3e6ff4, 14, 24, 1.4);
    cobaltRim.position.set(-7, 4, 4);
    scene.add(cobaltRim);

    const skyRim = new THREE.PointLight(0x7dd3fc, 11, 24, 1.4);
    skyRim.position.set(7, -4, 5);
    scene.add(skyRim);

    const cueOrb = new THREE.Mesh(
      new THREE.SphereGeometry(0.45, 20, 20),
      new THREE.MeshBasicMaterial({ color: 0x3e6ff4, transparent: true, opacity: 0.85 })
    );
    const cueHalo = new THREE.Mesh(
      new THREE.SphereGeometry(0.7, 16, 16),
      new THREE.MeshBasicMaterial({ color: 0x60a5fa, transparent: true, opacity: 0.24 })
    );
    cueOrb.add(cueHalo);
    cueOrb.visible = false;
    scene.add(cueOrb);

    const textureCache = new Map();
    const getTexture = (id) => {
      if (!textureCache.has(id)) textureCache.set(id, createBilliardTexture(id));
      return textureCache.get(id);
    };

    const techMap = new Map(TECH_CATALOG.map((t) => [t.id, t]));
    const spheres = [];
    const sharedGeo = new THREE.SphereGeometry(1, 24, 24); // Single shared geometry!
    const materials = [];

    BALL_SPECS.forEach((spec, i) => {
      // MeshPhongMaterial with high shininess creates razor-sharp phenolic billiard ball specular highlights at 1/4th the GPU cost!
      const mat = new THREE.MeshPhongMaterial({
        map: getTexture(spec.id),
        specular: new THREE.Color(0xffffff),
        shininess: 140,
      });
      materials.push(mat);

      const mesh = new THREE.Mesh(sharedGeo, mat);
      mesh.scale.setScalar(spec.r);
      mesh.userData = { tech: techMap.get(spec.id) };

      const phi = Math.acos(1 - (2 * (i + 0.5)) / BALL_SPECS.length);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const dist = 1.6 + (i % 4) * 0.62;
      mesh.position.set(
        Math.sin(phi) * Math.cos(theta) * dist * 1.32,
        Math.cos(phi) * dist * 0.78 - 0.15,
        Math.sin(phi) * Math.sin(theta) * dist * 0.72
      );
      mesh.quaternion.setFromEuler(
        new THREE.Euler(
          (Math.random() - 0.5) * 1.4,
          (Math.random() - 0.5) * Math.PI * 2,
          (Math.random() - 0.5) * 1.2
        )
      );
      scene.add(mesh);

      spheres.push({
        mesh,
        vel: new THREE.Vector3(
          (Math.random() - 0.5) * 0.02,
          (Math.random() - 0.5) * 0.02,
          (Math.random() - 0.5) * 0.015
        ),
        radius: spec.r,
      });
    });

    const pointer3D = new THREE.Vector3(0, 0, 1.5);
    const pointerNDC = new THREE.Vector2(99, 99);
    const raycaster = new THREE.Raycaster();
    let pointerActive = false;
    let lastRaycast = 0;

    const onPointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      pointerNDC.set(nx, ny);
      pointer3D.set(nx * 5.6, ny * 3.0, 1.65);
      pointerActive = true;
      cueOrb.visible = true;

      const now = performance.now();
      if (now - lastRaycast > 60) {
        lastRaycast = now;
        raycaster.setFromCamera(pointerNDC, camera);
        const hits = raycaster.intersectObjects(spheres.map((s) => s.mesh));
        if (hits.length > 0) {
          const hitTech = hits[0].object.userData.tech;
          setHoveredTech((prev) => (prev?.label === hitTech.label ? prev : hitTech));
        } else {
          setHoveredTech((prev) => (prev ? null : prev));
        }
      }
    };

    const onPointerLeave = () => {
      pointerActive = false;
      cueOrb.visible = false;
      setHoveredTech(null);
    };

    const onPointerDown = () => {
      const impulse = new THREE.Vector3();
      spheres.forEach((s) => {
        impulse.subVectors(s.mesh.position, cueOrb.position);
        const d = impulse.length();
        if (d < 5.0 && d > 0.001) {
          impulse.normalize().multiplyScalar((5.0 - d) * 0.085);
          s.vel.add(impulse);
        }
      });
    };

    let lastScrollY = window.scrollY;
    const onScroll = () => {
      const delta = THREE.MathUtils.clamp((window.scrollY - lastScrollY) * 0.002, -0.07, 0.07);
      lastScrollY = window.scrollY;
      if (Math.abs(delta) > 0.002) {
        spheres.forEach((s) => {
          s.vel.y += delta * (0.65 + Math.random() * 0.6);
        });
      }
    };

    container.addEventListener('pointermove', onPointerMove);
    container.addEventListener('pointerleave', onPointerLeave);
    container.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('scroll', onScroll, { passive: true });

    const onResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener('resize', onResize);

    let isVisible = false;
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? false;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    let animId;
    const diff = new THREE.Vector3();
    const relVec = new THREE.Vector3();
    const rollAxis = new THREE.Vector3();
    const rollQuat = new THREE.Quaternion();
    const zAxis = new THREE.Vector3(0, 0, 1);
    const idleAxis = new THREE.Vector3(0.2, 1, 0.1).normalize();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      if (!isVisible) return;

      if (pointerActive) {
        cueOrb.position.lerp(pointer3D, 0.25);
      }

      for (let i = 0; i < spheres.length; i++) {
        const a = spheres[i];
        a.vel.x += -a.mesh.position.x * 0.0042;
        a.vel.y += -(a.mesh.position.y + 0.12) * 0.0058;
        a.vel.z += -a.mesh.position.z * 0.0068;

        if (pointerActive) {
          diff.subVectors(a.mesh.position, cueOrb.position);
          const d = diff.length();
          const minCueDist = a.radius + 1.35;
          if (d < minCueDist && d > 0.001) {
            diff.normalize().multiplyScalar((minCueDist - d) * 0.055);
            a.vel.add(diff);
          }
        }
      }

      for (let pass = 0; pass < 2; pass++) {
        for (let i = 0; i < spheres.length; i++) {
          const a = spheres[i];
          for (let j = i + 1; j < spheres.length; j++) {
            const b = spheres[j];
            diff.subVectors(a.mesh.position, b.mesh.position);
            const dist = diff.length();
            const minDist = a.radius + b.radius + 0.025;
            if (dist < minDist && dist > 0.0001) {
              const overlap = (minDist - dist) * 0.5;
              diff.normalize();
              a.mesh.position.addScaledVector(diff, overlap);
              b.mesh.position.addScaledVector(diff, -overlap);

              if (pass === 0) {
                relVec.subVectors(a.vel, b.vel);
                const relVel = relVec.dot(diff);
                if (relVel < 0) {
                  const impulse = -relVel * 0.62;
                  a.vel.addScaledVector(diff, impulse);
                  b.vel.addScaledVector(diff, -impulse);
                }
              }
            }
          }
        }
      }

      for (let i = 0; i < spheres.length; i++) {
        const a = spheres[i];
        a.vel.multiplyScalar(0.93);
        a.mesh.position.add(a.vel);

        const speed = a.vel.length();
        if (speed > 0.0005) {
          rollAxis.crossVectors(zAxis, a.vel).normalize();
          if (rollAxis.lengthSq() > 0.0001) {
            rollQuat.setFromAxisAngle(rollAxis, speed / a.radius);
            a.mesh.quaternion.premultiply(rollQuat);
          }
        } else {
          rollQuat.setFromAxisAngle(idleAxis, 0.0018);
          a.mesh.quaternion.premultiply(rollQuat);
        }
      }

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      observer.disconnect();
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerleave', onPointerLeave);
      container.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      sharedGeo.dispose();
      materials.forEach((m) => m.dispose());
      textureCache.forEach((t) => t.dispose());
      cueOrb.geometry.dispose();
      cueOrb.material.dispose();
      cueHalo.geometry.dispose();
      cueHalo.material.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <section
      id="techstack"
      className="relative z-20 py-20 md:py-28 px-4 sm:px-8 max-w-7xl mx-auto overflow-hidden"
    >
      <div className="relative min-h-[540px] sm:min-h-[620px] md:min-h-[680px] flex flex-col items-center justify-center">
        <div
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[480px] h-[480px] rounded-full bg-[#3E6FF4]/10 blur-[100px]"
          aria-hidden="true"
        />

        <div className="pointer-events-none absolute top-4 sm:top-8 left-0 right-0 z-0 text-center select-none">
          <p className="text-xs tracking-[0.3em] text-[#3E6FF4] font-semibold mb-2">
            INTERACTIVE 3D BILLIARD CLUSTER
          </p>
          <h2 className="font-display text-5xl sm:text-7xl md:text-[5.8rem] font-semibold tracking-[0.06em] text-[#0E1730] leading-none">
            MY <span className="text-[#3E6FF4]">TECHSTACK</span>
          </h2>
        </div>

        <div
          ref={mountRef}
          data-cursor="disable"
          className="relative z-10 w-full h-[500px] sm:h-[580px] md:h-[640px] mt-10 sm:mt-14 cursor-grab active:cursor-grabbing"
        />

        <div className="relative z-20 -mt-4 flex flex-col items-center gap-2 min-h-[44px]">
          {hoveredTech ? (
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white border border-[#3E6FF4]/40 shadow-md shadow-blue-900/10">
              <span
                className="w-2.5 h-2.5 rounded-full"
                style={{ backgroundColor: hoveredTech.accent }}
              />
              <span className="font-display text-sm font-bold text-[#0E1730]">
                {hoveredTech.label}
              </span>
              <span className="text-xs font-medium text-slate-400">
                &bull; {hoveredTech.category}
              </span>
            </div>
          ) : (
            <p className="text-xs text-slate-400 tracking-wide">
              Arahkan kursor untuk mendorong bola &bull; Klik untuk scatter seperti break shot
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
