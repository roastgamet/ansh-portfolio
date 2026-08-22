import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Work from "./components/Work";
import DemoWebsites from "./components/DemoWebsites";
import Services from "./components/Services";
import HowItWorks from "./components/HowItWorks";
import Pricing from "./components/Pricing";
import WhyWorkWithMe from "./components/WhyWorkWithMe";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import FinalCTA from "./components/FinalCTA";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-bg">
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Work />
        <DemoWebsites />
        <Services />
        <HowItWorks />
        <Pricing />
        <WhyWorkWithMe />
        <About />
        <FAQ />
        <Contact />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
