import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import SignalField from '../components/SignalField';
import SignalNavigation from '../components/SignalNavigation';
import WhatsAppButton from '../components/WhatsAppButton';
import { 
  ArrowRight, Code, TrendingUp, Share2, Target, Palette, Server,
  Mail, Phone, Linkedin, Instagram, ExternalLink, ChevronUp
} from 'lucide-react';
import { personalInfo, services, projects, skills, workExperience, testimonials } from '../mock';

const SignalPortfolio = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formStatus, setFormStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  const iconMap = {
    Code, TrendingUp, Share2, Target, Palette, Server
  };

  // Scroll to top button visibility
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle contact form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFormStatus({ type: '', message: '' });

    try {
      const API_URL = process.env.REACT_APP_BACKEND_URL || 'http://localhost:8001';
      const response = await fetch(`${API_URL}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setFormStatus({ 
          type: 'success', 
          message: 'Message sent successfully! I\'ll get back to you soon.' 
        });
        setFormData({ name: '', email: '', message: '' });
      } else {
        setFormStatus({ 
          type: 'error', 
          message: data.message || 'Something went wrong. Please try again.' 
        });
      }
    } catch (error) {
      setFormStatus({ 
        type: 'error', 
        message: 'Failed to send message. Please try again later.' 
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* SEO Meta Tags */}
      <Helmet>
        <html lang="en" />
        <title>Maheen Kehkasha | Digital Marketer & Social Media Manager in Bengaluru</title>
        <meta 
          name="description" 
          content="Digital marketer in Bengaluru blending SEO, paid social, and content into systems that convert attention into revenue." 
        />
        <meta 
          name="keywords" 
          content="digital marketer Bengaluru, social media manager, SEO specialist, Meta ads expert, MERN developer, freelance digital marketing" 
        />
        
        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Maheen Kehkasha | Digital Marketer & Social Media Manager in Bengaluru" />
        <meta property="og:description" content="Digital marketer in Bengaluru blending SEO, paid social, and content into systems that convert attention into revenue." />
        <meta property="og:url" content="https://maheenkehkasha.netlify.app" />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Maheen Kehkasha | Digital Marketer & Social Media Manager" />
        <meta name="twitter:description" content="Digital marketer in Bengaluru blending SEO, paid social, and content into systems that convert attention into revenue." />
        
        {/* JSON-LD Schema */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            "name": "Maheen Kehkasha",
            "jobTitle": "Digital Marketer & Social Media Manager",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Bengaluru",
              "addressCountry": "India"
            },
            "email": "connectmaheenk@gmail.com",
            "telephone": "+917899275871",
            "url": "https://maheenkehkasha.netlify.app"
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ProfessionalService",
            "name": "Maheen Kehkasha Digital Marketing",
            "serviceType": ["SEO Services", "Social Media Management", "Meta Advertising", "Website Development", "Digital Marketing Consulting"],
            "provider": {
              "@type": "Person",
              "name": "Maheen Kehkasha"
            },
            "areaServed": "Bengaluru, India"
          })}
        </script>
      </Helmet>

      {/* Navigation */}
      <SignalNavigation onContactClick={() => scrollToSection('contact')} />

      {/* WhatsApp Floating Button */}
      <WhatsAppButton />

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-24 right-6 z-40 w-12 h-12 bg-[#7C3AED] rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
          aria-label="Scroll to top"
        >
          <ChevronUp size={24} className="text-white" />
        </button>
      )}

      <div className="min-h-screen bg-[#0E0B1F]">
        {/* HERO SECTION */}
        <section id="home" className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
          {/* Signal Field Background Animation */}
          <SignalField />
          
          <div className="relative z-10 text-center max-w-4xl mx-auto">
            <h1 className="gradient-text mb-6 fade-up" style={{ fontFamily: 'Geist, Inter, sans-serif' }}>
              {personalInfo.name}
            </h1>
            
            <p className="text-2xl md:text-3xl font-semibold text-[#EDE9FE] mb-4 fade-up" style={{ animationDelay: '0.1s' }}>
              {personalInfo.tagline}
            </p>
            
            <p className="text-lg md:text-xl text-[#9D97B5] mb-10 max-w-2xl mx-auto leading-relaxed fade-up" style={{ animationDelay: '0.2s' }}>
              {personalInfo.description}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8 fade-up" style={{ animationDelay: '0.3s' }}>
              <button
                onClick={() => scrollToSection('projects')}
                className="btn-primary flex items-center gap-2"
              >
                See my work <ArrowRight size={18} />
              </button>
              
              <button
                onClick={() => scrollToSection('contact')}
                className="btn-accent"
              >
                Let's talk
              </button>
            </div>
            
            {/* Social Links */}
            <div className="flex gap-6 justify-center fade-up" style={{ animationDelay: '0.4s' }}>
              <a
                href="https://linkedin.com/in/maheen-kehkasha-8a6a9a245"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#9D97B5] hover:text-[#7C3AED] transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={24} />
              </a>
              <a
                href="https://instagram.com/maheenkehkasha"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#9D97B5] hover:text-[#7C3AED] transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={24} />
              </a>
              <a
                href={personalInfo.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#9D97B5] hover:text-[#22D3A5] transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle size={24} />
              </a>
            </div>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section id="about" className="py-24 px-6">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-center mb-12">More than marketing — measurable growth</h2>
            
            <p className="text-lg text-[#9D97B5] text-center mb-12 max-w-3xl mx-auto leading-relaxed">
              I don't just run campaigns — I build the systems behind them. From search visibility to paid social to the website itself, I connect every part of the funnel around one goal: turning visitors into customers. Strategy, execution, and the technical setup to back it — handled by one person who sees the whole picture.
            </p>
            
            {/* Feature Tags */}
            <div className="flex flex-wrap gap-4 justify-center">
              <div className="px-6 py-3 rounded-full bg-[#1A1430] border border-[#7C3AED]/20 text-[#EDE9FE]">
                <span className="text-[#9D97B5]">Leads with</span> — Digital Marketing
              </div>
              <div className="px-6 py-3 rounded-full bg-[#1A1430] border border-[#7C3AED]/20 text-[#EDE9FE]">
                <span className="text-[#9D97B5]">Pairs with</span> — Social Media Management
              </div>
              <div className="px-6 py-3 rounded-full bg-[#1A1430] border border-[#7C3AED]/20 text-[#EDE9FE]">
                <span className="text-[#9D97B5]">Backed by</span> — Web Development
              </div>
            </div>
          </div>
        </section>

        {/* REST OF SECTIONS CONTINUE IN NEXT FILE DUE TO LENGTH */}
      </div>
    </>
  );
};

export default SignalPortfolio;
