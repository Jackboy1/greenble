import { useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  ShoppingCart, 
  GraduationCap, 
  Users, 
  TrendingUp, 
  Lightbulb, 
  MapPin, 
  Globe,
  Package
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    title: 'Agri-eCommerce',
    slug: 'agri-ecommerce',
    desc: 'Online marketplace for premium farm produce, agricultural inputs, and MadeinNaija food products with seamless delivery across Nigeria.',
    icon: ShoppingCart,
    color: 'from-green-500 to-emerald-600',
    features: ['B2C Marketing', 'Online Store', 'Quality Products']
  },
  {
    title: 'Agropreneurship Training',
    slug: 'agropreneurship-training',
    desc: 'Comprehensive training programs and bootcamps on climate-smart technologies, mechanisation, and modern farming practices.',
    icon: GraduationCap,
    color: 'from-green-600 to-green-700',
    features: ['Smartfarm Bootcamp', 'Practical Skills', '400+ Trained']
  },
  {
    title: 'Agri-CrowdFarming',
    slug: 'agri-crowdfarming',
    desc: 'Connect investors with profitable farm projects through transparent revenue sharing and sustainable farming practices.',
    icon: Users,
    color: 'from-emerald-500 to-green-600',
    features: ['Investment Plans', 'Farm Projects', 'Revenue Sharing']
  },
  {
    title: 'Agri-Marketing',
    slug: 'agri-marketing',
    desc: 'Strategic marketing services including branding, export packaging, and access to both domestic and international markets.',
    icon: TrendingUp,
    color: 'from-green-500 to-green-700',
    features: ['Brand Development', 'Export Support', 'Market Access']
  },
  {
    title: 'Agri-Consultancy',
    slug: 'agri-consultancy',
    desc: 'Expert advisory on farm setup, GPS mapping, business planning, and technology integration for modern agriculture.',
    icon: Lightbulb,
    color: 'from-emerald-600 to-green-700',
    features: ['Farm Setup', 'GPS Mapping', 'Tech Integration']
  },
  {
    title: 'Agri-Tourism',
    slug: 'agri-tourism',
    desc: 'Immersive farm experiences and agrotourism activities showcasing sustainable farming and rural development.',
    icon: MapPin,
    color: 'from-green-600 to-emerald-700',
    features: ['Farm Visits', 'Educational Tours', 'Experience Agric']
  },
  {
    title: 'Agri-Trading & Export',
    slug: 'agri-trading',
    desc: 'FOB and CIF trading services for premium Nigerian commodities including ginger, cocoa, cashew, sesame, and more.',
    icon: Globe,
    color: 'from-emerald-500 to-green-700',
    features: ['Export Trading', 'FOB/CIF', 'Quality Commodities']
  },
  {
    title: 'Sourcing & Distribution',
    slug: 'sourcing-distribution',
    desc: 'Ethical sourcing and distribution of agro commodities, farm waste processing, and supply chain management.',
    icon: Package,
    color: 'from-green-500 to-green-800',
    features: ['Commodity Sourcing', 'Distribution', 'Supply Chain']
  }
];

const Services = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const cardsRef = useRef([]);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  useEffect(() => {
    if (isInView && titleRef.current) {
      gsap.from(titleRef.current, {
        scale: 0.8,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: titleRef.current,
          start: 'top 80%',
        }
      });

      cardsRef.current.forEach((card, index) => {
        if (card) {
          gsap.from(card, {
            y: 100,
            opacity: 0,
            duration: 0.8,
            delay: index * 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 90%',
            }
          });
        }
      });
    }
  }, [isInView]);

  return (
    <section id="services" ref={sectionRef} className="py-24 bg-gradient-to-b from-green-50 to-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-green-200/30 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-200/30 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div ref={titleRef} className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            className="text-green-600 font-semibold tracking-wider uppercase text-sm"
          >
            What We Do
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-gray-900 mt-4 mb-6"
          >
            Our{' '}
            <span className="bg-gradient-to-r from-green-600 to-green-800 bg-clip-text text-transparent">
              Services
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="text-gray-600 text-lg max-w-3xl mx-auto"
          >
            Comprehensive agricultural solutions to empower farmers, entrepreneurs, and investors across Nigeria and beyond
          </motion.p>
          <div className="w-24 h-1 bg-gradient-to-r from-green-500 to-green-700 mx-auto rounded-full mt-6" />
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <Link
              key={service.title}
              to={`/services/${service.slug}`}
            >
              <motion.div
                ref={(el) => (cardsRef.current[index] = el)}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10, transition: { duration: 0.2 } }}
                className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-green-100 hover:border-green-300 h-full cursor-pointer"
              >
                {/* Gradient Background on Hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />

                <div className="relative p-6">
                  {/* Icon */}
                  <div className={`w-14 h-14 bg-gradient-to-br ${service.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <service.icon className="w-7 h-7 text-white" />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-green-700 transition-colors">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">
                    {service.desc}
                  </p>

                  {/* Features */}
                  <div className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-green-500 rounded-full" />
                        <span className="text-xs text-gray-500 font-medium">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* Hover Arrow */}
                  <div className="mt-4 flex items-center text-green-600 font-semibold text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span>Learn More</span>
                    <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>

                {/* Corner Accent */}
                <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${service.color} opacity-10 rounded-bl-full`} />
              </motion.div>
            </Link>
          ))}
        </div>

        {/* Export Commodities Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-20 bg-gradient-to-br from-green-700 to-green-900 rounded-3xl p-8 md:p-12 text-white shadow-2xl"
        >
          <div className="text-center mb-8">
            <h3 className="text-3xl md:text-4xl font-bold mb-4">Export-Ready Commodities</h3>
            <p className="text-green-100 text-lg">FOB Lagos Port | CIF to Import Buyers</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {['Split Dried Ginger', 'Cocoa Powder', 'Moringa Leaf Powder', 'Raw Cashew Nuts', 'Cassava Products', 'Plantain Flour', 'Sesame Seed', 'Hibiscus Flower'].map((commodity, idx) => (
              <motion.div
                key={commodity}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.3, delay: 1 + idx * 0.05 }}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center hover:bg-white/20 transition-all border border-white/20"
              >
                <p className="font-semibold text-sm">{commodity}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
