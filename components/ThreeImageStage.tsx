"use client";

import { useEffect, useRef, type RefObject } from "react";
import * as THREE from "three";

type StoryPhoto = { src: string; alt: string; label: string; title: string };
type Props = {
  scenes: StoryPhoto[];
  progressRef: RefObject<{ value: number }>;
  videoRef?: RefObject<HTMLVideoElement | null>;
  className?: string;
};

const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = `
  uniform sampler2D uMap;
  uniform sampler2D uNextMap;
  uniform vec2 uResolution;
  uniform vec2 uImageResolution;
  uniform vec2 uNextImageResolution;
  uniform float uMix;
  uniform float uTime;
  uniform float uReducedMotion;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }

  vec2 coverUv(vec2 uv, vec2 imageResolution) {
    float canvasAspect = uResolution.x / max(1.0, uResolution.y);
    float imageAspect = imageResolution.x / max(1.0, imageResolution.y);
    vec2 result = uv;
    if (canvasAspect > imageAspect) {
      float visible = imageAspect / canvasAspect;
      result.y = (uv.y - 0.5) * visible + 0.5;
    } else {
      float visible = canvasAspect / imageAspect;
      result.x = (uv.x - 0.5) * visible + 0.5;
    }
    return result;
  }

  void main() {
    float mixAmount = smoothstep(0.0, 1.0, uMix);
    vec2 center = vUv - vec2(0.52, 0.48);
    float radius = length(center);
    vec2 radialNormal = normalize(center + vec2(0.0001));
    float front = mix(-0.10, 1.06, mixAmount);
    float ring = exp(-pow((radius - front) * 27.0, 2.0)) * (1.0 - uReducedMotion);
    float reveal = 1.0 - smoothstep(front - 0.035, front + 0.035, radius);
    float ripple = sin(radius * 46.0 - uTime * 0.65) * 0.0020;
    vec2 refraction = radialNormal * (0.017 * ring + ripple * ring);
    float dispersion = ring * 0.0017;
    vec2 uvA = coverUv(vUv + refraction * (1.0 - reveal), uImageResolution);
    vec2 uvB = coverUv(vUv - refraction * reveal, uNextImageResolution);
    vec3 colorA = vec3(
      texture2D(uMap, uvA + vec2(dispersion, 0.0)).r,
      texture2D(uMap, uvA).g,
      texture2D(uMap, uvA - vec2(dispersion, 0.0)).b
    );
    vec3 colorB = vec3(
      texture2D(uNextMap, uvB + vec2(dispersion, 0.0)).r,
      texture2D(uNextMap, uvB).g,
      texture2D(uNextMap, uvB - vec2(dispersion, 0.0)).b
    );
    vec3 color = mix(colorA, colorB, reveal);

    float glassEdge = ring * (0.72 + 0.28 * sin(uTime * 0.4 + radius * 8.0));
    float edgeHighlight = pow(max(0.0, dot(radialNormal, normalize(vec2(0.32, 0.94)))), 5.0) * glassEdge;
    color += vec3(0.76, 0.71, 0.58) * edgeHighlight * 0.085;

    float sweepPosition = fract(uTime * 0.035 + 0.12);
    float reflection = exp(-pow((vUv.x - sweepPosition) * 12.0, 2.0)) * 0.045;
    color += vec3(0.74, 0.69, 0.56) * reflection * smoothstep(0.1, 0.9, vUv.y) * (1.0 - uReducedMotion);
    color += vec3(0.45, 0.60, 0.71) * glassEdge * 0.018;

    vec2 grid = floor(vUv * vec2(96.0, 60.0));
    float seed = hash(grid);
    vec2 local = fract(vUv * vec2(96.0, 60.0)) - vec2(0.5);
    float drift = fract(vUv.y + seed * 0.29 + uTime * (0.005 + seed * 0.006));
    float particle = (1.0 - smoothstep(0.0, 0.028, length(local + vec2(0.0, drift - fract(vUv.y + seed * 0.29))))) * step(0.996, seed);
    color += vec3(0.87, 0.81, 0.66) * particle * 0.21 * (1.0 - uReducedMotion);

    gl_FragColor = vec4(color, 1.0);
  }
`;

export default function ThreeImageStage({ scenes, progressRef, videoRef, className = "" }: Props) {
  const hostRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = hostRef.current;
    if (!canvas || scenes.length === 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || window.innerWidth < 761) {
      canvas.dataset.webgl = "unavailable";
      return;
    }

    const lowPower = window.innerWidth < 760 || (navigator.hardwareConcurrency || 8) <= 4;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: !lowPower, powerPreference: "low-power" });
    } catch {
      canvas.dataset.webgl = "unavailable";
      return;
    }

    canvas.dataset.webgl = "ready";
    canvas.dataset.loaded = "false";
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, lowPower ? 1 : 1.5));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 10);
    camera.position.z = 2;
    const placeholder = new THREE.Texture();
    const uniforms = {
      uMap: { value: placeholder },
      uNextMap: { value: placeholder },
      uResolution: { value: new THREE.Vector2(1, 1) },
      uImageResolution: { value: new THREE.Vector2(4, 3) },
      uNextImageResolution: { value: new THREE.Vector2(4, 3) },
      uMix: { value: 0 },
      uTime: { value: 0 },
      uReducedMotion: { value: 0 },
    };
    const material = new THREE.ShaderMaterial({ uniforms, vertexShader, fragmentShader });
    const plane = new THREE.Mesh(new THREE.PlaneGeometry(2, 2, 12, 8), material);
    scene.add(plane);
    const textures: (THREE.Texture | null)[] = new Array(scenes.length).fill(null);
    const dimensions: { width: number; height: number }[] = new Array(scenes.length).fill(null).map(() => ({ width: 4, height: 3 }));
    const loader = new THREE.TextureLoader();
    const activeVideo = videoRef?.current;
    const videoTexture = activeVideo ? new THREE.VideoTexture(activeVideo) : null;
    if (videoTexture) {
      videoTexture.colorSpace = THREE.SRGBColorSpace;
      videoTexture.minFilter = THREE.LinearFilter;
      videoTexture.magFilter = THREE.LinearFilter;
    }

    let imageCount = 0;
    let disposed = false;
    const syncTextures = () => {
      if (videoTexture && activeVideo && activeVideo.readyState >= 2) {
        uniforms.uMap.value = videoTexture;
        uniforms.uNextMap.value = videoTexture;
        uniforms.uImageResolution.value.set(activeVideo.videoWidth || 4, activeVideo.videoHeight || 3);
        uniforms.uNextImageResolution.value.copy(uniforms.uImageResolution.value);
        uniforms.uMix.value = 0;
        return;
      }
      if (textures.some((texture) => texture === null)) return;
      const position = Math.max(0, Math.min(scenes.length - 1, progressRef.current.value * (scenes.length - 1)));
      const index = Math.min(scenes.length - 1, Math.floor(position));
      const nextIndex = Math.min(scenes.length - 1, index + 1);
      uniforms.uMap.value = textures[index]!;
      uniforms.uNextMap.value = textures[nextIndex]!;
      uniforms.uImageResolution.value.set(dimensions[index].width, dimensions[index].height);
      uniforms.uNextImageResolution.value.set(dimensions[nextIndex].width, dimensions[nextIndex].height);
      uniforms.uMix.value = position - index;
    };

    scenes.forEach((photo, index) => {
      loader.load(photo.src, (texture) => {
        if (disposed) {
          texture.dispose();
          return;
        }
        texture.colorSpace = THREE.SRGBColorSpace;
        textures[index] = texture;
        const image = texture.image as HTMLImageElement;
        dimensions[index] = { width: image.naturalWidth || 4, height: image.naturalHeight || 3 };
        imageCount += 1;
        if (imageCount === scenes.length) canvas.dataset.loaded = "true";
        syncTextures();
        draw();
      }, undefined, () => {
        if (!disposed) canvas.dataset.webgl = "unavailable";
      });
    });

    let time = 0;
    let inView = false;
    let pageVisible = !document.hidden;
    let loopRunning = false;
    const draw = () => {
      if (canvas.dataset.webgl !== "ready" || imageCount !== scenes.length) return;
      syncTextures();
      uniforms.uTime.value = time;
      const progress = progressRef.current.value;
      plane.rotation.y = THREE.MathUtils.lerp(-0.012, 0.012, progress);
      plane.rotation.x = Math.sin(progress * Math.PI) * 0.006;
      camera.position.x = Math.sin(progress * Math.PI) * 0.014;
      camera.position.y = Math.cos(progress * Math.PI) * 0.008;
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
    };
    const startLoop = () => {
      if (loopRunning || !inView || !pageVisible) return;
      loopRunning = true;
      renderer.setAnimationLoop(() => {
        time = performance.now() * 0.001;
        draw();
      });
    };
    const stopLoop = () => {
      if (!loopRunning) return;
      loopRunning = false;
      renderer.setAnimationLoop(null);
    };
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      renderer.setSize(rect.width, rect.height, false);
      uniforms.uResolution.value.set(rect.width, rect.height);
      plane.scale.set(1.04, 1.04, 1);
      draw();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    const intersection = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView) startLoop(); else stopLoop();
    }, { rootMargin: "160px" });
    intersection.observe(canvas);
    const onVisibility = () => {
      pageVisible = !document.hidden;
      if (pageVisible) startLoop(); else stopLoop();
    };
    const onVideoReady = () => { syncTextures(); draw(); };
    activeVideo?.addEventListener("loadeddata", onVideoReady);
    document.addEventListener("visibilitychange", onVisibility);
    resize();

    return () => {
      disposed = true;
      activeVideo?.removeEventListener("loadeddata", onVideoReady);
      document.removeEventListener("visibilitychange", onVisibility);
      stopLoop();
      observer.disconnect();
      intersection.disconnect();
      plane.geometry.dispose();
      material.dispose();
      placeholder.dispose();
      textures.forEach((texture) => texture?.dispose());
      videoTexture?.dispose();
      renderer.dispose();
    };
  }, [scenes, progressRef, videoRef]);

  return <canvas ref={hostRef} className={`story-shader ${className}`} aria-hidden="true" />;
}
