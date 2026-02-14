import { motion } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  Sprout, 
  Mail, 
  Phone, 
  MapPin, 
  Facebook, 
  Instagram, 
  Youtube,
  MessageCircle,
  ArrowUp
} from 'lucide-react';

const Footer = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (id) => {
    // If not on homepage, navigate to homepage first
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    } else {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const quickLinks = [
    { name: 'Home', id: 'hero' },
    { name: 'About Us', id: 'about' },
    { name: 'Services', id: 'services' },
    { name: 'Contact', id: 'contact' }
  ];

  const services = [
    'Agri-eCommerce',
    'Agropreneurship Training',
    'Agri-CrowdFarming',
    'Agri-Marketing',
    'Agri-Consultancy',
    'Agri-Tourism',
    'Export Trading'
  ];

  const socialLinks = [
    { 
      icon: Facebook, 
      url: 'https://web.facebook.com/Greenbles', 
      label: 'Facebook',
      color: 'hover:bg-blue-600'
    },
    { 
      icon: Instagram, 
      url: 'https://www.instagram.com/greenbles_foods/', 
      label: 'Instagram',
      color: 'hover:bg-pink-600'
    },
    { 
      icon: Youtube, 
      url: 'https://www.youtube.com/channel/UC6zYFhFBatoysV1b4Y3cTAA', 
      label: 'YouTube',
      color: 'hover:bg-red-600'
    },
    { 
      icon: MessageCircle, 
      url: 'https://wa.me/+2348080132531', 
      label: 'WhatsApp',
      color: 'hover:bg-green-500'
    }
  ];

  return (
    <footer className="bg-gradient-to-b from-green-900 to-green-950 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, #ffffff 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 py-16">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-2 mb-6"
            >
              <div className="bg-gradient-to-br from-green-400 to-green-600 p-2.5 rounded-xl">
                <Sprout className="w-7 h-7 text-white" />
              </div>
              <span className="text-2xl font-bold">Greenbles</span>
            </motion.div>
            <p className="text-green-200 mb-6 leading-relaxed">
              Empowering African agriculture through technology, innovation, and sustainable farming practices since 2015.
            </p>
            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.1, y: -2 }}
                  className={`bg-white/10 backdrop-blur-sm p-3 rounded-xl ${social.color} transition-all`}
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-lg font-bold mb-6 text-green-300"
            >
              Quick Links
            </motion.h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <motion.li
                  key={link.name}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className="text-green-200 hover:text-white hover:translate-x-1 transition-all inline-flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 bg-green-400 rounded-full group-hover:bg-white transition-colors" />
                    {link.name}
                  </button>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-lg font-bold mb-6 text-green-300"
            >
              Our Services
            </motion.h3>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <motion.li
                  key={service}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="text-green-200 text-sm flex items-center gap-2"
                >
                  <span className="w-1.5 h-1.5 bg-green-400 rounded-full flex-shrink-0" />
                  {service}
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-lg font-bold mb-6 text-green-300"
            >
              Contact Us
            </motion.h3>
            <ul className="space-y-4">
              <motion.li
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-start gap-3"
              >
                <Phone className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                <div className="text-green-200 text-sm">
                  <a href="tel:+2348028476570" className="block hover:text-white transition-colors">
                    +234 802 847 6570
                  </a>
                  <a href="tel:+2348080132531" className="block hover:text-white transition-colors">
                    +234 808 013 2531
                  </a>
                </div>
              </motion.li>
              <motion.li
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="flex items-start gap-3"
              >
                <Mail className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                <a 
                  href="mailto:info@greenbles.ng" 
                  className="text-green-200 hover:text-white transition-colors text-sm"
                >
                  info@greenbles.ng
                </a>
              </motion.li>
              <motion.li
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="flex items-start gap-3"
              >
                <MapPin className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                <p className="text-green-200 text-sm leading-relaxed">
                  22b Moshood Street, Jimoh Balogun Street,<br />
                  Off CMD Road, Ikosi Ketu,<br />
                  Lagos, Nigeria
                </p>
              </motion.li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-green-800 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-green-300 text-sm text-center md:text-left"
            >
              © {new Date().getFullYear()} Greenbles Smart Farm. All rights reserved. | Built with innovation for 2026
            </motion.p>
            <motion.button
              onClick={scrollToTop}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              whileHover={{ y: -3 }}
              className="bg-gradient-to-r from-green-500 to-green-700 p-3 rounded-xl hover:shadow-lg hover:shadow-green-500/50 transition-all"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-5 h-5" />
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
