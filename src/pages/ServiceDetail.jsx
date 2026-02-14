import { motion } from 'framer-motion';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Check, ExternalLink } from 'lucide-react';

const ServiceDetail = () => {
  const { serviceId } = useParams();

  const servicesData = {
    'agri-ecommerce': {
      title: 'Agri-eCommerce',
      tagline: 'Your Digital Marketplace for Quality Agricultural Products',
      description: 'Connect directly with Nigerian farmers and access premium agricultural products through our innovative e-commerce platform. We bridge the gap between producers and consumers, ensuring fair prices and quality assurance.',
      image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=1200&auto=format&fit=crop',
      features: [
        'B2C Online Marketplace',
        'Quality Assured Products',
        'Direct Farm-to-Consumer',
        'MadeinNaija Food Brands',
        'Secure Payment Options',
        'Nationwide Delivery'
      ],
      benefits: [
        'Access to fresh produce directly from farms',
        'Support local farmers and communities',
        'Transparent pricing and quality standards',
        'Convenient online ordering system'
      ],
      cta: 'Visit Our Store',
      link: 'https://greenbles.ng/products/'
    },
    'agropreneurship-training': {
      title: 'Agropreneurship Training',
      tagline: 'Build Your Agricultural Business Skills',
      description: 'Comprehensive training programs designed to transform aspiring farmers into successful agripreneurs. Learn climate-smart technologies, business management, and modern farming techniques.',
      image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1200&auto=format&fit=crop',
      features: [
        'Smartfarm Bootcamp',
        'Climate Smart Technologies',
        'Mechanization Training',
        'Commodity Trading',
        'Agrotourism Development',
        'Circular Economy Practices'
      ],
      benefits: [
        'Hands-on practical training',
        'Certificate of completion',
        '400+ successful graduates',
        'Ongoing mentorship and support',
        'Network with industry professionals',
        'Access to funding opportunities'
      ],
      cta: 'Enroll Now',
      link: 'http://bit.ly/SmartFarmBootcamp'
    },
    'agri-crowdfarming': {
      title: 'Agri-CrowdFarming',
      tagline: 'Invest in Agriculture, Grow Your Wealth',
      description: 'Connect investors with profitable farm projects through our transparent crowdfunding platform. Participate in sustainable agriculture while earning competitive returns on your investment.',
      image: 'https://images.unsplash.com/photo-1593113646773-028c64a8f1b8?w=1200&auto=format&fit=crop',
      features: [
        'Transparent Investment Plans',
        'Revenue Sharing Model',
        'Farm Project Tracking',
        'Risk Management',
        'Regular Updates & Reports',
        'Community of Investors'
      ],
      benefits: [
        'Diversify your investment portfolio',
        'Support sustainable agriculture',
        'Competitive returns on investment',
        'Low entry capital requirements',
        'Professional farm management',
        'Impact investing with social returns'
      ],
      cta: 'Start Investing',
      link: 'https://greenbles.ng/contact-us/'
    },
    'agri-marketing': {
      title: 'Agri-Marketing',
      tagline: 'Take Your Agricultural Brand Global',
      description: 'Strategic marketing services to help your agricultural business reach new markets. From branding to export packaging, we provide comprehensive marketing solutions for agribusinesses.',
      image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=1200&auto=format&fit=crop',
      features: [
        'Brand Development',
        'Export Packaging Design',
        'Market Research & Analysis',
        'Digital Marketing Strategy',
        'International Market Access',
        'B2C Supply Marketing'
      ],
      benefits: [
        'Professional brand identity',
        'Access to export markets',
        'Increased product visibility',
        'Competitive market positioning',
        'Strategic partnerships',
        'Sales growth and expansion'
      ],
      cta: 'Get Marketing Support',
      link: 'https://greenbles.ng/contact-us/'
    },
    'agri-consultancy': {
      title: 'Agri-Consultancy',
      tagline: 'Expert Advisory for Modern Farming',
      description: 'Professional agricultural consultancy services including farm setup, GPS mapping, business planning, and technology integration. Transform your farming operations with expert guidance.',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&auto=format&fit=crop',
      features: [
        'Farm Setup & Management',
        'GPS Farm Mapping Services',
        'Business & Financial Advisory',
        'Technology Integration',
        'Best Practice Implementation',
        'Operational Optimization'
      ],
      benefits: [
        'Customized solutions for your farm',
        'Data-driven decision making',
        'Improved productivity and efficiency',
        'Professional guidance and support',
        'Access to latest farming technologies',
        'Risk mitigation strategies'
      ],
      cta: 'Book Consultation',
      link: 'https://greenbles.ng/contact-us/'
    },
    'agri-tourism': {
      title: 'Agri-Tourism',
      tagline: 'Experience Agriculture Like Never Before',
      description: 'Immersive farm experiences and educational tours showcasing sustainable farming and rural development. Perfect for schools, corporate groups, and agriculture enthusiasts.',
      image: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=1200&auto=format&fit=crop',
      features: [
        'Farm Tours & Visits',
        'Educational Programs',
        'Hands-on Activities',
        'Corporate Team Building',
        'School Field Trips',
        'Cultural Experiences'
      ],
      benefits: [
        'Learn about modern farming',
        'Connect with nature',
        'Support local communities',
        'Perfect for all ages',
        'Educational and fun',
        'Sustainable tourism'
      ],
      cta: 'Book A Tour',
      link: 'https://greenbles.ng/contact-us/'
    },
    'agri-trading': {
      title: 'Agri-Trading & Export',
      tagline: 'Quality Nigerian Commodities to Global Markets',
      description: 'FOB and CIF trading services for premium Nigerian agricultural commodities. We facilitate international trade with quality assurance and competitive pricing.',
      image: 'https://images.unsplash.com/photo-1578574577315-3fbeb0cecdc2?w=1200&auto=format&fit=crop',
      features: [
        'FOB Lagos Port',
        'CIF to Import Buyers',
        'Quality Assurance',
        'Export Documentation',
        'Logistics Management',
        'Trade Facilitation'
      ],
      benefits: [
        'Access to quality commodities',
        'Competitive pricing',
        'Reliable supply chain',
        'International standards compliance',
        'Professional export handling',
        'Trusted trade partner'
      ],
      commodities: [
        'Split Dried Ginger',
        'Cocoa Powder',
        'Moringa Leaf Powder',
        'Raw Cashew Nuts (KOR 42/43)',
        'Cassava Products',
        'Plantain Flour',
        'Sesame Seed',
        'Hibiscus Flower'
      ],
      cta: 'Request Quote',
      link: 'https://greenbles.ng/contact-us/'
    },
    'sourcing-distribution': {
      title: 'Sourcing & Distribution',
      tagline: 'Ethical Supply Chain Solutions',
      description: 'Comprehensive sourcing and distribution services for agro commodities, MadeinNaija products, and farm waste processing. We ensure ethical practices throughout the supply chain.',
      image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1200&auto=format&fit=crop',
      features: [
        'Commodity Sourcing',
        'Distribution Network',
        'Supply Chain Management',
        'Farm Waste Processing',
        'Quality Control',
        'Logistics Coordination'
      ],
      benefits: [
        'Reliable sourcing partners',
        'Efficient distribution',
        'Ethical supply chain',
        'Waste reduction solutions',
        'Cost optimization',
        'Nationwide coverage'
      ],
      cta: 'Partner With Us',
      link: 'https://greenbles.ng/contact-us/'
    }
  };

  const service = servicesData[serviceId] || servicesData['agri-ecommerce'];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[500px] overflow-hidden">
        <img
          src={service.image}
          alt={service.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-green-900/90 to-green-800/70" />
        
        <div className="absolute inset-0 flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-6 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              Back to Home
            </Link>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
                {service.title}
              </h1>
              <p className="text-2xl text-green-100 max-w-2xl">
                {service.tagline}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Overview</h2>
                <p className="text-gray-700 text-lg leading-relaxed">
                  {service.description}
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Key Features</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {service.features.map((feature, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-3 bg-green-50 p-4 rounded-xl"
                    >
                      <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700 font-medium">{feature}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Benefits</h2>
                <ul className="space-y-3">
                  {service.benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-green-600 rounded-full mt-2 flex-shrink-0" />
                      <span className="text-gray-700 text-lg">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {service.commodities && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                >
                  <h2 className="text-3xl font-bold text-gray-900 mb-6">Available Commodities</h2>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {service.commodities.map((commodity, index) => (
                      <div
                        key={index}
                        className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-xl border border-green-200 text-center"
                      >
                        <span className="text-gray-800 font-semibold text-sm">{commodity}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="sticky top-24 space-y-6"
              >
                {/* CTA Card */}
                <div className="bg-gradient-to-br from-green-600 to-green-800 rounded-2xl p-8 text-white shadow-2xl">
                  <h3 className="text-2xl font-bold mb-4">Ready to Get Started?</h3>
                  <p className="mb-6 text-green-100">
                    Contact us today to learn more about how we can help you achieve your agricultural goals.
                  </p>
                  <a
                    href={service.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-white text-green-700 px-6 py-3 rounded-xl font-semibold hover:bg-green-50 transition-colors flex items-center justify-center gap-2"
                  >
                    {service.cta}
                    <ExternalLink className="w-5 h-5" />
                  </a>
                </div>

                {/* Contact Info */}
                <div className="bg-white rounded-2xl p-6 shadow-lg border border-green-100">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Contact Information</h3>
                  <div className="space-y-3 text-sm">
                    <div>
                      <p className="text-gray-500 mb-1">Phone</p>
                      <a href="tel:+2348028476570" className="text-green-600 font-semibold hover:underline">
                        +234 802 847 6570
                      </a>
                    </div>
                    <div>
                      <p className="text-gray-500 mb-1">Email</p>
                      <a href="mailto:info@greenbles.ng" className="text-green-600 font-semibold hover:underline">
                        info@greenbles.ng
                      </a>
                    </div>
                    <div>
                      <p className="text-gray-500 mb-1">Address</p>
                      <p className="text-gray-700">
                        22b Moshood Street, Jimoh Balogun Street,<br />
                        Off CMD Road, Ikosi Ketu,<br />
                        Lagos, Nigeria
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServiceDetail;
