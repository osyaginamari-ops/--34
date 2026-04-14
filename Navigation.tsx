import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { MapPin, Menu, X } from 'lucide-react';

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'О нас', href: '#why-us' },
    { label: 'Направления', href: '#directions' },
    { label: 'Туры', href: '#tours' },
    { label: 'Как это работает', href: '#how-it-works' },
    { label: 'Сезоны', href: '#seasons' },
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
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-lg py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a
              href="#"
              className="flex items-center gap-2"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <div className={`w-9 h-9 rounded-lg flex items-center justify-center transition-colors ${
                isScrolled ? 'bg-[#E85D4E]' : 'bg-white/20 backdrop-blur-sm'
              }`}>
                <MapPin className="w-5 h-5 text-white" />
              </div>
              <div className="hidden sm:block">
                <span className={`font-bold text-lg transition-colors ${
                  isScrolled ? 'text-[#2D3748]' : 'text-white'
                }`}>
                  Нулевая миля
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollToSection(link.href)}
                  className={`text-sm font-medium transition-colors hover:text-[#E85D4E] ${
                    isScrolled ? 'text-[#4A5568]' : 'text-white/90'
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="hidden lg:flex items-center gap-3">
              <Button
                variant="ghost"
                size="sm"
                className={`transition-colors ${
                  isScrolled
                    ? 'text-[#4A5568] hover:text-[#E85D4E]'
                    : 'text-white hover:text-white hover:bg-white/10'
                }`}
              >
                +7 (8442) 555-000
              </Button>
              <Button
                size="sm"
                className="bg-[#E85D4E] hover:bg-[#D44A3C] text-white"
              >
                Забронировать
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? (
                <X className={`w-6 h-6 ${isScrolled ? 'text-[#2D3748]' : 'text-white'}`} />
              ) : (
                <Menu className={`w-6 h-6 ${isScrolled ? 'text-[#2D3748]' : 'text-white'}`} />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-300 ${
          isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      >
        <div className="absolute inset-0 bg-black/50" onClick={() => setIsMobileMenuOpen(false)} />
        <div
          className={`absolute top-0 right-0 w-80 max-w-full h-full bg-white shadow-xl transition-transform duration-300 ${
            isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="p-6 pt-20">
            <div className="space-y-4">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollToSection(link.href)}
                  className="block w-full text-left text-lg font-medium text-[#2D3748] hover:text-[#E85D4E] py-2 transition-colors"
                >
                  {link.label}
                </button>
              ))}
            </div>
            <div className="mt-8 pt-8 border-t border-gray-100 space-y-4">
              <a
                href="tel:+78442555000"
                className="block text-lg font-medium text-[#E85D4E]"
              >
                +7 (8442) 555-000
              </a>
              <Button className="w-full bg-[#E85D4E] hover:bg-[#D44A3C] text-white">
                Забронировать тур
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navigation;
