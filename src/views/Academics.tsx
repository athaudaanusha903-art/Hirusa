import React from 'react';
import { motion } from 'motion/react';
import { BookOpen, Microscope, Palette, Globe, Calculator, Laptop } from 'lucide-react';

export default function Academics() {
  return (
    <div className="w-full bg-white">
      {/* Header */}
      <div className="bg-school-navy py-20 border-b border-slate-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-serif font-bold mb-6"
          >
            Academic Excellence
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-slate-300 max-w-3xl mx-auto font-light"
          >
            A rigorous, comprehensive curriculum designed to challenge students and foster a lifelong love of learning.
          </motion.p>
        </div>
      </div>

      {/* Divisions */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {[
              {
                title: "Lower School",
                grades: "Pre-K to Grade 5",
                desc: "Building a strong foundation in literacy, numeracy, and social skills through inquiry-based learning and play.",
                img: "https://picsum.photos/seed/kids/600/400"
              },
              {
                title: "Middle School",
                grades: "Grades 6 to 8",
                desc: "Fostering independence and critical thinking during crucial transitional years with a broad, exploratory curriculum.",
                img: "https://picsum.photos/seed/middle/600/400"
              },
              {
                title: "Upper School",
                grades: "Grades 9 to 12",
                desc: "Preparing students for college and beyond with advanced coursework, independent research, and leadership opportunities.",
                img: "https://picsum.photos/seed/high/600/400"
              }
            ].map((div, idx) => (
              <div key={idx} className="bg-slate-50 rounded-2xl overflow-hidden border border-slate-100 group">
                <div className="h-48 overflow-hidden">
                  <img 
                    src={div.img} 
                    alt={div.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-8">
                  <div className="text-sm font-bold text-school-gold uppercase tracking-wider mb-2">{div.grades}</div>
                  <h3 className="text-2xl font-serif font-bold text-school-navy mb-4">{div.title}</h3>
                  <p className="text-slate-600 mb-6">{div.desc}</p>
                  <button className="text-school-navy font-semibold hover:text-school-gold transition-colors">
                    Learn more &rarr;
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Departments */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-school-navy mb-4">Academic Departments</h2>
            <p className="text-lg text-slate-600">Explore our diverse range of subjects and disciplines.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: <BookOpen />, name: "English & Literature", desc: "Developing strong communicators and critical readers." },
              { icon: <Calculator />, name: "Mathematics", desc: "From foundational arithmetic to advanced calculus." },
              { icon: <Microscope />, name: "Sciences", desc: "Biology, Chemistry, Physics, and Environmental Science." },
              { icon: <Globe />, name: "Humanities", desc: "History, Geography, and Social Sciences." },
              { icon: <Palette />, name: "Fine Arts", desc: "Visual arts, theater, and music programs." },
              { icon: <Laptop />, name: "Technology", desc: "Computer science, robotics, and digital media." }
            ].map((dept, idx) => (
              <div key={idx} className="bg-white p-6 rounded-xl border border-slate-200 hover:border-school-gold transition-colors flex items-start gap-4">
                <div className="p-3 bg-slate-50 rounded-lg text-school-navy">
                  {dept.icon}
                </div>
                <div>
                  <h3 className="font-bold text-school-navy mb-1">{dept.name}</h3>
                  <p className="text-sm text-slate-600">{dept.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* College Counseling */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-school-navy rounded-3xl overflow-hidden flex flex-col md:flex-row">
            <div className="md:w-1/2 p-12 lg:p-16 flex flex-col justify-center">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-6">College Counseling</h2>
              <p className="text-slate-300 text-lg mb-8 leading-relaxed">
                Our dedicated college counseling team works individually with students starting in 9th grade to help them identify, apply to, and gain acceptance at colleges and universities that best fit their academic and personal goals.
              </p>
              <ul className="space-y-4 text-slate-300 mb-8">
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-school-gold rounded-full"></div>
                  Personalized application strategy
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-school-gold rounded-full"></div>
                  Essay writing workshops
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-school-gold rounded-full"></div>
                  Standardized test preparation
                </li>
              </ul>
              <div>
                <button className="px-6 py-3 bg-school-gold text-school-navy font-semibold rounded-full hover:bg-yellow-400 transition-colors">
                  View Matriculation List
                </button>
              </div>
            </div>
            <div className="md:w-1/2">
              <img 
                src="https://picsum.photos/seed/grad/800/800" 
                alt="Graduation" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
