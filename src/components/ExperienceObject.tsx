import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

const experienceItems = [
  { title: "商业分析", detail: "以獐子岛为对象开展财务舞弊及商业模式分析。项目性质、本人分工与分析产出仍待补充核实。", color: "#e28a52" },
  { title: "线上运营", detail: "有个人线上运营创业实践；业务形态、具体工作与可核实结果待补充。", color: "#739988" },
  { title: "工程实践", detail: "参与基于 ESP32 的机器人制作与开发；本人负责模块和实现成果待补充。", color: "#102522" },
];

function createBandRing(radius: number, width: number, depth: number) {
  const around = 160;
  const across = 16;
  const positions: number[] = [];
  const indices: number[] = [];
  for (let i = 0; i <= around; i += 1) {
    const angle = (i / around) * Math.PI * 2;
    for (let j = 0; j <= across; j += 1) {
      const section = (j / across) * Math.PI * 2;
      const bandRadius = radius + Math.cos(section) * width * 0.5;
      positions.push(
        Math.cos(angle) * bandRadius,
        Math.sin(angle) * bandRadius,
        Math.sin(section) * depth * 0.5,
      );
    }
  }
  for (let i = 0; i < around; i += 1) {
    for (let j = 0; j < across; j += 1) {
      const a = i * (across + 1) + j;
      const b = a + across + 1;
      indices.push(a, b, a + 1, b, b + 1, a + 1);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

export function ExperienceObject() {
  const hostRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
    } catch {
      host.classList.add("experience-object-fallback");
      return;
    }

    const width = host.clientWidth;
    const height = host.clientHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.6));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    renderer.domElement.setAttribute("aria-hidden", "true");
    host.prepend(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    camera.position.set(0, 0, 5.4);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const environment = new RoomEnvironment();
    scene.environment = pmrem.fromScene(environment, 0.04).texture;
    environment.dispose();
    pmrem.dispose();
    scene.add(new THREE.HemisphereLight(0xe7f0f5, 0x080b0a, 1.35));
    const key = new THREE.DirectionalLight(0xffffff, 7.5);
    key.position.set(-3.5, 2.4, 4);
    scene.add(key);
    const strip = new THREE.DirectionalLight(0xb9d9d2, 8);
    strip.position.set(2, 3.5, 1.2);
    scene.add(strip);
    const warmRim = new THREE.DirectionalLight(0xe28a52, 2.8);
    warmRim.position.set(1, -2, -3);
    scene.add(warmRim);

    const sculpture = new THREE.Group();
    scene.add(sculpture);
    const ringMaterials = [
      new THREE.MeshPhysicalMaterial({ color: 0xe28a52, metalness: 0.78, roughness: 0.23, clearcoat: 0.8, side: THREE.DoubleSide }),
      new THREE.MeshPhysicalMaterial({ color: 0x6eaa91, metalness: 0.76, roughness: 0.24, clearcoat: 0.8, side: THREE.DoubleSide }),
      new THREE.MeshPhysicalMaterial({ color: 0x18352d, metalness: 0.82, roughness: 0.2, clearcoat: 1, side: THREE.DoubleSide }),
    ];
    const rings: THREE.Mesh[] = [];
    ringMaterials.forEach((material, index) => {
      const ring = new THREE.Mesh(createBandRing(1.04 + index * 0.18, 0.24, 0.07), material);
      ring.rotation.set(0.72 + index * 0.58, 0.24 + index * 0.46, index * 0.38);
      ring.userData.baseRotation = ring.rotation.clone();
      sculpture.add(ring);
      rings.push(ring);
    });
    const spindle = new THREE.Group();
    const spindleMaterial = new THREE.MeshPhysicalMaterial({ color: 0xc7a875, metalness: 0.92, roughness: 0.16, clearcoat: 1 });
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.78, 24), ringMaterials[2]);
    shaft.rotation.z = Math.PI / 2;
    spindle.add(shaft);
    const bearing = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.24, 10), spindleMaterial);
    bearing.rotation.z = Math.PI / 2;
    spindle.add(bearing);
    sculpture.add(spindle);
    sculpture.rotation.z = -0.08;

    const floor = new THREE.Mesh(
      new THREE.CircleGeometry(1.25, 64),
      new THREE.MeshBasicMaterial({ color: 0x102522, transparent: true, opacity: 0.08, depthWrite: false }),
    );
    floor.scale.set(1.35, 0.2, 1);
    floor.position.set(0, -1.12, 0);
    scene.add(floor);

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let scrollRotation = 0;
    const onScrollRotation = (event: Event) => {
      scrollRotation = (event as CustomEvent<number>).detail;
      host.dataset.scrollRotation = scrollRotation.toFixed(3);
    };
    window.addEventListener("portfolio:model-rotation", onScrollRotation);
    let frame = 0;
    const render = () => {
      if (document.hidden || paused) return;
      if (!reduceMotion) frame = requestAnimationFrame(render);
      currentX += (targetX - currentX) * (reduceMotion ? 1 : 0.045);
      currentY += (targetY - currentY) * (reduceMotion ? 1 : 0.045);
      sculpture.rotation.y = currentX + scrollRotation * Math.PI * 2.2;
      sculpture.rotation.x = currentY + scrollRotation * Math.PI * 1.25;
      sculpture.rotation.z = -0.08 + scrollRotation * Math.PI * 0.8;
      rings.forEach((ring) => {
        const base = ring.userData.baseRotation as THREE.Euler;
        ring.rotation.z = base.z + (reduceMotion ? 0 : currentX * 0.12);
      });
      renderer.render(scene, camera);
    };
    render();

    const resizeObserver = new ResizeObserver(() => {
      if (!host.clientWidth || !host.clientHeight) return;
      camera.aspect = host.clientWidth / host.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(host.clientWidth, host.clientHeight);
    });
    resizeObserver.observe(host);

    const onPointerMove = (event: PointerEvent) => {
      if (isDragging.current && !reduceMotion) {
        targetX += (event.clientX - lastX) * 0.008;
        targetY += (event.clientY - lastY) * 0.008;
        lastX = event.clientX;
        lastY = event.clientY;
        return;
      }
      if (reduceMotion || event.pointerType === "touch") return;
      const rect = host.getBoundingClientRect();
      targetX = ((event.clientX - rect.left) / rect.width - 0.5) * 0.72;
      targetY = ((event.clientY - rect.top) / rect.height - 0.5) * -0.48;
    };
    const onPointerLeave = () => {
      targetX = 0;
      targetY = 0;
      isDragging.current = false;
    };
    let lastX = 0;
    let lastY = 0;
    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      isDragging.current = true;
      lastX = event.clientX;
      lastY = event.clientY;
      host.setPointerCapture(event.pointerId);
    };
    const onPointerUp = () => { isDragging.current = false; };
    host.addEventListener("pointermove", onPointerMove);
    host.addEventListener("pointerleave", onPointerLeave);
    host.addEventListener("pointerdown", onPointerDown);
    host.addEventListener("pointerup", onPointerUp);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("portfolio:model-rotation", onScrollRotation);
      resizeObserver.disconnect();
      host.removeEventListener("pointermove", onPointerMove);
      host.removeEventListener("pointerleave", onPointerLeave);
      host.removeEventListener("pointerdown", onPointerDown);
      host.removeEventListener("pointerup", onPointerUp);
      sculpture.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material) => material.dispose());
        }
      });
      scene.environment?.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [paused]);

  return (
    <div className="experience-visual">
      <div className="experience-stage" ref={hostRef} role="img" aria-label="悬浮陀螺仪，三道金属环象征商科、运营与工程经历的交汇" />
      <p className="experience-caption">在交汇处，寻找新的方向</p>
      <div className="experience-selector" role="group" aria-label="选择查看相关经历">
        {experienceItems.map((item, index) => (
          <button
            className={active === index ? "experience-choice is-active" : "experience-choice"}
            key={item.title}
            type="button"
            aria-pressed={active === index}
            onClick={() => setActive(index)}
          >
            <i style={{ "--choice-color": item.color } as CSSProperties} />
            {item.title}
          </button>
        ))}
      </div>
      <button className="motion-toggle" type="button" onClick={() => setPaused((value) => !value)} aria-pressed={paused}>{paused ? "继续视觉动效" : "暂停视觉动效"}</button>
      <p className="experience-detail" aria-live="polite">{experienceItems[active].detail}</p>
    </div>
  );
}
