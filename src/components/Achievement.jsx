import { useState, useEffect } from "react";

// ====== DATA PENCAPAIAN (timeline) ======
// Foto ada di folder public/dokumentasi/. Spasi pada nama file ditulis %20.
const Achievement = [
  {
    tahun: "2025",
    judul: "Peserta Program Synergized Aquaculture Innovative Learning (SAIL) Batch 9",
    deskripsi: "Mengikuti program pembelajaran inovasi akuakultur secara terpadu.",
    label: "Program",
    foto: ["/dokumentasi/ser%20sail.jpg"],
  },
  {
    tahun: "2024",
    judul: "Penulis Jurnal: Keterkaitan budidaya ikan gurame dengan kehidupan masyarakat dan strategi pengembangannya di Tajur Halang",
    deskripsi: "Mengkaji peran budidaya gurame bagi masyarakat setempat dan strategi pengembangannya.",
    label: "Publikasi",
    foto: [],
  },
  {
    tahun: "2024",
    judul: (
      <>
        Penulis Jurnal: Implementasi Logika Fuzzy dalam Pengendalian Lingkungan dan Diagnosis
        Penyakit Ikan Sumatera <i>Puntius tetrazona</i>
      </>
    ),
    deskripsi: "Menerapkan logika fuzzy untuk mengendalikan lingkungan budidaya dan mendiagnosis penyakit ikan.",
    label: "Publikasi",
    foto: [],
  },
  {
    tahun: "—", // ganti dengan tahun POMN
    judul: "Peserta Program Ormawa Membangun Negeri (POMN)",
    deskripsi: "Terlibat dalam program pengabdian dan pemberdayaan masyarakat melalui organisasi mahasiswa.",
    label: "Program",
    foto: ["/dokumentasi/ser%20pomn.jpg"],
  },
];

// ====== DOKUMENTASI SERTIFIKAT LAINNYA (galeri terpisah di bawah timeline) ======
const sertifikatLain = [
  "/dokumentasi/ser%20brbih.jpg",
  "/dokumentasi/ser%20him.jpg",
  "/dokumentasi/ser%20ikn.jpg",
  "/dokumentasi/ser%20kapija.jpg",
  "/dokumentasi/ser%20kapija%202.jpg",
  "/dokumentasi/ser%20sae.jpg",
  "/dokumentasi/ser%20stp.jpg",
];

const css = `
.pc { max-width:var(--container-max, 1100px); margin:0 auto; padding:5rem 2rem; scroll-margin-top:80px; color:var(--text-primary, #f5f5f5); }
.pc-title { font-size:clamp(1.8rem,4vw,2.5rem); font-weight:800; margin:0 0 .5rem; }
.pc-subtitle { font-size:1.3rem; font-weight:700; margin:3rem 0 1rem; }
.pc-intro { color:var(--text-secondary, #a0a0a0); margin:0 0 2.5rem; }
.pc-list { list-style:none; margin:0; padding:0; border-left:2px solid var(--glass-border, rgba(255,255,255,.12)); }
.pc-item { display:grid; grid-template-columns:72px 1fr; gap:1rem; padding:0 0 1.5rem 1.5rem; position:relative; }
.pc-item::before { content:""; position:absolute; left:-7px; top:.4rem; width:12px; height:12px; border-radius:50%;
                   background:var(--color-secondary, #e53e3e); box-shadow:0 0 8px rgba(229,62,62,.5); }
.pc-year { font-weight:700; color:var(--color-secondary, #e53e3e); }
.pc-body { background:var(--glass-bg, rgba(255,255,255,.04)); border:1px solid var(--glass-border, rgba(255,255,255,.12));
           border-radius:var(--radius-md, 12px); padding:1rem 1.25rem; }
.pc-body h3 { margin:0 0 .4rem; font-size:1.05rem; color:var(--text-primary, #f5f5f5); }
.pc-body p { margin:0 0 .75rem; color:var(--text-secondary, #a0a0a0); line-height:1.6; }
.pc-tag { display:inline-block; font-size:.8rem; padding:.2rem .7rem; border-radius:var(--radius-full, 999px);
          background:rgba(229,62,62,.12); color:var(--color-secondary, #e53e3e); }
.pc-gallery { display:grid; grid-template-columns:repeat(auto-fill,minmax(130px,1fr)); gap:.6rem; margin-top:.9rem; }
.pc-thumb { padding:0; border:1px solid var(--glass-border, rgba(255,255,255,.12)); border-radius:var(--radius-md, 10px);
            overflow:hidden; cursor:zoom-in; background:rgba(255,255,255,.03); aspect-ratio:4/3; }
.pc-thumb img { width:100%; height:100%; object-fit:contain; display:block; transition:transform .25s; }
.pc-thumb:hover img { transform:scale(1.05); }
.pc-lightbox { position:fixed; inset:0; z-index:9999; background:rgba(0,0,0,.88); display:flex; align-items:center;
               justify-content:center; padding:1.5rem; cursor:zoom-out; }
.pc-lightbox img { max-width:100%; max-height:100%; border-radius:var(--radius-md, 10px); }
@media (max-width:520px) { .pc { padding:4rem 1.25rem; } .pc-item { grid-template-columns:1fr; gap:.25rem; } }
`;

function Galeri({ foto, onZoom }) {
  if (!foto || foto.length === 0) return null;
  return (
    <div className="pc-gallery">
      {foto.map((src, j) => (
        <button className="pc-thumb" key={j} onClick={() => onZoom(src)} aria-label="Perbesar foto">
          <img src={src} alt={`Dokumentasi ${j + 1}`} loading="lazy" />
        </button>
      ))}
    </div>
  );
}

export default function Pencapaian() {
  const [zoom, setZoom] = useState(null);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setZoom(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <section id="pencapaian" className="pc">
      <style>{css}</style>
      <h2 className="pc-title">Pencapaian</h2>
      <p className="pc-intro">Program, publikasi, dan kegiatan di bidang akuakultur.</p>

      <ol className="pc-list">
        {pencapaian.map((item, i) => (
          <li className="pc-item" key={i}>
            <div className="pc-year">{item.tahun}</div>
            <div className="pc-body">
              <h3>{item.judul}</h3>
              <p>{item.deskripsi}</p>
              <span className="pc-tag">{item.label}</span>
              <Galeri foto={item.foto} onZoom={setZoom} />
            </div>
          </li>
        ))}
      </ol>

      {sertifikatLain.length > 0 && (
        <>
          <h3 className="pc-subtitle">Dokumentasi Sertifikat</h3>
          <Galeri foto={sertifikatLain} onZoom={setZoom} />
        </>
      )}

      {zoom && (
        <div className="pc-lightbox" onClick={() => setZoom(null)}>
          <img src={zoom} alt="Dokumentasi diperbesar" />
        </div>
      )}
    </section>
  );
}
