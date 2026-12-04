const pencapaian = [
  {
    tahun: "2025",
    judul: "Peserta Program Synergized Aquaculture Innovative Learning (SAIL) Batch 9",
    deskripsi: "Mengikuti program pembelajaran inovasi akuakultur secara terpadu.",
    label: "Program PT Suri Tani Pemuka",
  },
  {
    tahun: "2024",
    judul: "Penulis Jurnal: Keterkaitan budidaya ikan gurame dengan kehidupan masyarakat dan strategi pengembangannya di Tajur Halang",
    deskripsi: "Mengkaji peran budidaya gurame bagi masyarakat setempat dan strategi pengembangannya.",
    label: "Publikasi",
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
  },
  {
    tahun: "2024",
    judul: "Peserta Program Ormawa Membangun Negeri (POMN)",
    deskripsi: "Terlibat dalam program pengabdian dan pemberdayaan masyarakat melalui organisasi mahasiswa.",
    label: "Program",
  },
];

const css = `
.pc { --pc-text:#1d2a2e; --pc-muted:#5b6b70; --pc-line:#cfdadd; --pc-accent:#0f6b7a; --pc-tag-bg:#e4f1f3;
      max-width:720px; margin:0 auto; padding:64px 20px; color:var(--pc-text); font-family:inherit; }
.pc-title { font-size:clamp(1.6rem,4vw,2.2rem); margin:0 0 8px; }
.pc-intro { color:var(--pc-muted); margin:0 0 32px; }
.pc-list { list-style:none; margin:0; padding:0; border-left:2px solid var(--pc-line); }
.pc-item { display:grid; grid-template-columns:72px 1fr; gap:16px; padding:0 0 28px 20px; position:relative; }
.pc-item::before { content:""; position:absolute; left:-7px; top:6px; width:12px; height:12px; border-radius:50%; background:var(--pc-accent); }
.pc-year { font-weight:700; color:var(--pc-accent); }
.pc-body h3 { margin:0 0 6px; font-size:1.05rem; }
.pc-body p { margin:0 0 10px; color:var(--pc-muted); line-height:1.6; }
.pc-tag { display:inline-block; font-size:.8rem; padding:3px 10px; border-radius:999px; background:var(--pc-tag-bg); color:var(--pc-accent); }
@media (max-width:520px) { .pc-item { grid-template-columns:1fr; gap:4px; } }
`;

export default function Pencapaian() {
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
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
