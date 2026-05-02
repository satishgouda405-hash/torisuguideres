import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { label: 'Home', href: '#home', active: true },
    { label: 'Treks', href: '#treks', active: false },
    { label: 'Gallery', href: '#gallery', active: false },
    { label: 'Itinerary', href: '#itinerary', active: false },
    { label: 'Safety', href: '#safety', active: false },
    { label: 'Reach Us', href: '#contact', active: false },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled ? 'glass shadow-sm' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center py-5">
            {/* Logo */}
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#home');
              }}
              className="flex items-center gap-1 group"
            >
              <span
                className="text-2xl lg:text-3xl tracking-tight text-black"
                style={{ fontFamily: "'Instrument Serif', serif" }}
              >
                Aethera<sup className="text-sm">®</sup>
              </span>
            </a>

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center gap-8">
              {menuItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.href);
                  }}
                  className={`text-sm transition-colors duration-300 hover:text-black ${
                    item.active ? 'text-black font-medium' : 'text-[#6F6F6F]'
                  }`}
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {item.label}
                </a>
              ))}
            </div>

            {/* CTA Button */}
            <div className="hidden lg:block">
              <button
                onClick={() => scrollToSection('#booking')}
                className="bg-black text-white rounded-full px-6 py-2.5 text-sm font-medium transition-transform hover:scale-[1.03] active:scale-[0.98]"
              >
                Begin Journey
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-black"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-40 bg-white transition-transform duration-500 lg:hidden ${
          isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8">
          {menuItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(item.href);
              }}
              className={`text-2xl transition-colors ${
                item.active ? 'text-black font-medium' : 'text-[#6F6F6F]'
              }`}
              style={{ fontFamily: "'Instrument Serif', serif" }}
            >
              {item.label}
            </a>
          ))}
          <button
            onClick={() => scrollToSection('#booking')}
            className="bg-black text-white rounded-full px-8 py-3 text-base font-medium mt-4"
          >
            Begin Journey
          </button>
        </div>
      </div>
    </>
  );
};

export default Navigation;
