'use client';

import { useRef, type MouseEvent } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';

export function SkylineParallax() {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  // Scroll-based parallax
  const yBack = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const yMid = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const yFront = useTransform(scrollYProgress, [0, 1], [0, 280]);
  const opacityFade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  // Cursor-based parallax
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springMouseX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const springMouseY = useSpring(mouseY, { stiffness: 50, damping: 20 });

  const backX = useTransform(springMouseX, [0, 1], [-15, 15]);
  const backY = useTransform(springMouseY, [0, 1], [-8, 8]);
  const midX = useTransform(springMouseX, [0, 1], [-30, 30]);
  const midY = useTransform(springMouseY, [0, 1], [-15, 15]);
  const frontX = useTransform(springMouseX, [0, 1], [-50, 50]);
  const frontY = useTransform(springMouseY, [0, 1], [-25, 25]);

  function handleMouse(e: MouseEvent<HTMLDivElement>) {
    if (reduceMotion) return;
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  }

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouse}
      className="absolute inset-0 overflow-hidden"
    >
      {/* Sky gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, hsl(240 15% 4%) 0%, hsl(245 20% 6%) 40%, hsl(35 30% 12%) 75%, hsl(35 40% 18%) 100%)',
        }}
      />

      {/* Distant haze glow — warm sunset behind towers */}
      <div
        className="absolute left-1/2 top-[55%] h-[400px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40 blur-[80px]"
        style={{
          background:
            'radial-gradient(circle, hsl(35 70% 45% / 0.5) 0%, hsl(30 60% 30% / 0.2) 40%, transparent 70%)',
        }}
      />

      {/* Background layer — faint distant towers */}
      <motion.div
        style={{ y: reduceMotion ? 0 : yBack, x: reduceMotion ? 0 : backX, opacity: opacityFade }}
        className="absolute bottom-0 left-0 w-full"
      >
        <svg
          viewBox="0 0 1440 300"
          className="w-full"
          preserveAspectRatio="xMidYMax slice"
          style={{ filter: 'blur(2px) brightness(0.5)' }}
        >
          <g fill="hsl(245 15% 10%)">
            <rect x="0" y="180" width="60" height="120" />
            <rect x="55" y="150" width="45" height="150" />
            <rect x="95" y="200" width="50" height="100" />
            <rect x="140" y="120" width="55" height="180" />
            <rect x="190" y="170" width="40" height="130" />
            <rect x="225" y="140" width="60" height="160" />
            <rect x="280" y="190" width="45" height="110" />
            <rect x="320" y="110" width="50" height="190" />
            <rect x="365" y="160" width="55" height="140" />
            <rect x="415" y="130" width="40" height="170" />
            <rect x="450" y="180" width="60" height="120" />
            <rect x="505" y="100" width="50" height="200" />
            <rect x="550" y="150" width="45" height="150" />
            <rect x="590" y="170" width="55" height="130" />
            <rect x="640" y="120" width="40" height="180" />
            <rect x="675" y="90" width="55" height="210" />
            <rect x="725" y="140" width="50" height="160" />
            <rect x="770" y="160" width="45" height="140" />
            <rect x="810" y="110" width="60" height="190" />
            <rect x="865" y="150" width="40" height="150" />
            <rect x="900" y="130" width="55" height="170" />
            <rect x="950" y="170" width="50" height="130" />
            <rect x="995" y="100" width="45" height="200" />
            <rect x="1035" y="150" width="55" height="150" />
            <rect x="1085" y="180" width="40" height="120" />
            <rect x="1120" y="120" width="50" height="180" />
            <rect x="1165" y="160" width="55" height="140" />
            <rect x="1215" y="140" width="45" height="160" />
            <rect x="1255" y="180" width="50" height="120" />
            <rect x="1300" y="110" width="55" height="190" />
            <rect x="1350" y="150" width="45" height="150" />
            <rect x="1390" y="170" width="50" height="130" />
          </g>
        </svg>
      </motion.div>

      {/* Midground layer — Burj Khalifa silhouette + towers */}
      <motion.div
        style={{ y: reduceMotion ? 0 : yMid, x: reduceMotion ? 0 : midX, opacity: opacityFade }}
        className="absolute bottom-0 left-0 w-full"
      >
        <svg
          viewBox="0 0 1440 450"
          className="w-full"
          preserveAspectRatio="xMidYMax slice"
        >
          <g fill="hsl(240 12% 7%)">
            {/* Left cluster */}
            <rect x="40" y="280" width="70" height="170" />
            <rect x="105" y="240" width="55" height="210" />
            <rect x="155" y="200" width="45" height="250" />
            <rect x="195" y="260" width="60" height="190" />
            <rect x="250" y="220" width="50" height="230" />

            {/* Burj Khalifa-inspired spire center-left */}
            <path d="M 340 450 L 345 180 L 350 120 L 352 80 L 354 40 L 356 0 L 358 40 L 360 80 L 362 120 L 367 180 L 372 450 Z" />
            <rect x="335" y="300" width="40" height="150" />

            {/* Center towers */}
            <rect x="380" y="250" width="55" height="200" />
            <rect x="430" y="190" width="65" height="260" />
            <rect x="490" y="220" width="50" height="230" />
            <rect x="535" y="160" width="60" height="290" />
            <rect x="590" y="200" width="55" height="250" />

            {/* Twisted tower (Cayan-style) */}
            <path d="M 660 450 L 655 200 L 670 180 L 685 200 L 690 450 Z" />
            <path d="M 655 200 L 670 180 L 685 200 L 680 210 L 670 215 L 660 210 Z" fill="hsl(240 12% 9%)" />

            {/* Right cluster */}
            <rect x="710" y="230" width="60" height="220" />
            <rect x="765" y="170" width="55" height="280" />
            <rect x="815" y="210" width="65" height="240" />
            <rect x="875" y="250" width="50" height="200" />
            <rect x="920" y="190" width="60" height="260" />

            {/* Princess Tower (tall residential) */}
            <rect x="985" y="100" width="50" height="350" />
            <rect x="990" y="80" width="40" height="20" />
            <path d="M 1005 80 L 1008 40 L 1010 0 L 1012 40 L 1015 80 Z" />

            {/* Far right */}
            <rect x="1045" y="220" width="55" height="230" />
            <rect x="1095" y="180" width="60" height="270" />
            <rect x="1150" y="250" width="50" height="200" />
            <rect x="1195" y="200" width="65" height="250" />
            <rect x="1255" y="240" width="55" height="210" />
            <rect x="1305" y="190" width="50" height="260" />
            <rect x="1350" y="230" width="60" height="220" />
            <rect x="1405" y="260" width="35" height="190" />
          </g>

          {/* Window lights — warm gold dots */}
          <g fill="hsl(43 80% 65% / 0.6)">
            <rect x="350" y="200" width="2" height="3" />
            <rect x="355" y="250" width="2" height="3" />
            <rect x="350" y="300" width="2" height="3" />
            <rect x="358" y="350" width="2" height="3" />
            <rect x="440" y="220" width="2" height="3" />
            <rect x="450" y="260" width="2" height="3" />
            <rect x="445" y="300" width="2" height="3" />
            <rect x="545" y="190" width="2" height="3" />
            <rect x="555" y="240" width="2" height="3" />
            <rect x="550" y="280" width="2" height="3" />
            <rect x="775" y="200" width="2" height="3" />
            <rect x="785" y="240" width="2" height="3" />
            <rect x="780" y="290" width="2" height="3" />
            <rect x="1000" y="150" width="2" height="3" />
            <rect x="1010" y="200" width="2" height="3" />
            <rect x="1005" y="250" width="2" height="3" />
            <rect x="1000" y="300" width="2" height="3" />
            <rect x="1010" y="350" width="2" height="3" />
            <rect x="1105" y="210" width="2" height="3" />
            <rect x="1115" y="250" width="2" height="3" />
            <rect x="1110" y="300" width="2" height="3" />
            <rect x="1310" y="220" width="2" height="3" />
            <rect x="1320" y="260" width="2" height="3" />
          </g>
        </svg>
      </motion.div>

      {/* Foreground layer — closest buildings, darkest */}
      <motion.div
        style={{ y: reduceMotion ? 0 : yFront, x: reduceMotion ? 0 : frontX, opacity: opacityFade }}
        className="absolute bottom-0 left-0 w-full"
      >
        <svg
          viewBox="0 0 1440 250"
          className="w-full"
          preserveAspectRatio="xMidYMax slice"
        >
          <g fill="hsl(240 15% 4%)">
            <rect x="0" y="120" width="120" height="130" />
            <rect x="115" y="80" width="90" height="170" />
            <rect x="200" y="140" width="70" height="110" />
            <rect x="265" y="60" width="100" height="190" />
            <rect x="360" y="100" width="80" height="150" />
            <rect x="435" y="130" width="65" height="120" />
            <rect x="495" y="70" width="95" height="180" />
            <rect x="585" y="110" width="75" height="140" />
            <rect x="655" y="50" width="85" height="200" />
            <rect x="735" y="90" width="70" height="160" />
            <rect x="800" y="120" width="90" height="130" />
            <rect x="885" y="60" width="80" height="190" />
            <rect x="960" y="100" width="70" height="150" />
            <rect x="1025" y="40" width="90" height="210" />
            <rect x="1110" y="90" width="75" height="160" />
            <rect x="1180" y="130" width="85" height="120" />
            <rect x="1260" y="70" width="95" height="180" />
            <rect x="1350" y="110" width="90" height="140" />
          </g>
          {/* Foreground window lights */}
          <g fill="hsl(43 85% 70% / 0.8)">
            <rect x="130" y="100" width="3" height="4" />
            <rect x="145" y="130" width="3" height="4" />
            <rect x="130" y="160" width="3" height="4" />
            <rect x="145" y="190" width="3" height="4" />
            <rect x="285" y="80" width="3" height="4" />
            <rect x="300" y="120" width="3" height="4" />
            <rect x="290" y="160" width="3" height="4" />
            <rect x="305" y="200" width="3" height="4" />
            <rect x="515" y="90" width="3" height="4" />
            <rect x="530" y="130" width="3" height="4" />
            <rect x="520" y="170" width="3" height="4" />
            <rect x="535" y="210" width="3" height="4" />
            <rect x="675" y="70" width="3" height="4" />
            <rect x="690" y="110" width="3" height="4" />
            <rect x="680" y="150" width="3" height="4" />
            <rect x="695" y="190" width="3" height="4" />
            <rect x="905" y="80" width="3" height="4" />
            <rect x="920" y="120" width="3" height="4" />
            <rect x="910" y="160" width="3" height="4" />
            <rect x="925" y="200" width="3" height="4" />
            <rect x="1045" y="60" width="3" height="4" />
            <rect x="1060" y="100" width="3" height="4" />
            <rect x="1050" y="140" width="3" height="4" />
            <rect x="1065" y="180" width="3" height="4" />
            <rect x="1280" y="90" width="3" height="4" />
            <rect x="1295" y="130" width="3" height="4" />
            <rect x="1285" y="170" width="3" height="4" />
            <rect x="1300" y="210" width="3" height="4" />
          </g>
        </svg>
      </motion.div>

      {/* Ground gradient fade */}
      <div
        className="absolute bottom-0 left-0 h-32 w-full"
        style={{
          background: 'linear-gradient(180deg, transparent, hsl(240 10% 3.5%))',
        }}
      />
    </div>
  );
}
