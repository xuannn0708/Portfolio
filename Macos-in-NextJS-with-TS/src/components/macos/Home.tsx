import { locations } from "#constants"
import useLocationStore from "#store/location";
import useWindowStore from "#store/window";
import { useGSAP } from "@gsap/react";
import { Draggable } from "gsap/Draggable";
import React, { useCallback, useEffect, useRef } from "react";

const projects = locations.work?.children ?? [];

const Home = React.memo(() => {

  const setActiveLocation = useLocationStore(state => state.setActiveLocation);
  const openWindow = useWindowStore(state => state.openWindow);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let pixelRatio = 1;
    let frameId;
    let stars = [];
    let textParticles = [];
    let startedAt = performance.now();

    const buildScene = () => {
      const bounds = canvas.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      const textCanvas = document.createElement("canvas");
      textCanvas.width = Math.max(1, Math.round(width));
      textCanvas.height = Math.max(1, Math.round(height));
      const textContext = textCanvas.getContext("2d");
      const fontSize = Math.min(76, Math.max(30, width * 0.075));
      textContext.font = "600 " + fontSize + "px system-ui, sans-serif";
      textContext.textAlign = "center";
      textContext.textBaseline = "middle";
      textContext.fillStyle = "#fff";
      textContext.fillText("DING DEXUAN", width / 2, height * 0.69, width * 0.82);

      const pixels = textContext.getImageData(0, 0, textCanvas.width, textCanvas.height).data;
      const points = [];
      for (let y = 0; y < textCanvas.height; y += 4) {
        for (let x = 0; x < textCanvas.width; x += 4) {
          if (pixels[(y * textCanvas.width + x) * 4 + 3] > 100) points.push({ x, y });
        }
      }

      const stride = Math.max(1, Math.ceil(points.length / 760));
      textParticles = points.filter((_, index) => index % stride === 0).map((point) => ({
        x: reducedMotion ? point.x : Math.random() * width,
        y: reducedMotion ? point.y : height * (0.48 + Math.random() * 0.52),
        targetX: point.x,
        targetY: point.y,
        size: 0.65 + Math.random() * 1.1,
        phase: Math.random() * Math.PI * 2,
        tint: Math.random(),
      }));

      const starCount = Math.min(110, Math.max(45, Math.round(width / 9)));
      stars = Array.from({ length: starCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        speed: 0.08 + Math.random() * 0.28,
        size: 0.4 + Math.random() * 1.1,
        phase: Math.random() * Math.PI * 2,
      }));

      startedAt = performance.now();
    };

    const draw = (now) => {
      context.clearRect(0, 0, width, height);

      stars.forEach((star) => {
        star.y -= star.speed;
        if (star.y < 0) {
          star.y = height;
          star.x = Math.random() * width;
        }
        const opacity = 0.18 + (Math.sin(now / 900 + star.phase) + 1) * 0.2;
        context.fillStyle = "rgba(220, 238, 255, " + opacity + ")";
        context.beginPath();
        context.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        context.fill();
      });

      const elapsed = now - startedAt;
      if (!reducedMotion && elapsed > 9000) buildScene();
      const gather = reducedMotion ? 1 : Math.min(1, elapsed / 2600);
      textParticles.forEach((particle) => {
        const drift = reducedMotion ? 0 : Math.sin(now / 700 + particle.phase) * 1.5;
        particle.x += (particle.targetX - particle.x) * (0.018 + gather * 0.045);
        particle.y += (particle.targetY - particle.y) * (0.018 + gather * 0.045);
        const opacity = 0.3 + gather * 0.65;
        const color = particle.tint > 0.86 ? "255, 220, 142" : particle.tint > 0.65 ? "152, 221, 255" : "255, 255, 255";
        context.fillStyle = "rgba(" + color + ", " + opacity + ")";
        context.beginPath();
        context.arc(particle.x + drift, particle.y, particle.size, 0, Math.PI * 2);
        context.fill();
      });

      if (!reducedMotion) frameId = window.requestAnimationFrame(draw);
    };

    buildScene();
    draw(performance.now());
    const resizeObserver = new ResizeObserver(() => {
      buildScene();
      if (reducedMotion) draw(performance.now());
    });
    resizeObserver.observe(canvas.parentElement);
    if (!reducedMotion) frameId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
    };
  }, []);

  const handleOpenProjectFinder = useCallback((project) => {
    setActiveLocation(project);
    openWindow("finder");
  }, [setActiveLocation, openWindow]);

  useGSAP(() => {
    // Skip GSAP animations on mobile for better performance
    if (window.innerWidth <= 640) return;
    
    Draggable.create('.folder')
  }, []);


  return (
    <section id="home">
      <canvas ref={canvasRef} className="desktop-particle-canvas" aria-hidden="true" />

      <ul className="desktop-folders">
        {projects.map((project) => (
          <li 
            key={project.id} 
            className="group folder"
            onClick={() => handleOpenProjectFinder(project)}
          >
            <img 
              src="/images/folder.webp"
              alt={project.name}
              loading='lazy'
            />
            <p>{project.name}</p>
          </li>
        ))}
      </ul>
    </section>
  )
});

Home.displayName = 'Home';

export default Home
