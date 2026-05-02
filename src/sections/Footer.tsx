import { MapPin, Phone, Mail, Instagram, Youtube, Facebook, ArrowUpRight } from 'lucide-react';

const Footer = () => {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-black text-white pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#home');
              }}
              className="inline-block mb-6"
            >
              <span
                className="text-3xl tracking-tight"
                style={{ fontFamily: "'Instrument Serif', serif" }}
              >
                Aethera<sup className="text-sm">®</sup>
              </span>
            </a>
            <p className="text-sm text-white/60 mb-6 leading-relaxed">
              Crafting unforgettable adventures since 2015. Trekking, safaris,
              and rafting experiences that transform lives.
            </p>
            <div className="flex gap-4">
              {[
                { icon: <Instagram size={18} />, label: 'Instagram' },
                { icon: <Youtube size={18} />, label: 'YouTube' },
                { icon: <Facebook size={18} />, label: 'Facebook' },
              ].map((social) => (
                <button
                  key={social.label}
                  onClick={() => {
                    alert(`Follow us on ${social.label}! Link coming soon.`);
                  }}
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                  aria-label={social.label}
                >
                  {social.icon}
                </button>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-medium mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { label: 'Home', href: '#home' },
                { label: 'Treks & Availability', href: '#treks' },
                { label: 'Adventure Gallery', href: '#gallery' },
                { label: 'Itinerary', href: '#itinerary' },
                { label: 'Safety Protocol', href: '#safety' },
                { label: 'Book Now', href: '#booking' },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="text-sm text-white/60 hover:text-white transition-colors flex items-center gap-1 group"
                  >
                    {link.label}
                    <ArrowUpRight
                      size={12}
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Adventures */}
          <div>
            <h4 className="font-medium mb-6">Adventures</h4>
            <ul className="space-y-3">
              {[
                'Himalayan Treks',
                'Jeep Safaris',
                'River Rafting',
                'Corporate Packages',
                'Custom Expeditions',
                'Photography Tours',
              ].map((item) => (
                <li key={item}>
                  <a
                    href="#treks"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection('#treks');
                    }}
                    className="text-sm text-white/60 hover:text-white transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-medium mb-6">Contact Us</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin size={16} className="text-white/40 mt-1 flex-shrink-0" />
                <p className="text-sm text-white/60">
                  42, Adventure Lane, Rajpur Road
                  <br />
                  Dehradun, Uttarakhand 248001
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={16} className="text-white/40 flex-shrink-0" />
                <a
                  href="tel:+919876543210"
                  className="text-sm text-white/60 hover:text-white transition-colors"
                >
                  +91 98765 43210
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={16} className="text-white/40 flex-shrink-0" />
                <a
                  href="mailto:hello@aetheraadventures.com"
                  className="text-sm text-white/60 hover:text-white transition-colors"
                >
                  hello@aetheraadventures.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} Aethera Adventures. All rights reserved.
          </p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Service', 'Cancellation Policy'].map(
              (item) => (
                <button
                  key={item}
                  onClick={() => {
                    alert(`${item} page coming soon!`);
                  }}
                  className="text-xs text-white/40 hover:text-white transition-colors"
                >
                  {item}
                </button>
              )
            )}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
