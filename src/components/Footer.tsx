import { motion } from 'framer-motion';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin, Heart } from 'lucide-react';

export default function Footer() {
  const socialLinks = [
    { icon: Facebook, href: 'https://facebook.com', label: 'Facebook' },
    { icon: Instagram, href: 'https://instagram.com', label: 'Instagram' },
    { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
  ];

  const quickLinks = [
    { label: 'About Us', href: '/about' },
    { label: 'Services', href: '/dashboard' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'FAQs', href: '/faq' },
  ];

  const legalLinks = [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
    { label: 'Help Center', href: '/help' },
  ];

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              QuickWash
            </h3>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Your trusted partner for laundry, cleaning, and car wash services at your doorstep.
              Quality service, every time.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, y: -3 }}
                  whileTap={{ scale: 0.9 }}
                  className="bg-gradient-to-r from-blue-600 to-cyan-500 p-3 rounded-full hover:shadow-lg hover:shadow-blue-500/50 transition-all"
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5" />
                </motion.a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <motion.a
                    href={link.href}
                    whileHover={{ x: 5 }}
                    className="text-gray-400 hover:text-white transition-colors flex items-center"
                  >
                    <span className="mr-2">→</span>
                    {link.label}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">Legal</h3>
            <ul className="space-y-3">
              {legalLinks.map((link) => (
                <li key={link.label}>
                  <motion.a
                    href={link.href}
                    whileHover={{ x: 5 }}
                    className="text-gray-400 hover:text-white transition-colors flex items-center"
                  >
                    <span className="mr-2">→</span>
                    {link.label}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">Contact Us</h3>
            <ul className="space-y-4">
              <motion.li
                whileHover={{ x: 5 }}
                className="flex items-start space-x-3 text-gray-400 hover:text-white transition-colors cursor-pointer"
              >
                <Phone className="h-5 w-5 mt-1 text-blue-400" />
                <span>+1 (555) 123-4567</span>
              </motion.li>
              <motion.li
                whileHover={{ x: 5 }}
                className="flex items-start space-x-3 text-gray-400 hover:text-white transition-colors cursor-pointer"
              >
                <Mail className="h-5 w-5 mt-1 text-blue-400" />
                <span>hello@quickwash.com</span>
              </motion.li>
              <motion.li
                whileHover={{ x: 5 }}
                className="flex items-start space-x-3 text-gray-400 hover:text-white transition-colors cursor-pointer"
              >
                <MapPin className="h-5 w-5 mt-1 text-blue-400" />
                <span>123 Clean Street, Wash City, WC 12345</span>
              </motion.li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">
              &copy; {new Date().getFullYear()} QuickWash. All rights reserved.
            </p>
            <motion.p
              className="text-gray-400 text-sm flex items-center"
              whileHover={{ scale: 1.05 }}
            >
              Made with <Heart className="h-4 w-4 mx-1 text-red-500 fill-red-500" /> for clean living
            </motion.p>
          </div>
        </div>
      </div>
    </footer>
  );
}
