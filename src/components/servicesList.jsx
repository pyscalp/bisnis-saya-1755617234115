// src/pages/Services.jsx
import React from 'react';
import { motion } from 'framer-motion';
import Card from '../components/Card';
import {
  Cpu, Globe, BarChart2, Smartphone, Cloud, ShieldCheck,
  MessageCircle, Users, Settings, Package, Truck, CreditCard
} from 'lucide-react';

const servicesList = [
  {
    icon: Cpu,
    title: 'Konsultasi IT & Teknologi',
    description: 'Membantu Anda mengadopsi teknologi terbaru untuk efisiensi operasional dan inovasi produk.',
  },
  {
    icon: Globe,
    title: 'Strategi Pemasaran Digital',
    description: 'Meningkatkan jangkauan pasar dan engagement pelanggan melalui strategi digital yang efektif.',
  },
  {
    icon: BarChart2,
    title: 'Analisis Data Bisnis',
    description: 'Mengubah data menjadi wawasan yang dapat ditindaklanjuti untuk pengambilan keputusan yang lebih baik.',
  },
  {
    icon: Smartphone,
    title: 'Pengembangan Aplikasi Mobile',
    description: 'Membangun aplikasi mobile yang intuitif dan berkinerja tinggi untuk iOS dan Android.',
  },
  {
    icon: Cloud,
    title: 'Solusi Cloud & Infrastruktur',
    description: 'Migrasi dan pengelolaan infrastruktur cloud untuk skalabilitas dan keamanan data.',
  },
  {
    icon: ShieldCheck,
    title: 'Keamanan Siber',
    description: 'Melindungi aset digital Anda dari ancaman siber dengan solusi keamanan yang komprehensif.',
  },
  {
    icon: MessageCircle,
    title: 'Manajemen Hubungan Pelanggan (CRM)',
    description: 'Meningkatkan interaksi pelanggan dan efisiensi penjualan dengan sistem CRM yang terintegrasi.',
  },
  {
    icon: Users,
    title: 'Pengembangan Sumber Daya Manusia',
    description: 'Program pelatihan dan pengembangan untuk meningkatkan kapabilitas tim Anda.',
  },
  {
    icon: Settings,
    title: 'Optimasi Proses Bisnis',
    description: 'Menganalisis dan menyederhanakan alur kerja untuk meningkatkan produktivitas dan mengurangi biaya.',
  },
  {
    icon: Package,
    title: 'Manajemen Rantai Pasokan',
    description: 'Mengoptimalkan rantai pasokan Anda dari pengadaan hingga distribusi untuk efisiensi maksimal.',
  },
  {
    icon: Truck,
    title: 'Logistik & Distribusi',
    description: 'Solusi logistik yang efisien untuk memastikan pengiriman produk tepat waktu dan hemat biaya.',
  },
  {
    icon: CreditCard,
    title: 'Sistem Pembayaran Digital',
    description: 'Integrasi sistem pembayaran online yang aman dan mudah untuk transaksi bisnis Anda.',
  },
];

function Services() {
  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
  };

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="bg-primary text-text-white py-16 md:py-24 text-center">
        <div className="container mx-auto px-4">
          <motion.h1
            className="text-4xl md:text-5xl font-bold mb-4"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Layanan <span className="text-accent">Komprehensif Kami</span>
          </motion.h1>
          <motion.p
            className="text-lg md:text-xl max-w-3xl mx-auto"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Kami menyediakan berbagai solusi inovatif untuk mendukung pertumbuhan dan efisiensi bisnis Anda.
          </motion.p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="container mx-auto px-4">
          <motion.h2
            className="text-3xl md:text-4xl font-bold text-text text-center mb-12"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            Solusi yang Kami <span className="text-primary">Tawarkan</span>
          </motion.h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicesList.map((service, index) => (
              <Card key={index} animate={true} className="text-center">
                <div className="flex justify-center mb-6">
                  <service.icon className="w-16 h-16 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-text mb-3">{service.title}</h3>
                <p className="text-text-light text-base">{service.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4 text-center">
          <motion.h2
            className="text-3xl md:text-4xl font-bold text-text mb-6"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            Mengapa Memilih <span className="text-primary">Bisnis Saya?</span>
          </motion.h2>
          <motion.p
            className="text-text-light text-lg mb-12 max-w-3xl mx-auto"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            Kami berkomitmen untuk memberikan nilai terbaik dan hasil yang terukur bagi klien kami.
          </motion.p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              className="p-6 rounded-lg bg-secondary text-center"
              variants={sectionVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              <h3 className="text-xl font-semibold text-primary mb-3">Pengalaman</h3>
              <p className="text-text-light">Tim ahli dengan pengalaman bertahun-tahun di berbagai industri.</p>
            </motion.div>
            <motion.div
              className="p-6 rounded-lg bg-secondary text-center"
              variants={sectionVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              <h3 className="text-xl font-semibold text-primary mb-3">Inovasi</h3>
              <p className="text-text-light">Selalu mengikuti tren teknologi terbaru untuk solusi mutakhir.</p>
            </motion.div>
            <motion.div
              className="p-6 rounded-lg bg-secondary text-center"
              variants={sectionVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              <h3 className="text-xl font-semibold text-primary mb-3">Fokus Klien</h3>
              <p className="text-text-light">Pendekatan personal dan solusi yang disesuaikan dengan kebutuhan Anda.</p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Services;