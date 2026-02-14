import { useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Users, Award, Target, TrendingUp } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef(null);
  const statsRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  useEffect(() => {
    if (isInView && statsRef.current) {
      const stats = statsRef.current.querySelectorAll('.stat-number');
      
      stats.forEach((stat) => {
        const target = parseInt(stat.getAttribute('data-target'));
        gsap.to(stat, {
          innerText: target,
          duration: 2,
          snap: { innerText: 1 },
          scrollTrigger: {
            trigger: stat,
            start: 'top 80%',
          },
          onUpdate: function() {
            stat.innerText = Math.ceil(stat.innerText);
          }
        });
      });
    }
  }, [isInView]);

  const stats = [
    { icon: Users, label: 'Smallholder Farmers', value: 300, suffix: '+' },
    { icon: Award, label: 'Youths Trained', value: 400, suffix: '+' },
    { icon: Target, label: 'Years Experience', value: 9, suffix: '+' },
    { icon: TrendingUp, label: 'Success Stories', value: 50, suffix: '+' }
  ];

  return (
    <section id="about" ref={sectionRef} className="py-24 bg-gradient-to-b from-white to-green-50 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, #16a34a 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-green-600 font-semibold tracking-wider uppercase text-sm">Our Story</span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-4 mb-6">
            From Retail Business To{' '}
            <span className="bg-gradient-to-r from-green-600 to-green-800 bg-clip-text text-transparent">
              AgTech Company
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-green-500 to-green-700 mx-auto rounded-full" />
        </motion.div>

        {/* Story Content */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-xl border border-green-100">
              <p className="text-gray-700 leading-relaxed text-lg mb-4">
                In <span className="font-bold text-green-700">2015</span>, our Greenbles idea to fight food insecurity in Nigeria was selected amongst the 1000 African entrepreneurs by the{' '}
                <span className="font-semibold text-green-700">Tony Elumelu Foundation</span>.
              </p>
              <p className="text-gray-700 leading-relaxed text-lg mb-4">
                From the first day, the team's mission was clear: to use technology to solve food insecurity and create sustainable environment for smallholder farmers.
              </p>
              <p className="text-gray-700 leading-relaxed text-lg">
                While it has not been an easy journey, today we have over <span className="font-bold text-green-700">300 smallholder farmers</span> across Nigeria.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-6"
          >
            <div className="bg-gradient-to-br from-green-600 to-green-800 p-8 rounded-2xl shadow-2xl text-white">
              <h3 className="text-2xl font-bold mb-4">Promoting Agriculture In Africa</h3>
              <p className="leading-relaxed mb-4">
                GREENBLES was established to promote agriculture in Africa. Starting from Nigeria, we have identified a need within the society to support local farmers.
              </p>
              <p className="leading-relaxed">
                As a tech for agriculture startup, we mentor, connect and promote Agriprenuers in the supply chain of cocoa, cashew, cassava, soyabeans, maize, palm, plantain, ginger, turmeric, sesame, hibiscus e.t.c for local and export trade.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Stats Section */}
        <motion.div
          ref={statsRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
              className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow border border-green-100 text-center group hover:border-green-300"
            >
              <div className="bg-gradient-to-br from-green-500 to-green-700 w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <stat.icon className="w-7 h-7 text-white" />
              </div>
              <div className="text-4xl font-bold text-gray-900 mb-2">
                <span className="stat-number" data-target={stat.value}>0</span>
                <span className="text-green-600">{stat.suffix}</span>
              </div>
              <div className="text-gray-600 text-sm font-medium">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-r from-green-50 to-green-100 p-8 rounded-2xl border border-green-200">
            <p className="text-gray-800 text-lg leading-relaxed max-w-4xl mx-auto">
              We also take pride in the success stories of many who we have helped start their farms and make more money as agriprenuers. On the record, we have trained more than 400 youths on Agriprenuership, as well as help promote women owned MadeinNaija food brands in access market fit and international entry.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
