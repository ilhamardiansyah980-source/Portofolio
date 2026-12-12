import AnimatedBackground from './AnimatedBackground';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  HiAcademicCap,
  HiBriefcase,
  HiOfficeBuilding,
  HiBadgeCheck
} from 'react-icons/hi';
import './About.css';

const stats = [
  {
    icon: <HiBriefcase />,
    value: 'Fresh Graduate',
    label: 'Status',
    color: '#FF6B6B',
  },
  {
    icon: <HiAcademicCap />,
    value: 'S.Tr.Pi.',
    label: 'Gelar',
    color: '#FFC857',
  },
  {
    icon: <HiOfficeBuilding />,
    value: 'IPB University',
    label: 'Universitas',
    color: '#55C2A3',
  },
  {
    icon: <HiBadgeCheck />,
    value: 'BNSP Certified',
    label: 'Sertifikasi',
    color: '#8B9CFF',
  },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: true,
    margin: '-100px'
  });

return (
  <section className="about section" id="about">
    <AnimatedBackground />
    <div className="container" ref={ref}>
      
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="red-line" />
          <h2 className="section-title">About Me</h2>
          <p className="section-subtitle">
            Mengenal lebih dekat tentang latar belakang dan passion saya
          </p>
        </motion.div>

        <div className="about__grid">

          {/* KIRI */}
          <motion.div
            className="about__text-card glass-card"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="about__text-content">
              <h3 className="about__heading">
                Self <span className="text-accent">Profile</span>
              </h3>

              <p className="about__paragraph">
                Saya merupakan lulusan Teknologi dan Manajemen Pembenihan Ikan dari IPB University
                dengan ketertarikan pada bidang perikanan, khususnya kegiatan produksi, pengelolaan operasional, dan pengembangan sistem kerja.
                Selama masa studi, saya memperoleh pengalaman melalui kegiatan praktik lapangan, penelitian,
                serta keterlibatan langsung dalam operasional budidaya dan pembenihan ikan.
              </p>

              <p className="about__paragraph">
                Saya terbiasa bekerja secara sistematis, memperhatikan detail, dan bertanggung jawab terhadap pekerjaan.
                Saat ini, saya juga sedang mengembangkan kemampuan di bidang teknologi, khususnya DevOps,
                sebagai bagian dari upaya memperluas pengetahuan dan keterampilan di luar latar belakang akademik saya.
              </p>

              <p className="about__paragraph">
                Saya berdedikasi untuk menerapkan ilmu dan keterampilan yang saya miliki
                sebagai Supervisor Produksi, dengan fokus pada efisiensi operasional,
                keselamatan kerja, dan peningkatan kualitas hasil produksi.
              </p>
            </div>
          </motion.div>

          {/* KANAN: stats + foto */}
          <div className="about__right">

            <motion.div
              className="about__stats"
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  className="about__stat-card glass-card"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{
                    duration: 0.5,
                    delay: 0.5 + index * 0.1
                  }}
                >
                  <motion.div
                    className="about__stat-icon"
                    style={{ '--icon-color': stat.color }}
                    whileHover={{ scale: 1.12, rotate: 8 }}
                    transition={{
                      type: 'spring',
                      stiffness: 300
                    }}
                  >
                    {stat.icon}
                  </motion.div>

                  <div className="about__stat-info">
                    <span className="about__stat-value">
                      {stat.value}
                    </span>
                    <span className="about__stat-label">
                      {stat.label}
                    </span>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <motion.figure
              className="about__photo"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.9 }}
            >
              <img
                src="/images/fotowisuda.JPEG"
                alt="Ilham Ardiansyah, lulusan S.Tr.Pi. IPB University"
                loading="lazy"
              />
              <figcaption className="about__photo-badge">
                S.Tr.Pi. · IPB University · Cumlaude
              </figcaption>
            </motion.figure>

          </div>
        </div>
      </div>
    </section>
  );
}
