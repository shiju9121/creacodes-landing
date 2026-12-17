import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Works from './components/Works';
import Faq from './components/Faq';
import Testimonials from './components/Testimonials';
import Blog from './components/Blog';
import CtaFooter from './components/CtaFooter';
import BookingModal from './components/BookingModal';

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false);

  return (
    <>
      <Navbar onOpenBooking={() => setBookingOpen(true)} />
      <main>
        <Hero onOpenBooking={() => setBookingOpen(true)} />
        <About />
        <Services onOpenBooking={() => setBookingOpen(true)} />
        <Works />
        <Faq />
        <Testimonials />
        <Blog />
        <CtaFooter onOpenBooking={() => setBookingOpen(true)} />
      </main>
      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
    </>
  );
}