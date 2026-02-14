import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const PartnersGallery = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true });

  const partners = [
    {
      name: 'Tony Elumelu Foundation',
      logo: 'https://greenbles.ng/wp-content/uploads/2022/10/download-1-1-1.png',
      type: 'Founding Partner'
    },
    {
      name: 'Bay Agro',
      logo: 'https://greenbles.ng/wp-content/uploads/2022/10/baay-agro_secondary_logo-1-1.png',
      type: 'Strategic Partner'
    },
    {
      name: 'Mafa Rice',
      logo: 'https://greenbles.ng/wp-content/uploads/2025/02/WhatsApp-Image-2025-02-08-at-11.42.27.jpeg',
      type: 'Partner'
    },
    {
      name: 'The African Farmers Stories',
      logo: 'https://greenbles.ng/wp-content/uploads/2022/10/TAFS-icon-copy-3-1-1.png',
      type: 'Media Partner'
    },
    {
      name: 'Village Market',
      logo: 'https://greenbles.ng/wp-content/uploads/2022/10/Villmarket-1-1.png',
      type: 'Distribution Partner'
    },
    {
      name: 'Ecotutu',
      logo: 'https://greenbles.ng/wp-content/uploads/2022/10/ecotutu-large-logo-1536x333-1-1-1.png',
      type: 'Partner'
    }
  ];

  const galleryImages = [
    {
      url: 'https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=600&auto=format&fit=crop',
      title: 'Farm Training Session'
    },
    {
      url: 'https://images.unsplash.com/photo-1560493676-04071c5f467b?w=600&auto=format&fit=crop',
      title: 'Harvest Season'
    },
    {
      url: 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?w=600&auto=format&fit=crop',
      title: 'Agricultural Innovation'
    },
    {
      url: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=600&auto=format&fit=crop',
      title: 'Empowering Women Farmers'
    },
    {
      url: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=600&auto=format&fit=crop',
      title: 'Modern Farming Techniques'
    },
    {
      url: 'https://images.unsplash.com/photo-1605000797499-95a51c5269ae?w=600&auto=format&fit=crop',
      title: 'Community Development'
    },
    {
      url: 'https://images.unsplash.com/photo-1596464716127-f2a82984de30?w=600&auto=format&fit=crop',
      title: 'Rice Production'
    },
    {
      url: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=600&auto=format&fit=crop',
      title: 'Export Quality Products'
    },
    {
      url: 'https://images.unsplash.com/photo-1566281796817-93bc94d7dbd2?w=600&auto=format&fit=crop',
      title: 'Farm Mechanization'
    },
    {
      url: 'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?w=600&auto=format&fit=crop',
      title: 'Youth Training Program'
    },
    {
      url: 'https://images.unsplash.com/photo-1595855759920-86582396756a?w=600&auto=format&fit=crop',
      title: 'Quality Produce'
    },
    {
      url: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=600&auto=format&fit=crop',
      title: 'Sustainable Agriculture'
    }
  ];

  return (
    <section ref={sectionRef} className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Partners Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-green-600 font-semibold tracking-wider uppercase text-sm">Trusted By</span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-4 mb-6">
            Our{' '}
            <span className="bg-gradient-to-r from-green-600 to-green-800 bg-clip-text text-transparent">
              Partners
            </span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Collaborating with leading organizations to drive agricultural innovation across Africa
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-green-500 to-green-700 mx-auto rounded-full mt-6" />
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-20">
          {partners.map((partner, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all border border-green-100 flex flex-col items-center justify-center group"
            >
              <div className="w-full h-24 flex items-center justify-center mb-3 overflow-hidden">
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className="max-w-full max-h-full object-contain group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <p className="text-xs text-gray-500 text-center font-medium">{partner.type}</p>
            </motion.div>
          ))}
        </div>

        {/* Gallery Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mb-12"
        >
          <span className="text-green-600 font-semibold tracking-wider uppercase text-sm">Gallery</span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-4 mb-6">
            Our{' '}
            <span className="bg-gradient-to-r from-green-600 to-green-800 bg-clip-text text-transparent">
              Work
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-green-500 to-green-700 mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
              className="group relative rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all cursor-pointer h-64"
            >
              <img
                src={image.url}
                alt={image.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-white text-xl font-bold">{image.title}</h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PartnersGallery;
