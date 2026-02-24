import React from 'react';
import { motion } from 'motion/react';

export default function About() {
  return (
    <div className="w-full bg-white">
      {/* Header */}
      <div className="bg-slate-50 py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-serif font-bold text-school-navy mb-6"
          >
            About Oakridge
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-slate-600 max-w-3xl mx-auto"
          >
            A legacy of excellence, a commitment to the future. Discover the values and history that make our academy unique.
          </motion.p>
        </div>
      </div>

      {/* Mission & Vision */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <img 
                src="https://picsum.photos/seed/library/800/1000" 
                alt="Students in library" 
                className="rounded-2xl shadow-xl w-full object-cover aspect-[4/5]"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="space-y-12">
              <div>
                <h2 className="text-3xl font-serif font-bold text-school-navy mb-4">Our Mission</h2>
                <p className="text-lg text-slate-600 leading-relaxed">
                  Oakridge Academy is dedicated to inspiring a passion for learning, fostering intellectual curiosity, and developing students of strong character who will lead and serve in a diverse and changing world.
                </p>
              </div>
              <div>
                <h2 className="text-3xl font-serif font-bold text-school-navy mb-4">Our Vision</h2>
                <p className="text-lg text-slate-600 leading-relaxed">
                  To be a premier educational institution recognized globally for academic excellence, innovative teaching, and the profound positive impact our graduates have on society.
                </p>
              </div>
              <div className="pl-6 border-l-4 border-school-gold">
                <p className="text-xl font-serif italic text-school-navy">
                  "Education is not the filling of a pail, but the lighting of a fire."
                </p>
                <p className="mt-2 text-sm font-bold text-slate-500 uppercase tracking-wider">— William Butler Yeats</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* History Timeline */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-school-navy mb-4">Our History</h2>
            <p className="text-lg text-slate-600">Over a century of educational excellence.</p>
          </div>

          <div className="max-w-4xl mx-auto relative">
            {/* Vertical Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-px bg-slate-200 hidden md:block"></div>

            <div className="space-y-12">
              {[
                { year: "1894", title: "Foundation", desc: "Oakridge Academy was founded by Dr. Eleanor Vance with an inaugural class of 24 students." },
                { year: "1928", title: "Campus Expansion", desc: "The historic Main Hall was constructed, establishing the architectural heart of our campus." },
                { year: "1965", title: "Co-education", desc: "Oakridge opened its doors to all students, embracing a fully co-educational model." },
                { year: "2005", title: "Innovation Center", desc: "Opening of the state-of-the-art Science and Technology Center to prepare students for the 21st century." },
                { year: "Present", title: "Global Reach", desc: "Today, Oakridge serves over 800 students from diverse backgrounds, continuing its legacy of excellence." }
              ].map((item, idx) => (
                <div key={idx} className={`flex flex-col md:flex-row items-center gap-8 ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                  <div className="flex-1 w-full md:w-auto text-center md:text-left">
                    <div className={`bg-white p-6 rounded-2xl shadow-sm border border-slate-100 ${idx % 2 === 0 ? 'md:text-left' : 'md:text-right'}`}>
                      <h3 className="text-xl font-bold text-school-navy mb-2">{item.title}</h3>
                      <p className="text-slate-600">{item.desc}</p>
                    </div>
                  </div>
                  <div className="w-16 h-16 bg-school-navy text-school-gold rounded-full flex items-center justify-center font-serif font-bold text-xl z-10 shrink-0 border-4 border-slate-50">
                    {item.year === "Present" ? "Now" : item.year}
                  </div>
                  <div className="flex-1 hidden md:block"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-school-navy mb-4">Leadership</h2>
            <p className="text-lg text-slate-600">Guided by experienced educators dedicated to student success.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Dr. Sarah Jenkins", role: "Head of School", img: "https://picsum.photos/seed/person1/400/400" },
              { name: "Michael Chang", role: "Principal, Upper School", img: "https://picsum.photos/seed/person2/400/400" },
              { name: "Elena Rodriguez", role: "Principal, Lower School", img: "https://picsum.photos/seed/person3/400/400" }
            ].map((person, idx) => (
              <div key={idx} className="text-center">
                <img 
                  src={person.img} 
                  alt={person.name} 
                  className="w-48 h-48 rounded-full mx-auto object-cover mb-6 shadow-md"
                  referrerPolicy="no-referrer"
                />
                <h3 className="text-xl font-serif font-bold text-school-navy">{person.name}</h3>
                <p className="text-school-gold font-medium mt-1">{person.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
