import { useEffect, useRef } from 'react';
import './AnimatedBackground.css';

const LABELS = [
    'docker', 'k8s', 'CI/CD', 'terraform', 'git push', 'uptime 99.9%',
    'pH 7.2', 'DO 6.5 mg/L', '28°C', 'FCR 1.2', 'salinity 15 ppt', 'SR 92%',
];

const RED = '229,62,62';
const WHITE = '255,255,255';

export default function AnimatedBackground() {
    const wrapRef = useRef(null);
    const canvasRef = useRef(null);

    useEffect(() => {
        const wrap = wrapRef.current;
        const canvas = canvasRef.current;
        const host = wrap.parentElement; // section hero
        const ctx = canvas.getContext('2d');
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        let w = 0, h = 0, raf = 0, last = performance.now(), running = true;
        let nodes = [], packets = [], schools = [], bubbles = [], labels = [];
        const mouse = { x: -9999, y: -9999 };
        const rand = (a, b) => a + Math.random() * (b - a);

        const makeSchool = (startAnywhere = false) => {
            const dir = Math.random() > 0.5 ? 1 : -1;
            const size = rand(7, 14);
            const count = Math.floor(rand(4, 8));
            return {
                dir,
                size,
                x: startAnywhere ? rand(0, w) : dir === 1 ? -150 : w + 150,
                baseY: rand(h * 0.15, h * 0.9),
                speed: rand(0.25, 0.7),
                amp: rand(12, 30),
                freq: rand(0.0008, 0.0016),
                alpha: rand(0.1, 0.24),
                color: Math.random() > 0.7 ? RED : WHITE,
                members: Array.from({ length: count }, (_, i) => ({
                    ox: -dir * (i * size * 2.4 + rand(0, size)),
                    oy: rand(-size * 2.5, size * 2.5),
                    phase: rand(0, Math.PI * 2),
                })),
            };
        };

        const makeBubble = (anywhere = false) => ({
            x: rand(0, w),
            y: anywhere ? rand(0, h) : h + 20,
            r: rand(2, 8),
            speed: rand(0.2, 0.7),
            wobble: rand(0.5, 2),
            phase: rand(0, Math.PI * 2),
        });

        const makeLabel = (anywhere = false) => ({
            text: LABELS[Math.floor(Math.random() * LABELS.length)],
            x: rand(0, w - 80),
            y: anywhere ? rand(0, h) : h + 20,
            speed: rand(0.08, 0.22),
            size: rand(11, 14),
            life: rand(0, Math.PI * 2),
        });

        const init = () => {
            const area = w * h;
            const small = w < 768;
            const nodeCount = Math.min(small ? 28 : 70, Math.max(20, Math.floor(area / 24000)));
            nodes = Array.from({ length: nodeCount }, () => ({
                x: rand(0, w), y: rand(0, h),
                vx: rand(-0.25, 0.25), vy: rand(-0.25, 0.25),
                r: rand(1.2, 2.6),
            }));
            packets = [];
            schools = Array.from({ length: small ? 2 : 4 }, () => makeSchool(true));
            bubbles = Array.from({ length: small ? 14 : 30 }, () => makeBubble(true));
            labels = Array.from({ length: small ? 5 : 10 }, () => makeLabel(true));
        };

        const resize = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            w = wrap.clientWidth;
            h = wrap.clientHeight;
            canvas.width = w * dpr;
            canvas.height = h * dpr;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            init();
        };

        const drawFish = (x, y, size, dir, phase, alpha, color) => {
            const tail = Math.sin(phase) * size * 0.35;
            ctx.save();
            ctx.translate(x, y);
            ctx.scale(dir, 1);
            ctx.fillStyle = `rgba(${color},${alpha})`;
            // badan
            ctx.beginPath();
            ctx.moveTo(size, 0);
            ctx.quadraticCurveTo(0, -size * 0.6, -size * 0.8, 0);
            ctx.quadraticCurveTo(0, size * 0.6, size, 0);
            ctx.fill();
            // ekor
            ctx.beginPath();
            ctx.moveTo(-size * 0.7, 0);
            ctx.lineTo(-size * 1.4, -size * 0.5 + tail);
            ctx.lineTo(-size * 1.4, size * 0.5 + tail);
            ctx.closePath();
            ctx.fill();
            // mata
            ctx.fillStyle = `rgba(10,10,15,${Math.min(alpha * 3, 0.8)})`;
            ctx.beginPath();
            ctx.arc(size * 0.5, -size * 0.1, size * 0.09, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        };

        const update = (dt, now) => {
            // node jaringan
            for (const n of nodes) {
                n.x += n.vx * dt;
                n.y += n.vy * dt;
                if (n.x < 0 || n.x > w) n.vx *= -1;
                if (n.y < 0 || n.y > h) n.vy *= -1;
            }
            // paket data
            if (Math.random() < 0.05 * dt && packets.length < 14) {
                const a = nodes[Math.floor(Math.random() * nodes.length)];
                const b = nodes[Math.floor(Math.random() * nodes.length)];
                if (a !== b && Math.hypot(a.x - b.x, a.y - b.y) < 160) {
                    packets.push({ a, b, t: 0, speed: rand(0.012, 0.025) });
                }
            }
            packets = packets.filter((p) => (p.t += p.speed * dt) < 1);
            // ikan
            schools.forEach((s, i) => {
                s.x += s.speed * s.dir * dt;
                if ((s.dir === 1 && s.x > w + 200) || (s.dir === -1 && s.x < -200)) {
                    schools[i] = makeSchool();
                }
            });
            // gelembung
            bubbles.forEach((b, i) => {
                b.y -= b.speed * dt;
                if (b.y < -20) bubbles[i] = makeBubble();
            });
            // label
            labels.forEach((l, i) => {
                l.y -= l.speed * dt;
                l.life += 0.01 * dt;
                if (l.y < -20) labels[i] = makeLabel();
            });
        };

        const render = (now) => {
            ctx.clearRect(0, 0, w, h);

            // label
            ctx.textBaseline = 'middle';
            for (const l of labels) {
                const a = (Math.sin(l.life) * 0.5 + 0.5) * 0.28;
                ctx.font = `${l.size}px "JetBrains Mono", "Fira Code", monospace`;
                ctx.fillStyle = `rgba(${WHITE},${a})`;
                ctx.fillText(l.text, l.x, l.y);
            }

            // gelembung
            for (const b of bubbles) {
                const x = b.x + Math.sin(now * 0.001 * b.wobble + b.phase) * 10;
                ctx.strokeStyle = `rgba(${WHITE},0.18)`;
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.arc(x, b.y, b.r, 0, Math.PI * 2);
                ctx.stroke();
                ctx.fillStyle = `rgba(${WHITE},0.12)`;
                ctx.beginPath();
                ctx.arc(x - b.r * 0.3, b.y - b.r * 0.3, b.r * 0.22, 0, Math.PI * 2);
                ctx.fill();
            }

            // jaringan
            const maxD = 150;
            for (let i = 0; i < nodes.length; i++) {
                const a = nodes[i];
                for (let j = i + 1; j < nodes.length; j++) {
                    const b = nodes[j];
                    const d = Math.hypot(a.x - b.x, a.y - b.y);
                    if (d < maxD) {
                        ctx.strokeStyle = `rgba(${RED},${(1 - d / maxD) * 0.3})`;
                        ctx.lineWidth = 1;
                        ctx.beginPath();
                        ctx.moveTo(a.x, a.y);
                        ctx.lineTo(b.x, b.y);
                        ctx.stroke();
                    }
                }
                const dm = Math.hypot(a.x - mouse.x, a.y - mouse.y);
                if (dm < 190) {
                    ctx.strokeStyle = `rgba(${RED},${(1 - dm / 190) * 0.6})`;
                    ctx.beginPath();
                    ctx.moveTo(a.x, a.y);
                    ctx.lineTo(mouse.x, mouse.y);
                    ctx.stroke();
                }
                ctx.fillStyle = `rgba(${RED},0.65)`;
                ctx.beginPath();
                ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
                ctx.fill();
            }
            for (const p of packets) {
                const x = p.a.x + (p.b.x - p.a.x) * p.t;
                const y = p.a.y + (p.b.y - p.a.y) * p.t;
                ctx.shadowColor = `rgba(${RED},0.9)`;
                ctx.shadowBlur = 10;
                ctx.fillStyle = `rgba(${WHITE},0.9)`;
                ctx.beginPath();
                ctx.arc(x, y, 2.2, 0, Math.PI * 2);
                ctx.fill();
                ctx.shadowBlur = 0;
            }

            // ikan
            for (const s of schools) {
                for (const m of s.members) {
                    const x = s.x + m.ox;
                    const y = s.baseY + m.oy + Math.sin(now * s.freq + m.phase) * s.amp;
                    drawFish(x, y, s.size, s.dir, now * 0.012 + m.phase, s.alpha, s.color);
                }
            }
        };

        const loop = (now) => {
            if (!running) return;
            const dt = Math.min((now - last) / 16.67, 3);
            last = now;
            update(dt, now);
            render(now);
            raf = requestAnimationFrame(loop);
        };

        const onMove = (e) => {
            const r = wrap.getBoundingClientRect();
            mouse.x = e.clientX - r.left;
            mouse.y = e.clientY - r.top;
        };
        const onLeave = () => { mouse.x = mouse.y = -9999; };

        resize();
        window.addEventListener('resize', resize);
        host.addEventListener('mousemove', onMove);
        host.addEventListener('mouseleave', onLeave);

        if (reduceMotion) {
            render(performance.now()); // satu frame statis
        } else {
            raf = requestAnimationFrame(loop);
        }

        // pause saat tidak terlihat (hemat baterai)
        const io = new IntersectionObserver(([entry]) => {
            if (reduceMotion) return;
            if (entry.isIntersecting && !running) {
                running = true;
                last = performance.now();
                raf = requestAnimationFrame(loop);
            } else if (!entry.isIntersecting) {
                running = false;
                cancelAnimationFrame(raf);
            }
        });
        io.observe(wrap);

        return () => {
            running = false;
            cancelAnimationFrame(raf);
            io.disconnect();
            window.removeEventListener('resize', resize);
            host.removeEventListener('mousemove', onMove);
            host.removeEventListener('mouseleave', onLeave);
        };
    }, []);

    return (
        <div className="animated-bg" ref={wrapRef} aria-hidden="true">
            <canvas ref={canvasRef} />
        </div>
    );
}