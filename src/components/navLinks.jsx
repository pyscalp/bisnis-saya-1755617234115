// src/components/Navbar.jsx
import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Building } from 'lucide-react';

const navLinks = [
  { name: 'Beranda', path: '/' },
  { name: 'Tentang Kami', path: '/about' },
  { name: 'Layanan', path: '/services' },
  { name: 'Kontak', path: '/contact' },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const mobileMenuVariants = {
    hidden: { x: '100%' },
    visible: { x: '0%', transition: { type: 'spring', stiffness: 120, damping: 20 } },
    exit: { x: '100%', transition: { type: 'spring', stiffness: 120, damping: 20 } },
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo */}
        <NavLink to="/" className="flex items-center space-x-2 text-primary-dark font-bold text-2xl">
          <Building className="w-8 h-8" />
          <span>Bisnis Saya</span>
        </NavLink>

        {/* Desktop Navigation */}
        <div className="hidden md:flex space-x-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                isActive ? 'nav-link-active' : 'nav-link-inactive'
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button
            onClick={toggleMenu}
            className="text-primary-dark focus:outline-none focus:ring-2 focus:ring-primary-light p-2 rounded-md"
            aria-label="Toggle mobile menu"
          >
            {isOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={mobileMenuVariants}
            className="fixed top-0 right-0 h-full w-3/4 bg-white shadow-lg p-6 md:hidden flex flex-col z-50"
          >
            <div className="flex justify-end mb-8">
              <button
                onClick={toggleMenu}
                className="text-primary-dark focus:outline-none focus:ring-2 focus:ring-primary-light p-2 rounded-md"
                aria-label="Close mobile menu"
              >
                <X className="w-7 h-7" />
              </button>
            </div>
            <nav className="flex flex-col space-y-6 text-xl">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)} // Close menu on link click
                  className={({ isActive }) =>
                    isActive
                      ? 'text-primary-dark font-semibold'
                      : 'text-text-light hover:text-primary transition-colors duration-200'
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

export default Navbar;