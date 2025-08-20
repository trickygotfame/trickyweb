import React from 'react';
import { Instagram, Mail, MapPin, Phone } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black border-t border-purple-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">T</span>
              </div>
              <span className="ml-3 text-white font-bold text-xl">Tricky</span>
            </div>
            <p className="text-gray-400 max-w-sm">
              Creative professional specializing in graphics design, web development, and digital marketing in Kochi, Kerala.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-white font-semibold text-lg">Quick Links</h3>
            <div className="space-y-2">
              <a href="#home" className="block text-gray-400 hover:text-purple-400 transition-colors">Home</a>
              <a href="#about" className="block text-gray-400 hover:text-purple-400 transition-colors">About</a>
              <a href="#services" className="block text-gray-400 hover:text-purple-400 transition-colors">Services</a>
              <a href="#contact" className="block text-gray-400 hover:text-purple-400 transition-colors">Contact</a>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-white font-semibold text-lg">Connect</h3>
            <div className="space-y-3">
              <div className="flex items-center text-gray-400">
                <MapPin className="w-5 h-5 text-purple-400 mr-3 flex-shrink-0" />
                <span>Kochi, Kerala, India</span>
              </div>
              <div className="flex items-center text-gray-400">
                <Instagram className="w-5 h-5 text-purple-400 mr-3 flex-shrink-0" />
                <a 
                  href="https://instagram.com/ftkukku" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-purple-400 transition-colors"
                >
                  @ftkukku
                </a>
              </div>
              <div className="flex items-center text-gray-400">
                <Phone className="w-5 h-5 text-purple-400 mr-3 flex-shrink-0" />
                <a 
                  href="https://wa.me/918089153924" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-purple-400 transition-colors"
                >
                  +91 8089153924
                </a>
              </div>
              <div className="flex items-center text-gray-400">
                <Mail className="w-5 h-5 text-purple-400 mr-3 flex-shrink-0" />
                <span>lm7mp4@gmail.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-purple-500/20 mt-12 pt-8 text-center">
          <p className="text-gray-400">
            © 2024 Tricky. All rights reserved. Built with passion in Kochi, Kerala.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;