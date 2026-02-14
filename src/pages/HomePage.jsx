import Hero from '../components/Hero';
import ImageSlider from '../components/ImageSlider';
import About from '../components/About';
import EmpowermentSection from '../components/EmpowermentSection';
import Services from '../components/Services';
import PartnersGallery from '../components/PartnersGallery';
import Contact from '../components/Contact';

const HomePage = () => {
  return (
    <>
      <Hero />
      <ImageSlider />
      <About />
      <EmpowermentSection />
      <Services />
      <PartnersGallery />
      <Contact />
    </>
  );
};

export default HomePage;
