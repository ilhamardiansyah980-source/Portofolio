import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import './ExperienceDiver.css';

export default function ExperienceDiver() {
  const ref = useRef(null);

  // Progres 0 saat atas section di 60% tinggi layar, 1 saat bawah section di titik yang sama.
  // Dengan begitu penyelam selalu ada di dalam layar selama section ini di-scroll.
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 60%', 'end 60%'],
  });
  const p = useSpring(scrollYProgress, { stiffness: 70, damping: 20, mass: 0.5 });

  // Turun dari atas ke bawah section
  const top = useTransform(p, [0, 1], ['3%', '97%']);
  // Zig-zag kiri-kanan
  const left = useTransform(p, [0, 0.25, 0.5, 0.75, 1], ['8%', '72%', '12%', '72%', '10%']);
  // Menghadap kanan saat bergerak ke kanan, menghadap kiri saat ke kiri.
  // Nilainya melewati 0 sehingga kelihatan seperti berbalik badan.
  const flip = useTransform(
    p,
    [0, 0.22, 0.28, 0.47, 0.53, 0.72, 0.78, 1],
    [1, 1, -1, -1, 1, 1, -1, -1]
  );

  return (
    <div className="exp-diver" ref={ref} aria-hidden="true">
      <motion.div
        className="exp-diver__actor"
        style={{ top, left, x: '-50%', y: '-50%', scaleX: flip }}
      >
        <div className="exp-diver__float">
          <div className="exp-diver__tilt">
            <svg viewBox="0 0 140 80" xmlns="http://www.w3.org/2000/svg">
              {/* Tabung oksigen */}
              <rect x="36" y="22" width="34" height="13" rx="6.5" fill="#9aa4b2" />
              <rect x="50" y="22" width="4" height="13" fill="#6b7482" />

              {/* Kaki belakang dan fin */}
              <g className="exp-diver__leg exp-diver__leg--b">
                <path d="M46 44 L16 52" stroke="#1d2030" strokeWidth="7" strokeLinecap="round" />
                <polygon points="18,52 3,43 1,59" fill="#b8323c" />
              </g>

              {/* Badan */}
              <ellipse cx="62" cy="41" rx="27" ry="11" fill="#2a2d3e" />
              <path d="M40 41 Q62 33 84 41" stroke="#e63946" strokeWidth="3" fill="none" strokeLinecap="round" />

              {/* Kaki depan dan fin */}
              <g className="exp-diver__leg exp-diver__leg--f">
                <path d="M46 40 L14 44" stroke="#2a2d3e" strokeWidth="7" strokeLinecap="round" />
                <polygon points="16,44 1,35 0,51" fill="#e63946" />
              </g>

              {/* Lengan */}
              <path d="M78 40 L100 47" stroke="#2a2d3e" strokeWidth="6" strokeLinecap="round" />
              <circle cx="101" cy="47.5" r="3.6" fill="#e63946" />

              {/* Kepala, masker, snorkel */}
              <circle cx="95" cy="34" r="11" fill="#2a2d3e" />
              <rect x="97" y="28" width="15" height="11" rx="4.5" fill="rgba(140,205,255,0.9)" stroke="#e63946" strokeWidth="2" />
              <path d="M91 27 Q88 14 96 10" stroke="#e63946" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            </svg>

            <span className="exp-diver__bubble exp-diver__bubble--1" />
            <span className="exp-diver__bubble exp-diver__bubble--2" />
            <span className="exp-diver__bubble exp-diver__bubble--3" />
            <span className="exp-diver__bubble exp-diver__bubble--4" />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
