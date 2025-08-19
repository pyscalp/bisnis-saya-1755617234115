// src/components/Footer.jsx
import React from 'react';
import { NavLink } from 'react-router-dom';
import { Building, Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

const footerNavLinks = [
  { name: 'Beranda', path: '/' },
  { name: 'Tentang Kami', path: '/about' },
  { name: 'Layanan', path: '/services' },
  { name: 'Kontak', path: '/contact' },
  { name: 'Kebijakan Privasi', path: '/privacy' }, // Example additional page
];

const socialLinks = [
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Instagram, href: '#', label: 'Instagram' },
];

function Footer() {
  return (
    <footer className="bg-primary-dark text-text-white py-12">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {/* Company Info */}
        <div className="col-span-1">
          <NavLink to="/" className="flex items-center space-x-2 text-white font-bold text-2xl mb-4">
            <Building className="w-8 h-8" />
            <span>Bisnis Saya</span>
          </NavLink>
          <p className="text-text-white text-sm leading-relaxed">
            Mewujudkan visi bisnis Anda dengan solusi inovatif dan layanan terbaik.
            Kami berkomitmen untuk pertumbuhan dan kesuksesan Anda.
          </p>
        </div>

        {/* Quick Links */}
        <div className="col-span-1">
          <h3 className="text-xl font-semibold mb-4">Tautan Cepat</h3>
          <ul className="space-y-2">
            {footerNavLinks.map((link) => (
              <li key={link.name}>
                <NavLink
                  to={link.path}
                  className="text-text-white hover:text-primary-light transition-colors duration-200 text-sm"
                >
                  {link.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div className="col-span-1">
          <h3 className="text-xl font-semibold mb-4">Hubungi Kami</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center space-x-3">
              <Mail className="w-5 h-5 text-primary-light" />
              <span>info@bisnissaya.com</span>
            </li>
            <li className="flex items-center space-x-3">
              <Phone className="w-5 h-5 text-primary-light" />
              <span>+62 812-3456-7890</span>
            </li>
            <li className="flex items-start space-x-3">
              <MapPin className="w-5 h-5 text-primary-light mt-1" />
              <span>Jl. Contoh No. 123, Kota Bisnis, 12345</span>
            </li>
          </ul>
        </div>

        {/* Social Media */}
        <div className="col-span-1">
          <h3 className="text-xl font-semibold mb-4">Ikuti Kami</h3>
          <div className="flex space-x-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-white hover:text-primary-light transition-colors duration-200"
                aria-label={social.label}
              >
                <social.icon className="w-6 h-6" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-primary-light/20 mt-10 pt-8 text-center text-text-white text-sm">
        &copy; {new Date().getFullYear()} Bisnis Saya. Hak Cipta Dilindungi Undang-Undang.
      </div>
    </footer>
  );
}

export default Footer;