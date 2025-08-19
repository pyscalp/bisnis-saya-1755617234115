import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import Input from '../components/Input';
import Textarea from '../components/Textarea';
import Button from '../components/Button';
import { Mail, Phone, MapPin } from 'lucide-react';

function Contact() {
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm();
  const [submitMessage, setSubmitMessage] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const onSubmit = async (data) => {
    setSubmitMessage('');
    setIsSuccess(false);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    if (data.name && data.email && data.message) {
      setSubmitMessage('Pesan Anda telah terkirim! Kami akan segera menghubungi Anda.');
      setIsSuccess(true);
      reset(); // Clear form fields
    } else {
      setSubmitMessage('Terjadi kesalahan saat mengirim pesan. Mohon coba lagi.');
      setIsSuccess(false);
    }
  };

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
            Hubungi <span className="text-accent">Kami</span>
          </motion.h1>
          <motion.p
            className="text-lg md:text-xl max-w-3xl mx-auto"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Kami siap membantu Anda. Jangan ragu untuk menghubungi kami melalui formulir atau informasi kontak di bawah.
          </motion.p>
        </div>
      </section>

      {/* Contact Form & Info Section */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            className="bg-white rounded-lg shadow-lg p-8"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <h2 className="text-3xl font-bold text-text mb-8 text-center">Kirim Pesan</h2>
            <form onSubmit={handleSubmit(onSubmit)}>
              <Input
                label="Nama Lengkap"
                id="name"
                name="name"
                type="text"
                placeholder="Masukkan nama Anda"
                {...register('name', { required: 'Nama lengkap wajib diisi.' })}
                error={errors.name}
              />
              <Input
                label="Email"
                id="email"
                name="email"
                type="email"
                placeholder="Masukkan email Anda"
                {...register('email', {
                  required: 'Email wajib diisi.',
                  pattern: {
                    value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
                    message: 'Format email tidak valid.',
                  },
                })}
                error={errors.email}
              />
              <Input
                label="Subjek"
                id="subject"
                name="subject"
                type="text"
                placeholder="Subjek pesan Anda"
                {...register('subject')}
                error={errors.subject}
              />
              <Textarea
                label="Pesan Anda"
                id="message"
                name="message"
                placeholder="Tulis pesan Anda di sini..."
                {...register('message', { required: 'Pesan wajib diisi.' })}
                error={errors.message}
              />

              {submitMessage && (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`mt-4 text-center font-semibold ${isSuccess ? 'text-green-600' : 'text-red-600'}`}
                >
                  {submitMessage}
                </motion.p>
              )}

              <div className="mt-6 text-center">
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? 'Mengirim...' : 'Kirim Pesan'}
                </Button>
              </div>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            className="bg-white rounded-lg shadow-lg p-8 flex flex-col justify-center"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <h2 className="text-3xl font-bold text-text mb-8 text-center">Informasi Kontak</h2>
            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-primary/10 rounded-full">
                  <Mail className="w-7 h-7 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-text">Email Kami</h3>
                  <p className="text-text-light">info@bisnissaya.com</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-primary/10 rounded-full">
                  <Phone className="w-7 h-7 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-text">Telepon Kami</h3>
                  <p className="text-text-light">+62 812-3456-7890</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-primary/10 rounded-full">
                  <MapPin className="w-7 h-7 text-primary mt-1" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-text">Kunjungi Kami</h3>
                  <p className="text-text-light">Jl. Contoh No. 123, Kota Bisnis, 12345</p>
                  <p className="text-text-light">Indonesia</p>
                </div>
              </div>
            </div>
            <motion.div
              className="mt-10"
              variants={sectionVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              <img
                src="/images/contact-us.svg"
                alt="Contact Us Illustration"
                className="w-full max-w-sm mx-auto h-auto"
                loading="lazy"
              />
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

export default Contact;