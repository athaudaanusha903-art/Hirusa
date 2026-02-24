import React from 'react';
import { BookOpen, MapPin, Phone, Mail, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import { Page } from '../App';

interface FooterProps {
  setCurrentPage: (page: Page) => void;
}

export default function Footer({ setCurrentPage }: FooterProps) {
  return (
    <footer className="bg-school-navy text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="bg-white/10 p-2 rounded-lg">
                <BookOpen size={24} className="text-school-gold" />
              </div>
              <div>
                <h2 className="font-serif font-bold text-xl leading-tight text-white">Oakridge</h2>
                <p className="text-[10px] uppercase tracking-widest text-slate-400 font-semibold">Academy</p>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Empowering students to achieve excellence, embrace responsibility, and contribute meaningfully to a global society.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-slate-400 hover:text-school-gold transition-colors"><Facebook size={20} /></a>
              <a href="#" className="text-slate-400 hover:text-school-gold transition-colors"><Twitter size={20} /></a>
              <a href="#" className="text-slate-400 hover:text-school-gold transition-colors"><Instagram size={20} /></a>
              <a href="#" className="text-slate-400 hover:text-school-gold transition-colors"><Linkedin size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-6 text-white">Quick Links</h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li><button onClick={() => setCurrentPage('about')} className="hover:text-school-gold transition-colors">About Us</button></li>
              <li><button onClick={() => setCurrentPage('academics')} className="hover:text-school-gold transition-colors">Academics</button></li>
              <li><button onClick={() => setCurrentPage('admissions')} className="hover:text-school-gold transition-colors">Admissions</button></li>
              <li><button onClick={() => setCurrentPage('contact')} className="hover:text-school-gold transition-colors">Contact</button></li>
              <li><a href="#" className="hover:text-school-gold transition-colors">Student Portal</a></li>
              <li><a href="#" className="hover:text-school-gold transition-colors">Parent Portal</a></li>
            </ul>
          </div>

          {/* Academics */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-6 text-white">Academics</h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li><a href="#" className="hover:text-school-gold transition-colors">Early Childhood</a></li>
              <li><a href="#" className="hover:text-school-gold transition-colors">Lower School</a></li>
              <li><a href="#" className="hover:text-school-gold transition-colors">Middle School</a></li>
              <li><a href="#" className="hover:text-school-gold transition-colors">Upper School</a></li>
              <li><a href="#" className="hover:text-school-gold transition-colors">College Counseling</a></li>
              <li><a href="#" className="hover:text-school-gold transition-colors">Summer Programs</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-6 text-white">Contact Us</h3>
            <ul className="space-y-4 text-sm text-slate-400">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-school-gold shrink-0 mt-0.5" />
                <span>123 Education Lane<br />Knowledge City, ST 12345</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-school-gold shrink-0" />
                <span>(555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-school-gold shrink-0" />
                <span>info@oakridgeacademy.edu</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} Oakridge Academy. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
