'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { RiMapPin2Line, RiPhoneLine, RiMailLine, RiInstagramLine } from 'react-icons/ri';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-12">
          {/* Clinic Info */}
          <div className="space-y-4">
            <h3 className="font-heading text-xl sm:text-2xl text-white">
              Zee Dent
            </h3>
            <p className="font-body text-sm text-white leading-relaxed">
              Modern dental care in Addis Ababa with comfort, precision, and a smile-first approach.
            </p>
            <div className="flex space-x-4 pt-2">
              <motion.a
                whileHover={{ y: -2 }}
                href="https://t.me/zeedent"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-gold hover:opacity-80 transition-opacity"
                title="Telegram"
              >
                <span className="text-lg">&#9992;</span>
              </motion.a>
              <motion.a
                whileHover={{ y: -2 }}
                href="https://www.tiktok.com/@zeedent"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-gold hover:opacity-80 transition-opacity"
                title="TikTok"
              >
                <span className="text-lg">&#127925;</span>
              </motion.a>
              <motion.a
                whileHover={{ y: -2 }}
                href="https://www.instagram.com/zeedent"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-gold hover:opacity-80 transition-opacity"
              >
                <RiInstagramLine className="w-6 h-6" />
              </motion.a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg sm:text-xl mb-4 text-white">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/services" className="font-ui text-sm text-white hover:text-primary-gold transition-colors">
                  Our Services
                </Link>
              </li>
              <li>
                <Link href="/about" className="font-ui text-sm text-white hover:text-primary-gold transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="font-ui text-sm text-white hover:text-primary-gold transition-colors">
                  Smile Gallery
                </Link>
              </li>
              <li>
                <Link href="/contact" className="font-ui text-sm text-white hover:text-primary-gold transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/appointment" className="font-ui text-sm text-white hover:text-primary-gold transition-colors">
                  Book Appointment
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading text-lg sm:text-xl mb-4 text-white">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <RiMapPin2Line className="w-5 h-5 text-primary-gold flex-shrink-0 mt-0.5" />
                <span className="font-ui text-sm text-white">
                  Bole, Addis Ababa, Ethiopia
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <RiPhoneLine className="w-5 h-5 text-primary-gold flex-shrink-0" />
                <a href="tel:+251911234567" className="font-ui text-sm text-white hover:text-primary-gold transition-colors">
                  +251 911 234 567
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <RiMailLine className="w-5 h-5 text-primary-gold flex-shrink-0" />
                <a href="mailto:info@zeedent.com" className="font-ui text-sm text-white hover:text-primary-gold transition-colors">
                  info@zeedent.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-primary-gold/20">
          <p className="text-center text-xs sm:text-sm font-ui text-white">
            © {currentYear} Zee Dent Dental Clinic. All rights reserved.
          </p>
          <p className="text-center text-xs sm:text-sm font-ui text-white mt-2">
            Made with ❤️ by <span className="text-primary-gold">lu1zsec(yab)</span>
          </p>
        </div>
      </div>
    </footer>
  );
}