import React from 'react';
import { motion } from 'framer-motion';
import { Lightbulb, Target, Users } from 'lucide-react'; // Using Lucide icons directly

function About() {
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
            Tentang <span className="text-accent">Bisnis Saya</span>
          </motion.h1>
          <motion.p
            className="text-lg md:text-xl max-w-3xl mx-auto"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Kami adalah mitra terpercaya Anda dalam mencapai kesuksesan bisnis.
          </motion.p>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-text mb-6">
              Kisah Kami: Dedikasi untuk <span className="text-primary">Keunggulan</span>
            </h2>
            <p className="text-text-light text-lg leading-relaxed mb-6">
              Didirikan dengan visi untuk memberdayakan bisnis, Bisnis Saya telah berkembang menjadi penyedia solusi terkemuka.
              Kami percaya bahwa setiap bisnis, besar maupun kecil, memiliki potensi tak terbatas untuk tumbuh dan berinovasi.
            </p>
            <p className="text-text-light text-lg leading-relaxed">
              Sejak awal, kami telah berkomitmen untuk memberikan layanan yang tidak hanya memenuhi tetapi melampaui harapan klien kami,
              membangun hubungan jangka panjang berdasarkan kepercayaan dan hasil.
            </p>
          </motion.div>
          <motion.div
            className="flex justify-center"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <img
              src="/images/about-us.svg"
              alt="Our Story Illustration"
              className="w-full max-w-md h-auto"
              loading="lazy"
            />
          </motion.div>
        </div>
      </section>

      {/* Mission, Vision, Values Section */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="container mx-auto px-4 text-center">
          <motion.h2
            className="text-3xl md:text-4xl font-bold text-text mb-12"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            Nilai-Nilai <span className="text-primary">Kami</span>
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              className="bg-white rounded-lg shadow-lg p-8 flex flex-col items-center text-center"
              variants={sectionVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              <Lightbulb className="w-16 h-16 text-primary mb-6" />
              <h3 className="text-2xl font-semibold text-text mb-3">Misi Kami</h3>
              <p className="text-text-light text-base">
                Memberikan solusi bisnis yang inovatif dan efektif untuk membantu klien kami mencapai potensi penuh mereka.
              </p>
            </motion.div>
            <motion.div
              className="bg-white rounded-lg shadow-lg p-8 flex flex-col items-center text-center"
              variants={sectionVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              <Target className="w-16 h-16 text-primary mb-6" />
              <h3 className="text-2xl font-semibold text-text mb-3">Visi Kami</h3>
              <p className="text-text-light text-base">
                Menjadi pemimpin dalam penyediaan solusi bisnis yang mendorong pertumbuhan berkelanjutan dan inovasi.
              </p>
            </motion.div>
            <motion.div
              className="bg-white rounded-lg shadow-lg p-8 flex flex-col items-center text-center"
              variants={sectionVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              <Users className="w-16 h-16 text-primary mb-6" />
              <h3 className="text-2xl font-semibold text-text mb-3">Tim Kami</h3>
              <p className="text-text-light text-base">
                Tim profesional yang berdedikasi, berpengetahuan luas, dan siap membantu Anda di setiap langkah.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 md:py-24 bg-primary text-text-white text-center">
        <div className="container mx-auto px-4">
          <motion.h2
            className="text-3xl md:text-5xl font-bold mb-6 leading-tight"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            Mari Wujudkan Kesuksesan Bersama
          </motion.h2>
          <motion.p
            className="text-xl md:text-2xl mb-10 max-w-3xl mx-auto"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            Hubungi kami untuk diskusi lebih lanjut tentang bagaimana kami dapat membantu bisnis Anda berkembang.
          </motion.p>
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <Link to="/contact">
              <Button variant="secondary" className="text-primary-dark">
                Hubungi Kami
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

export default About;