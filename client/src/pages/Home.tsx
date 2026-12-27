import { Gallery, Packages, Testimonials } from "../components/GalleryPackagesReviews";
import Hero from "../components/Hero";
import Navbar from "../components/Navbar";
import { About, Experience, Services, WhyChoose } from "../components/Sections";
import { Booking, Contact, Footer } from "../components/BookingContactFooter";

export default function Home() {
  return (
    <div className="min-h-screen bg-ivory font-sans text-charcoal">
      <a
        href="#services"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-gold focus:px-5 focus:py-2.5 focus:text-white"
      >
        Skip to treatments
      </a>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Experience />
        <WhyChoose />
        <Gallery />
        <Packages />
        <Testimonials />
        <Booking />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
