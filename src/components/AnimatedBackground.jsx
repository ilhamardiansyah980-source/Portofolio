import "./AnimatedBackground.css";

// Posisi, lebar, durasi, dan jeda tiap sinar. Nilainya tetap (bukan random)
// supaya tampilan konsisten setiap kali halaman dimuat.
const RAYS = [
  { x: "4%", w: "70px", o: 0.22, d: "11s", delay: "-2s" },
  { x: "16%", w: "36px", o: 0.16, d: "14s", delay: "-7s" },
  { x: "29%", w: "90px", o: 0.2, d: "13s", delay: "-4s" },
  { x: "43%", w: "44px", o: 0.14, d: "16s", delay: "-9s" },
  { x: "56%", w: "80px", o: 0.22, d: "12s", delay: "-1s" },
  { x: "69%", w: "40px", o: 0.15, d: "15s", delay: "-6s" },
  { x: "81%", w: "76px", o: 0.2, d: "13s", delay: "-10s" },
  { x: "92%", w: "34px", o: 0.14, d: "17s", delay: "-3s" },
];

// Partikel kecil yang naik pelan, seperti plankton yang tertangkap cahaya.
const DUST = [
  { x: "8%", s: "3px", d: "18s", delay: "-4s" },
  { x: "22%", s: "2px", d: "22s", delay: "-12s" },
  { x: "37%", s: "3px", d: "20s", delay: "-8s" },
  { x: "51%", s: "2px", d: "24s", delay: "-2s" },
  { x: "64%", s: "3px", d: "19s", delay: "-15s" },
  { x: "78%", s: "2px", d: "23s", delay: "-6s" },
  { x: "90%", s: "3px", d: "21s", delay: "-10s" },
];

function AnimatedBackground() {
  return (
    <div className="animated-bg" aria-hidden="true">
      <div className="animated-bg__glow" />

      {RAYS.map((r, i) => (
        <span
          key={i}
          className="animated-bg__ray"
          style={{
            "--x": r.x,
            "--w": r.w,
            "--o": r.o,
            "--d": r.d,
            "--delay": r.delay,
          }}
        />
      ))}

      {DUST.map((p, i) => (
        <span
          key={i}
          className="animated-bg__dust"
          style={{
            "--x": p.x,
            "--s": p.s,
            "--d": p.d,
            "--delay": p.delay,
          }}
        />
      ))}
    </div>
  );
}

export default AnimatedBackground;
