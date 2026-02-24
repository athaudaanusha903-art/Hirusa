import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Award, Users, BookOpen, Calendar } from 'lucide-react';
import { Page } from '../App';

interface HomeProps {
  setPage: (page: Page) => void;
}

export default function Home({ setPage }: HomeProps) {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-[85vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/seed/school1/1920/1080" 
            alt="Students on campus" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-school-navy/60 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-school-navy/90 via-transparent to-transparent"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto"
          >
            <span className="inline-block py-1 px-3 rounded-full bg-school-gold/20 text-school-gold backdrop-blur-sm border border-school-gold/30 text-sm font-semibold tracking-wider uppercase mb-6">
              Excellence in Education
            </span>
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 leading-tight">
              Inspiring Minds,<br />Shaping Futures.
            </h1>
            <p className="text-lg md:text-xl text-slate-200 mb-10 font-light leading-relaxed">
              Oakridge Academy provides a transformative educational experience that empowers students to become compassionate, innovative leaders of tomorrow.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button 
                onClick={() => setPage('admissions')}
                className="w-full sm:w-auto px-8 py-4 bg-school-gold text-school-navy font-semibold rounded-full hover:bg-yellow-400 transition-colors flex items-center justify-center gap-2"
              >
                Apply for 2027 <ArrowRight size={18} />
              </button>
              <button 
                onClick={() => setPage('about')}
                className="w-full sm:w-auto px-8 py-4 bg-white/10 text-white font-semibold rounded-full backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-colors"
              >
                Discover Oakridge
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-slate-100">
            <div className="text-center px-4">
              <div className="text-4xl md:text-5xl font-serif font-bold text-school-navy mb-2">1894</div>
              <div className="text-sm text-slate-500 uppercase tracking-wider font-semibold">Year Founded</div>
            </div>
            <div className="text-center px-4">
              <div className="text-4xl md:text-5xl font-serif font-bold text-school-navy mb-2">8:1</div>
              <div className="text-sm text-slate-500 uppercase tracking-wider font-semibold">Student-Teacher Ratio</div>
            </div>
            <div className="text-center px-4">
              <div className="text-4xl md:text-5xl font-serif font-bold text-school-navy mb-2">100%</div>
              <div className="text-sm text-slate-500 uppercase tracking-wider font-semibold">College Acceptance</div>
            </div>
            <div className="text-center px-4">
              <div className="text-4xl md:text-5xl font-serif font-bold text-school-navy mb-2">45+</div>
              <div className="text-sm text-slate-500 uppercase tracking-wider font-semibold">Clubs & Activities</div>
            </div>
          </div>
        </div>
      </section>

      {/* Pillars Section */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-school-navy mb-4">The Oakridge Experience</h2>
            <p className="text-slate-600 text-lg">Our holistic approach to education ensures every student develops intellectually, socially, and emotionally.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <BookOpen size={32} className="text-school-gold" />,
                title: "Academic Rigor",
                desc: "A challenging curriculum designed to foster critical thinking, creativity, and a lifelong love of learning."
              },
              {
                icon: <Users size={32} className="text-school-gold" />,
                title: "Vibrant Community",
                desc: "An inclusive environment where every student is known, valued, and encouraged to find their unique voice."
              },
              {
                icon: <Award size={32} className="text-school-gold" />,
                title: "Character Development",
                desc: "Instilling core values of integrity, empathy, and resilience to prepare students for meaningful lives."
              }
            ].map((pillar, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-6">
                  {pillar.icon}
                </div>
                <h3 className="text-xl font-serif font-bold text-school-navy mb-3">{pillar.title}</h3>
                <p className="text-slate-600 leading-relaxed">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* News & Events */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-school-navy mb-4">Campus Life</h2>
              <p className="text-slate-600 text-lg">Latest news and upcoming events from our community.</p>
            </div>
            <button className="text-school-navy font-semibold flex items-center gap-2 hover:text-school-gold transition-colors">
              View All <ArrowRight size={16} />
            </button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                img: "https://picsum.photos/seed/science/800/600",
                tag: "Academics",
                title: "Students Win State Science Olympiad",
                date: "October 15, 2026"
              },
              {
                img: "https://picsum.photos/seed/art/800/600",
                tag: "Arts",
                title: "Annual Fall Theater Production Announced",
                date: "October 12, 2026"
              },
              {
                img: "https://picsum.photos/seed/sports/800/600",
                tag: "Athletics",
                title: "Varsity Soccer Team Advances to Finals",
                date: "October 10, 2026"
              }
            ].map((item, idx) => (
              <div key={idx} className="group cursor-pointer">
                <div className="relative overflow-hidden rounded-2xl mb-4 aspect-[4/3]">
                  <img 
                    src={item.img} 
                    alt={item.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-school-navy">
                    {item.tag}
                  </div>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-500 mb-2">
                  <Calendar size={14} />
                  <span>{item.date}</span>
                </div>
                <h3 className="text-xl font-serif font-bold text-school-navy group-hover:text-school-gold transition-colors line-clamp-2">
                  {item.title}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-school-navy relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">Ready to Join Our Community?</h2>
          <p className="text-xl text-slate-300 mb-10 font-light">
            Take the first step towards an extraordinary education. Applications for the upcoming academic year are now open.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button 
              onClick={() => setPage('admissions')}
              className="px-8 py-4 bg-school-gold text-school-navy font-semibold rounded-full hover:bg-yellow-400 transition-colors"
            >
              Start Application
            </button>
            <button 
              onClick={() => setPage('contact')}
              className="px-8 py-4 bg-transparent text-white font-semibold rounded-full border border-white/30 hover:bg-white/10 transition-colors"
            >
              Schedule a Tour
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
