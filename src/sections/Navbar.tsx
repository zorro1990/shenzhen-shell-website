import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';

const Navbar = () => {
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
    { name: '首页', href: '#hero' },
    { name: '关于壳子', href: '#about' },
    { name: '核心业务', href: '#business' },
    { name: '设备实力', href: '#equipment' },
    { name: '荣誉资质', href: '#honors' },
    { name: '联系我们', href: '#contact' },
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
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300
                   ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'}`}
      >
        <div className="container-custom">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#hero');
              }}
              className="flex items-center gap-2"
            >
              <div className={`text-2xl font-bold transition-colors ${isScrolled ? 'text-[#1E3A5F]' : 'text-white'}`}>
                壳子
              </div>
              <div className={`text-xs transition-colors ${isScrolled ? 'text-[#F5A623]' : 'text-white/70'}`}>
                SHENZHEN KEZI
              </div>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(link.href);
                  }}
                  className={`text-sm font-medium transition-colors hover:text-[#F5A623]
                             ${isScrolled ? 'text-gray-700' : 'text-white/90'}`}
                >
                  {link.name}
                </a>
              ))}
            </div>

            {/* CTA Button */}
            <div className="hidden lg:flex items-center gap-4">
              <a
                href="tel:0755-XXXXXXXX"
                className={`flex items-center gap-2 text-sm font-medium transition-colors
                           ${isScrolled ? 'text-[#1E3A5F]' : 'text-white'}`}
              >
                <Phone className="w-4 h-4" />
                0755-XXXXXXXX
              </a>
              <button
                onClick={() => scrollToSection('#contact')}
                className="btn-primary text-sm py-2 px-6"
              >
                在线咨询
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`lg:hidden p-2 transition-colors ${isScrolled ? 'text-[#1E3A5F]' : 'text-white'}`}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-300
                   ${isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-black/50"
          onClick={() => setIsMobileMenuOpen(false)}
        />

        {/* Menu Panel */}
        <div
          className={`absolute top-0 right-0 w-80 max-w-full h-full bg-white shadow-xl transition-transform duration-300
                     ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}
        >
          <div className="p-6 pt-24">
            <div className="space-y-4">
              {navLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(link.href);
                  }}
                  className="block py-3 text-lg font-medium text-gray-700 hover:text-[#F5A623] transition-colors border-b border-gray-100"
                >
                  {link.name}
                </a>
              ))}
            </div>

            <div className="mt-8">
              <button
                onClick={() => scrollToSection('#contact')}
                className="w-full btn-primary"
              >
                在线咨询
              </button>
            </div>

            <div className="mt-8 pt-8 border-t border-gray-100">
              <a
                href="tel:0755-XXXXXXXX"
                className="flex items-center gap-2 text-gray-600"
              >
                <Phone className="w-5 h-5 text-[#F5A623]" />
                0755-XXXXXXXX
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
