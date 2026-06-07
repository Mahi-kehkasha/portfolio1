import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'services', label: 'Services' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'testimonials', label: 'Testimonials' },
  { id: 'contact', label: 'Contact' }
];

const Navigation = ({ onContactClick }) => {
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Update active section based on scroll position
      const sections = navItems.map(item => document.getElementById(item.id));
      const scrollPos = window.scrollY + 150;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPos) {
          setActiveSection(navItems[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-[#0E0B1F]/90 backdrop-blur-xl border-b border-[#7C3AED]/10' 
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* MK Monogram Logo */}
        <button
          onClick={() => scrollToSection('home')}
          className="text-2xl font-bold text-[#EDE9FE] hover:text-[#7C3AED] transition-colors"
          style={{ fontFamily: 'Geist, Inter, sans-serif' }}
        >
          MK
        </button>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8">
          {navItems.slice(1).map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`text-sm font-medium transition-all duration-300 ${
                activeSection === item.id
                  ? 'text-[#7C3AED]'
                  : 'text-[#9D97B5] hover:text-[#EDE9FE]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* CTA Button - Coral Accent */}
        <button
          onClick={onContactClick}
          className="hidden lg:block px-6 py-2.5 bg-[#FF5C39] text-white rounded-full font-medium text-sm hover:bg-[#E54D2E] transition-all duration-300 hover:shadow-lg hover:shadow-[#FF5C39]/30 hover:-translate-y-0.5"
        >
          Let's talk
        </button>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="lg:hidden p-2 text-[#EDE9FE] hover:text-[#7C3AED] transition-colors"
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <>
          {/* Overlay */}
          <div 
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          
          {/* Menu Panel */}
          <div className="fixed top-[72px] right-0 bottom-0 w-[280px] bg-[#1A1430] border-l border-[#7C3AED]/10 z-40 lg:hidden overflow-y-auto">
            <div className="flex flex-col gap-2 p-6">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`text-left px-4 py-3 rounded-lg transition-all duration-300 ${
                    activeSection === item.id
                      ? 'bg-[#7C3AED]/20 text-[#7C3AED] font-semibold'
                      : 'text-[#9D97B5] hover:bg-[#7C3AED]/10 hover:text-[#EDE9FE]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              
              {/* Mobile CTA */}
              <button
                onClick={() => {
                  onContactClick();
                  setIsMobileMenuOpen(false);
                }}
                className="mt-4 px-6 py-3 bg-[#FF5C39] text-white rounded-lg font-semibold hover:bg-[#E54D2E] transition-all duration-300 text-center"
              >
                Let's talk
              </button>
            </div>
          </div>
        </>
      )}
    </nav>
  );
};

export default Navigation;
