"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export default function ThreeMotionLab() {
  const mountRef = useRef<HTMLDivElement>(null);
  const speedRef = useRef(2.5);
  const runningRef = useRef(false);
  const distanceRef = useRef(0);
  const elapsedRef = useRef(0);
  const finishedRef = useRef(false);
  const [speed, setSpeed] = useState(2.5);
  const [running, setRunning] = useState(false);
  const [distance, setDistance] = useState(0);
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    speedRef.current = speed;
  }, [speed]);

  useEffect(() => {
    runningRef.current = running;
  }, [running]);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const scene = new THREE.Scene();
    scene.background = null;

    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(0, 5.5, 9.8);
    camera.lookAt(0, 0, 0);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      const fallback = document.createElement("div");
      fallback.className = "motion-canvas-fallback";
      fallback.setAttribute("role", "status");
      fallback.textContent =
        "This browser cannot display the 3D view. Use the speed control, distance readings and formula below to explore the same constant-speed model.";
      mount.replaceChildren(fallback);
      return () => {
        if (fallback.parentElement === mount) mount.removeChild(fallback);
      };
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    const ambient = new THREE.AmbientLight(0xffffff, 1.65);
    scene.add(ambient);
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.3);
    keyLight.position.set(-4, 8, 5);
    scene.add(keyLight);

    const trackMaterial = new THREE.MeshStandardMaterial({ color: 0xd6dcef, roughness: 0.9 });
    const track = new THREE.Mesh(new THREE.BoxGeometry(10.2, 0.08, 0.42), trackMaterial);
    track.position.y = -0.2;
    scene.add(track);

    const railMaterial = new THREE.MeshStandardMaterial({ color: 0x9ba8d1, roughness: 0.75 });
    for (const z of [-0.3, 0.3]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(10.2, 0.035, 0.035), railMaterial);
      rail.position.set(0, -0.12, z);
      scene.add(rail);
    }

    const markerMaterial = new THREE.MeshStandardMaterial({ color: 0x8994bf, roughness: 0.8 });
    for (let index = 0; index <= 10; index += 1) {
      const marker = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.15, 0.56), markerMaterial);
      marker.position.set(-5 + index, -0.1, 0);
      scene.add(marker);
    }

    const ballMaterial = new THREE.MeshStandardMaterial({
      color: 0x5a65ad,
      roughness: 0.3,
      metalness: 0.08,
    });
    const ball = new THREE.Mesh(new THREE.SphereGeometry(0.24, 36, 24), ballMaterial);
    ball.position.set(-5, 0.24, 0);
    scene.add(ball);

    const ballGlow = new THREE.Mesh(
      new THREE.CircleGeometry(0.27, 36),
      new THREE.MeshBasicMaterial({ color: 0x858bd0, transparent: true, opacity: 0.18 }),
    );
    ballGlow.rotation.x = -Math.PI / 2;
    ballGlow.position.set(-5, -0.13, 0);
    scene.add(ballGlow);

    const target = new THREE.Mesh(
      new THREE.BoxGeometry(0.045, 0.42, 0.5),
      new THREE.MeshStandardMaterial({ color: 0xb4a4c9, roughness: 0.7 }),
    );
    target.position.set(5, 0.02, 0);
    scene.add(target);

    let frame = 0;
    let previousTime = 0;
    let lastUiUpdate = 0;

    const resize = () => {
      const width = Math.max(mount.clientWidth, 1);
      const height = Math.max(mount.clientHeight, 1);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(mount);
    resize();

    const animate = (now: number) => {
      frame = window.requestAnimationFrame(animate);
      const delta = previousTime ? Math.min((now - previousTime) / 1000, 0.05) : 0;
      previousTime = now;

      if (runningRef.current && distanceRef.current < 10) {
        distanceRef.current = Math.min(10, distanceRef.current + speedRef.current * delta);
        elapsedRef.current += delta;
        if (distanceRef.current >= 10 && !finishedRef.current) {
          finishedRef.current = true;
          runningRef.current = false;
          setRunning(false);
        }
      }

      const x = -5 + distanceRef.current;
      ball.position.x = x;
      ball.rotation.z -= runningRef.current ? delta * speedRef.current * 1.35 : 0;
      ballGlow.position.x = x;

      if (now - lastUiUpdate > 120) {
        setDistance(distanceRef.current);
        setElapsed(elapsedRef.current);
        lastUiUpdate = now;
      }

      renderer.render(scene, camera);
    };

    frame = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();
          const material = object.material;
          if (Array.isArray(material)) material.forEach((entry) => entry.dispose());
          else material.dispose();
        }
      });
      renderer.dispose();
      if (renderer.domElement.parentElement === mount) mount.removeChild(renderer.domElement);
    };
  }, []);

  const reset = () => {
    distanceRef.current = 0;
    elapsedRef.current = 0;
    finishedRef.current = false;
    runningRef.current = false;
    setRunning(false);
    setDistance(0);
    setElapsed(0);
  };

  const calculatedTime = 10 / speed;

  return (
    <div className="motion-lab">
      <div className="motion-lab-stage">
        <div className="stage-label">CONSTANT SPEED MODEL</div>
        <div className="motion-canvas" ref={mountRef} aria-label="Three-dimensional model of an object travelling along a ten metre track" />
        <div className="track-labels"><span>0 m</span><span>5 m</span><span>10 m</span></div>
      </div>

      <div className="motion-controls">
        <div className="speed-control">
          <div className="control-heading"><label htmlFor="motion-speed">Object speed</label><strong>{speed.toFixed(1)} m/s</strong></div>
          <input id="motion-speed" type="range" min="0.5" max="5" step="0.5" value={speed} onChange={(event) => setSpeed(Number(event.target.value))} />
          <div className="range-labels"><span>0.5 m/s</span><span>5.0 m/s</span></div>
        </div>
        <div className="motion-buttons">
          <button className="button button-primary" type="button" onClick={() => setRunning((value) => !value)} disabled={distance >= 10}>
            {running ? "Pause" : distance >= 10 ? "Finished" : "Run experiment"}
          </button>
          <button className="button button-soft" type="button" onClick={reset}>Reset</button>
        </div>
      </div>

      <div className="motion-readings">
        <div><span>DISTANCE</span><strong>{distance.toFixed(2)} <small>m</small></strong></div>
        <div><span>ELAPSED TIME</span><strong>{elapsed.toFixed(2)} <small>s</small></strong></div>
        <div><span>CALCULATED TIME</span><strong>{calculatedTime.toFixed(2)} <small>s</small></strong></div>
      </div>
      <p className="motion-formula">time = distance ÷ speed = 10 m ÷ {speed.toFixed(1)} m/s</p>
    </div>
  );
}
