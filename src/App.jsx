import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Stats from "./components/Stats";
import Testimonials from "./components/Testimonials";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import Trust from "./components/Trust";
import Showcase from "./components/Showcase";
import Pricing from "./components/Pricing";
import ScrollProgress from "./components/ScrollProgress";
import Contact from "./components/Contact";



export default function App() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <Hero />
      <Trust/>
      <Features />
      <Showcase/>
      <Stats />
      <Testimonials />
      <Pricing />
      <Contact />
      <CTA />
      <Footer />
    </>
  );
}
