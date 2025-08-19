import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Button from '../components/Button';
import Card from '../components/Card';
import { Cpu, Globe, BarChart2 } from 'lucide-react'; // Using Lucide icons directly

function Home() {
  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
  };

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative bg-primary text-text-white py-20 md:py-32 overflow-hidden">
        <img
          src="/images/hero-bg.svg"
          alt="Background wave pattern"
          className="absolute bottom-0 left-0 w-full h-auto opacity-30"
          loading="lazy"
        />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.h1
            className="text-4xl md:text-6xl font-bold mb-6 leading-tight"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Mewujudkan Visi Bisnis Anda Bersama Kami
          </motion.h1>
          <motion.p
            className="text-xl md:text-2xl mb-10 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Solusi inovatif dan terpercaya untuk mendorong pertumbuhan dan kesuksesan bisnis Anda.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <Link to="/contact">
              <Button variant="secondary" className="text-primary-dark">
                Mulai Sekarang
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* About Us Section */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div
            className="order-2 md:order-1"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-text mb-6">
              Tentang <span className="text-primary">Bisnis Saya</span>
            </h2>
            <p className="text-text-light text-lg leading-relaxed mb-6">
              Bisnis Saya adalah mitra terpercaya Anda dalam menghadapi tantangan bisnis modern.
              Kami menyediakan berbagai layanan yang dirancang untuk mengoptimalkan operasi,
              meningkatkan efisiensi, dan mendorong inovasi di perusahaan Anda.
            </p>
            <p className="text-text-light text-lg leading-relaxed mb-8">
              Dengan tim ahli yang berpengalaman dan pendekatan yang berpusat pada klien,
              kami berkomitmen untuk memberikan hasil yang nyata dan berkelanjutan.
            </p>
            <Link to="/about">
              <Button variant="outline">Pelajari Lebih Lanjut</Button>
            </Link>
          </motion.div>
          <motion.div
            className="order-1 md:order-2 flex justify-center"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <img
              src="/images/about-us.svg"
              alt="About Us Illustration"
              className="w-full max-w-md h-auto"
              loading="lazy"
            />
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4 text-center">
          <motion.h2
            className="text-3xl md:text-4xl font-bold text-text mb-4"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            Layanan <span className="text-primary">Unggulan Kami</span>
          </motion.h2>
          <motion.p
            className="text-text-light text-lg mb-12 max-w-2xl mx-auto"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            Kami menawarkan berbagai solusi yang disesuaikan untuk memenuhi kebutuhan spesifik bisnis Anda.
          </motion.p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card animate={true}>
              <div className="flex justify-center mb-6">
                <Cpu className="w-16 h-16 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-text mb-3">Konsultasi IT & Teknologi</h3>
              <p className="text-text-light text-base">
                Membantu Anda mengadopsi teknologi terbaru untuk efisiensi operasional dan inovasi produk.
              </p>
            </Card>
            <Card animate={true}>
              <div className="flex justify-center mb-6">
                <Globe className="w-16 h-16 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-text mb-3">Strategi Pemasaran Digital</h3>
              <p className="text-text-light text-base">
                Meningkatkan jangkauan pasar dan engagement pelanggan melalui strategi digital yang efektif.
              </p>
            </Card>
            <Card animate={true}>
              <div className="flex justify-center mb-6">
                <BarChart2 className="w-16 h-16 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-text mb-3">Analisis Data Bisnis</h3>
              <p className="text-text-light text-base">
                Mengubah data menjadi wawasan yang dapat ditindaklanjuti untuk pengambilan keputusan yang lebih baik.
              </p>
            </Card>
          </div>
          <motion.div
            className="mt-12"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <Link to="/services">
              <Button variant="primary">Lihat Semua Layanan</Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-16 md:py-24 bg-primary text-text-white text-center">
        <div className="container mx-auto px-4">
          <motion.h2
            className="text-3xl md:text-5xl font-bold mb-6 leading-tight"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            Siap Membangun Bisnis Anda Bersama Kami?
          </motion.h2>
          <motion.p
            className="text-xl md:text-2xl mb-10 max-w-3xl mx-auto"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            Jangan ragu untuk menghubungi kami untuk konsultasi gratis dan temukan bagaimana kami dapat membantu Anda.
          </motion.p>
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <Link to="/contact">
              <Button variant="secondary" className="text-primary-dark">
                Hubungi Kami Sekarang
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

export default Home;