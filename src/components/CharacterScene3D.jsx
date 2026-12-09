import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

function createCodeScreenTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 320;
  const ctx = canvas.getContext('2d');
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;

  const palette = ['#60a5fa', '#38bdf8', '#93c5fd', '#34d399', '#e2e8f0'];
  const lines = Array.from({ length: 16 }, (_, i) => ({
    indent: (i % 4) * 18,
    segments: Array.from({ length: 2 + (i % 3) }, (__, j) => ({
      w: 30 + ((i * 23 + j * 37) % 86),
      color: palette[(i + j) % palette.length],
    })),
  }));

  const draw = (time) => {
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, 512, 320);

    ctx.fillStyle = '#1e293b';
    ctx.fillRect(0, 0, 512, 26);
    ['#f87171', '#fbbf24', '#34d399'].forEach((c, i) => {
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.arc(16 + i * 14, 13, 4, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.fillStyle = '#131d33';
    ctx.fillRect(0, 26, 72, 294);
    for (let i = 0; i < 7; i++) {
      ctx.fillStyle = i === 2 ? '#3e6ff4' : '#334155';
      ctx.fillRect(14, 46 + i * 24, 40 - (i % 3) * 8, 6);
    }

    const scrollOffset = (time * 16) % 272;
    ctx.save();
    ctx.beginPath();
    ctx.rect(84, 34, 416, 274);
    ctx.clip();

    for (let pass = 0; pass < 2; pass++) {
      lines.forEach((line, idx) => {
        const y = 46 + idx * 17 - scrollOffset + pass * 272;
        if (y < 24 || y > 314) return;
        let x = 94 + line.indent;
        line.segments.forEach((seg) => {
          ctx.fillStyle = seg.color;
          ctx.globalAlpha = 0.9;
          ctx.fillRect(x, y, seg.w, 6);
          x += seg.w + 10;
        });
      });
    }

    if (Math.floor(time * 2.6) % 2 === 0) {
      ctx.fillStyle = '#38bdf8';
      ctx.globalAlpha = 1;
      ctx.fillRect(184, 146, 8, 12);
    }
    ctx.restore();
    ctx.globalAlpha = 1;
    texture.needsUpdate = true;
  };

  draw(0);
  return { texture, draw };
}

function createContactShadowTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(256, 256, 20, 256, 256, 240);
  grad.addColorStop(0, 'rgba(14, 23, 48, 0.22)');
  grad.addColorStop(0.35, 'rgba(62, 111, 244, 0.14)');
  grad.addColorStop(0.68, 'rgba(147, 197, 253, 0.06)');
  grad.addColorStop(1, 'rgba(247, 249, 252, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export default function CharacterScene3D({ isLoaded = true }) {
  const containerRef = useRef(null);
  const loadedRef = useRef(isLoaded);

  useEffect(() => {
    loadedRef.current = isLoaded;
  }, [isLoaded]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      34,
      container.clientWidth / container.clientHeight,
      0.1,
      30
    );
    camera.position.set(0, 1.38, 2.25);

    // Lightweight high-FPS renderer (no expensive real-time shadow maps!)
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.25));
    renderer.shadowMap.enabled = false;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.98;
    container.appendChild(renderer.domElement);

    // =========================================================
    // SCULPTURAL 3-POINT STUDIO LIGHTING (Rich depth, NOT washed out!)
    // =========================================================
    scene.add(new THREE.AmbientLight(0xffffff, 0.42));
    scene.add(new THREE.HemisphereLight(0xf8fbff, 0x93c5fd, 0.55));

    // Warm crisp key light from upper front-right for real clay cheek/nose modeling
    const keyLight = new THREE.DirectionalLight(0xfff5e8, 1.75);
    keyLight.position.set(2.4, 3.2, 3.4);
    scene.add(keyLight);

    // Soft cool fill from front-left (keeps shadow side rich & dimensional)
    const fillLight = new THREE.DirectionalLight(0xdbeafe, 0.45);
    fillLight.position.set(-2.8, 1.2, 2.6);
    scene.add(fillLight);

    // Signature cobalt-blue studio rim light carving the hair, ears & sweater edges
    const rimLight = new THREE.SpotLight(0x3e6ff4, 14, 12, Math.PI / 3.0, 0.8, 1.2);
    rimLight.position.set(-2.1, 2.7, -1.9);
    scene.add(rimLight);

    const skyRim = new THREE.PointLight(0x60a5fa, 5.5, 9, 1.4);
    skyRim.position.set(2.1, 2.0, -1.5);
    scene.add(skyRim);

    // Soft baked radial contact shadow decal (zero shadowMap GPU cost!)
    const floorTex = createContactShadowTexture();
    const floorShadow = new THREE.Mesh(
      new THREE.PlaneGeometry(4.4, 4.4),
      new THREE.MeshBasicMaterial({ map: floorTex, transparent: true, depthWrite: false })
    );
    floorShadow.rotation.x = -Math.PI / 2;
    floorShadow.position.set(0, -0.002, 0.25);
    scene.add(floorShadow);

    // =========================================================
    // LOAD OPTIMIZED BLENDER 5.3.1 GLB (13 meshes, ~1.0 MB!)
    // =========================================================
    const mainScreen = createCodeScreenTexture();
    let charRoot = null;
    let headPivot = null;
    let eyelidL = null;
    let eyelidR = null;
    let pupilL = null;
    let pupilR = null;
    let leftHandPivot = null;
    let rightHandPivot = null;
    let deskGroup = null;
    let leftHandBaseY = 0.785;
    let rightHandBaseY = 0.785;
    let charBaseY = 0;
    let isDisposed = false;

    const loader = new GLTFLoader();
    loader.load('/models/naufal_avatar.glb?v=10', (gltf) => {
      if (isDisposed) return;

      const root = gltf.scene;
      root.traverse((obj) => {
        if (obj.isMesh && obj.name === 'Monitor_Screen') {
          obj.material = new THREE.MeshBasicMaterial({ map: mainScreen.texture });
        }
      });

      charRoot = root.getObjectByName('CharacterRoot');
      headPivot = root.getObjectByName('HeadPivot');
      eyelidL = root.getObjectByName('EyelidPivot_L');
      eyelidR = root.getObjectByName('EyelidPivot_R');
      pupilL = root.getObjectByName('PupilPivot_L');
      pupilR = root.getObjectByName('PupilPivot_R');
      leftHandPivot = root.getObjectByName('LeftHandPivot');
      rightHandPivot = root.getObjectByName('RightHandPivot');
      deskGroup = root.getObjectByName('DeskGroup');

      if (charRoot) charBaseY = charRoot.position.y;
      if (leftHandPivot) leftHandBaseY = leftHandPivot.position.y;
      if (rightHandPivot) rightHandBaseY = rightHandPivot.position.y;
      if (deskGroup) deskGroup.visible = false;

      scene.add(root);
    });

    // =========================================================
    // MOUSE TRACKING & SCROLL CHOREOGRAPHY
    // =========================================================
    let mouseX = 0;
    let mouseY = 0;
    const onMouseMove = (e) => {
      mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      mouseY = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    let stageProgress = 0;
    let isSceneActive = true;
    const updateScroll = () => {
      const aboutEl = document.getElementById('about');
      const whatEl = document.getElementById('what-i-do');
      const expEl = document.getElementById('experience');
      const y = window.scrollY;
      const vh = window.innerHeight || 800;

      const aboutTop = aboutEl ? aboutEl.getBoundingClientRect().top + y : vh;
      const whatTop = whatEl ? whatEl.getBoundingClientRect().top + y : vh * 2;
      const expTop = expEl ? expEl.getBoundingClientRect().top + y : vh * 3;

      if (y <= aboutTop) {
        stageProgress = Math.max(0, y / Math.max(1, aboutTop));
      } else if (y <= whatTop) {
        stageProgress = 1 + (y - aboutTop) / Math.max(1, whatTop - aboutTop);
      } else {
        stageProgress = 2 + (y - whatTop) / Math.max(1, expTop - whatTop);
      }

      const isMobile = window.innerWidth < 768;
      const fadeStart = isMobile ? 0.52 : 2.18;
      const fadeEnd = isMobile ? 1.0 : 2.82;
      let opacity = 1;
      if (stageProgress > fadeStart) {
        opacity = Math.max(0, 1 - (stageProgress - fadeStart) / (fadeEnd - fadeStart));
      }
      isSceneActive = opacity > 0.01;
      container.style.opacity = opacity.toFixed(3);
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });

    const onResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
      updateScroll();
    };
    window.addEventListener('resize', onResize);

    const targetCamPos = new THREE.Vector3(0, 1.24, 1.48);
    const targetLookAt = new THREE.Vector3(0, 1.16, 0.0);
    const currentLookAt = new THREE.Vector3(0, 1.16, 0.0);

    let animId;
    const clock = new THREE.Clock();
    let lastScreenDraw = 0;

    // Natural blinking state machine (supports realistic occasional double-blinks!)
    let nextBlinkAt = 2.2;
    let blinkProgress = -1; // -1 = eyes open, 0..1 = actively blinking
    const BLINK_DURATION = 0.16;

    const animate = () => {
      animId = requestAnimationFrame(animate);
      if (!isSceneActive) return;

      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.elapsedTime;
      const isMobile = window.innerWidth < 768;

      if (deskGroup) {
        const deskVis = THREE.MathUtils.clamp((stageProgress - 0.42) / 0.52, 0, 1);
        deskGroup.visible = deskVis > 0.02;
        deskGroup.position.y = THREE.MathUtils.lerp(-0.35, 0, deskVis);
        deskGroup.scale.setScalar(THREE.MathUtils.lerp(0.86, 1, deskVis));
      }

      if (!loadedRef.current) {
        targetCamPos.set(0, 1.38, 2.25);
        targetLookAt.set(0, 1.16, 0);
      } else if (isMobile) {
        targetCamPos.set(0, 1.22, 1.75);
        targetLookAt.set(0, 1.14, 0);
      } else if (stageProgress < 1.0) {
        const p = Math.min(1, stageProgress);
        const ease = p * p * (3 - 2 * p);
        targetCamPos.set(
          THREE.MathUtils.lerp(0.0, 0.56, ease) + mouseX * 0.08 * (1 - ease * 0.35),
          THREE.MathUtils.lerp(1.24, 1.18, ease) - mouseY * 0.05,
          THREE.MathUtils.lerp(1.48, 2.22, ease)
        );
        targetLookAt.set(
          THREE.MathUtils.lerp(0.0, 0.52, ease),
          THREE.MathUtils.lerp(1.16, 1.02, ease),
          THREE.MathUtils.lerp(0.0, 0.06, ease)
        );
      } else {
        const p = Math.min(1, stageProgress - 1.0);
        const ease = p * p * (3 - 2 * p);
        targetCamPos.set(
          THREE.MathUtils.lerp(0.56, -1.95, ease) + mouseX * 0.08,
          THREE.MathUtils.lerp(1.18, 1.24, ease) - mouseY * 0.05,
          THREE.MathUtils.lerp(2.22, 2.38, ease)
        );
        targetLookAt.set(
          THREE.MathUtils.lerp(0.52, 0.42, ease),
          THREE.MathUtils.lerp(1.02, 0.78, ease),
          THREE.MathUtils.lerp(0.06, 0.35, ease)
        );
      }

      camera.position.lerp(targetCamPos, 0.07);
      currentLookAt.lerp(targetLookAt, 0.07);
      camera.lookAt(currentLookAt);

      // Head & eye-pupil tracking
      const codingBias = THREE.MathUtils.clamp((stageProgress - 1.35) / 0.5, 0, 1);
      if (headPivot) {
        const desiredY = THREE.MathUtils.lerp(
          THREE.MathUtils.clamp(mouseX * 0.42, -0.45, 0.45),
          mouseX * 0.14,
          codingBias
        );
        const desiredX = THREE.MathUtils.lerp(
          THREE.MathUtils.clamp(mouseY * 0.2, -0.18, 0.22),
          0.12 + mouseY * 0.07,
          codingBias
        );
        headPivot.rotation.y += (desiredY - headPivot.rotation.y) * 0.09;
        headPivot.rotation.x += (desiredX - headPivot.rotation.x) * 0.09;
      }

      // Expressive subtle pupil tracking inside the eyeballs
      if (pupilL && pupilR) {
        const pRotY = THREE.MathUtils.clamp(mouseX * 0.28, -0.32, 0.32);
        const pRotX = THREE.MathUtils.clamp(mouseY * 0.18, -0.2, 0.2);
        pupilL.rotation.y += (pRotY - pupilL.rotation.y) * 0.14;
        pupilL.rotation.x += (pRotX - pupilL.rotation.x) * 0.14;
        pupilR.rotation.y = pupilL.rotation.y;
        pupilR.rotation.x = pupilL.rotation.x;
      }

      // Smooth Natural Blinking Animation (EyelidPivot_L / R)
      if (t >= nextBlinkAt && blinkProgress < 0) {
        blinkProgress = 0;
        // Occasional quick natural double-blink (20% chance)
        nextBlinkAt = t + (Math.random() < 0.2 ? 0.32 : 2.6 + Math.random() * 2.8);
      }
      if (blinkProgress >= 0) {
        blinkProgress += dt / BLINK_DURATION;
        if (blinkProgress >= 1) {
          blinkProgress = -1;
          if (eyelidL) eyelidL.rotation.x = 0;
          if (eyelidR) eyelidR.rotation.x = 0;
        } else {
          // Smooth fast close & open curve: sin(pi * p)
          const lidAngle = Math.sin(blinkProgress * Math.PI) * 0.92;
          if (eyelidL) eyelidL.rotation.x = lidAngle;
          if (eyelidR) eyelidR.rotation.x = lidAngle;
        }
      }

      // Breathing & typing hands
      if (charRoot) {
        charRoot.position.y = charBaseY + Math.sin(t * 1.8) * 0.006;
      }
      if (leftHandPivot) {
        leftHandPivot.position.y = leftHandBaseY + Math.sin(t * 9.5) * 0.008;
      }
      if (rightHandPivot) {
        rightHandPivot.position.y = rightHandBaseY + Math.cos(t * 11.2) * 0.008;
      }

      // Only redraw monitor canvas when DeskGroup is actually visible!
      if (deskGroup && deskGroup.visible && t - lastScreenDraw > 0.1) {
        mainScreen.draw(t);
        lastScreenDraw = t;
      }

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      isDisposed = true;
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', onResize);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material.dispose();
        }
      });
      mainScreen.texture.dispose();
      floorTex.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-10 pointer-events-none transition-opacity duration-300"
      aria-hidden="true"
    />
  );
}
