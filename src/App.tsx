import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { StorySection } from './components/StorySection';
import { SignatureFire } from './components/SignatureFire';
import { MenuSection } from './components/MenuSection';
import { ExperienceSection } from './components/ExperienceSection';
import { GallerySection } from './components/GallerySection';
import { Testimonials } from './components/Testimonials';
import { ReservationModal } from './components/ReservationModal';
import { Footer } from './components/Footer';

function App() {
  const [isReservationOpen, setIsReservationOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#050505] text-[#f5ecd9] font-sans antialiased selection:bg-gold-500 selection:text-charcoal-950">
      {/* Editorial noise overlay */}
      <div className="noise-overlay" />

      {/* Navigation */}
      <Navbar onReserveClick={() => setIsReservationOpen(true)} />

      {/* Main Content Layout */}
      <main>
        {/* Fullscreen Hero */}
        <Hero onReserveClick={() => setIsReservationOpen(true)} />

        {/* Brand Story */}
        <StorySection />

        {/* Signature Fire Horizontal Drag Slider */}
        <SignatureFire />

        {/* Interactive Menu Filtering */}
        <MenuSection />

        {/* Dubai Fine Dining Experience Blocks */}
        <ExperienceSection />

        {/* Masonry Editorial Gallery + Lightbox */}
        <GallerySection />

        {/* Auto-sliding client testimonials */}
        <Testimonials />
      </main>

      {/* Footer */}
      <Footer />

      {/* Reservation Booking Overlay Modal */}
      <ReservationModal
        isOpen={isReservationOpen}
        onClose={() => setIsReservationOpen(false)}
      />
    </div>
  );
}

export default App;
