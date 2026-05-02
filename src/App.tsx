import Navigation from './sections/Navigation';
import Hero from './sections/Hero';
import AvailabilityCalendar from './sections/AvailabilityCalendar';
import Gallery from './sections/Gallery';
import Itinerary from './sections/Itinerary';
import Checklist from './sections/Checklist';
import Location from './sections/Location';
import Payment from './sections/Payment';
import Reviews from './sections/Reviews';
import Safety from './sections/Safety';
import Footer from './sections/Footer';
import WhatsAppButton from './sections/WhatsAppButton';

function App() {
  return (
    <div className="min-h-screen bg-white">
      {/* Fixed Navigation */}
      <Navigation />

      {/* Hero Section with Video Background */}
      <Hero />

      {/* Feature 1: Live Availability Calendar */}
      <AvailabilityCalendar />

      {/* Feature 2: Adventure Gallery */}
      <Gallery />

      {/* Feature 3: Day-wise Itinerary */}
      <Itinerary />

      {/* Feature 4: What to Carry & Inclusions */}
      <Checklist />

      {/* Feature 6: Google Maps & How to Reach */}
      <Location />

      {/* Feature 7: Payment Gateway */}
      <Payment />

      {/* Feature 8: Reviews & Trust Signals */}
      <Reviews />

      {/* Feature 9: Emergency & Safety */}
      <Safety />

      {/* Footer */}
      <Footer />

      {/* Feature 5: WhatsApp Quick Chat (Floating) */}
      <WhatsAppButton />
    </div>
  );
}

export default App;
