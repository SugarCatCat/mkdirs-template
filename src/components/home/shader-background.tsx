'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import fragmentShader from './shaders/fragment.glsl';

export default function ShaderBackground() {
  const containerRef = useRef(null);

  useEffect(() => {
    const variation = 0;

    // Scene setup
    const scene = new THREE.Scene();
    const vMouse = new THREE.Vector2();
    const vMouseDamp = new THREE.Vector2();
    const vResolution = new THREE.Vector2();

    // Get container dimensions
    const container = containerRef.current;
    if (!container) return;

    // Clear any existing canvas elements
    while (container.firstChild) {
      container.removeChild(container.firstChild);
    }

    let w = container.clientWidth;
    let h = container.clientHeight;

    // Orthographic camera setup
    const aspect = w / h;
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 1000);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true
    });
    container.appendChild(renderer.domElement);

    const onPointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      vMouse.set(
        e.clientX - rect.left,
        e.clientY - rect.top
      );
    }
    container.addEventListener('mousemove', onPointerMove);
    container.addEventListener('pointermove', onPointerMove);

    // Plane geometry covering the container
    const geo = new THREE.PlaneGeometry(1, 1);

    // Shader material creation
    const mat = new THREE.ShaderMaterial({
      vertexShader: /* glsl */`
        varying vec2 v_texcoord;
        void main() {
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            v_texcoord = uv;
        }`,
      fragmentShader,
      uniforms: {
        u_mouse: { value: vMouseDamp },
        u_resolution: { value: vResolution },
        u_pixelRatio: { value: 2 }
      },
      defines: {
        VAR: variation
      },
      transparent: true
    });

    // Mesh creation
    const quad = new THREE.Mesh(geo, mat);
    scene.add(quad);

    camera.position.z = 1;

    let animationFrameId;
    let time, lastTime = 0;
    const update = () => {
      time = performance.now() * 0.001;
      const dt = time - lastTime;
      lastTime = time;

      for (const k in vMouse) {
        if (k == 'x' || k == 'y') vMouseDamp[k] = THREE.MathUtils.damp(vMouseDamp[k], vMouse[k], 8, dt);
      }

      animationFrameId = requestAnimationFrame(update);
      renderer.render(scene, camera);
    };

    const resize = () => {
      w = container.clientWidth;
      h = container.clientHeight;
      
      const dpr = Math.min(window.devicePixelRatio, 2);
      
      renderer.setSize(w, h);
      renderer.setPixelRatio(dpr);
      
      // 修改相机视口以保持宽高比
      const aspect = w / h;
      camera.left = -aspect;
      camera.right = aspect;
      camera.top = 1;
      camera.bottom = -1;
      camera.updateProjectionMatrix();
      
      // 调整平面大小以匹配视口
      quad.scale.set(2 * aspect, 2, 1);
      vResolution.set(w, h).multiplyScalar(dpr);
      mat.uniforms.u_pixelRatio.value = dpr;
    };

    resize();
    update();

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    return () => {
      resizeObserver.disconnect();
      container.removeEventListener('mousemove', onPointerMove);
      container.removeEventListener('pointermove', onPointerMove);
      cancelAnimationFrame(animationFrameId);
      renderer.dispose();
      renderer.forceContextLoss();
      scene.clear();
      geo.dispose();
      mat.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div 
      ref={containerRef} 
      style={{ 
        pointerEvents: 'none',
        width: '100%',
        height: '100%'
      }}
    />
  );
}
