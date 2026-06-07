import React from 'react';
import { Linkedin, Instagram, MessageCircle } from 'lucide-react';
import { personalInfo } from '../../mock';

const Footer = () => {
  return (
    <footer className="py-12 px-6 border-t border-[#7C3AED]/10">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Copyright */}
          <p className="text-[#9D97B5] text-sm">
            © 2026 Maheen Kehkasha. All rights reserved.
          </p>
          
          {/* Social Links */}
          <div className="flex gap-4">
            <a
              href="https://linkedin.com/in/maheen-kehkasha-8a6a9a245"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#9D97B5] hover:text-[#7C3AED] transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="https://instagram.com/maheenkehkasha"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#9D97B5] hover:text-[#7C3AED] transition-colors"
              aria-label="Instagram"
            >
              <Instagram size={20} />
            </a>
            <a
              href={personalInfo.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#9D97B5] hover:text-[#22D3A5] transition-colors"
              aria-label="WhatsApp"
            >
              <MessageCircle size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
