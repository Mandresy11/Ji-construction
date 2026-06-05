import Hero from '../components/home/Hero';
import ServicesGrid from '../components/home/ServicesGrid';
import RealisationsGallery from '../components/home/RealisationsGallery';
import WhyUs from '../components/home/WhyUs';
import Testimonials from '../components/home/Testimonials';

const Home = () => {
  return (
    <main>
      <Hero />
      <ServicesGrid />
      <RealisationsGallery />
      <WhyUs />
      <Testimonials />
    </main>
  );
};

export default Home;