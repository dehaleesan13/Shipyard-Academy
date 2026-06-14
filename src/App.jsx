import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Vision from "./components/Vision";
import Courses from "./components/Courses";
import Consultancy from "./components/Consultancy";
import Gallery from "./components/Gallery";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";

export default function App() {
  return (
    <div className="bg-background min-h-screen text-white font-sans antialiased selection:bg-[#c9a84c] selection:text-[#040d1a]">
      <Navbar />
      <Hero />
      <About />
      <Vision />
      <Courses />
      <Consultancy />
      <Gallery />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}