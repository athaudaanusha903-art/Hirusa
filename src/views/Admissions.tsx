import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Calendar, FileText, Users } from 'lucide-react';

export default function Admissions() {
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
            Admissions
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-slate-600 max-w-3xl mx-auto"
          >
            Join a community of learners, leaders, and innovators. We look forward to getting to know your family.
          </motion.p>
        </div>
      </div>

      {/* Process Steps */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-school-navy mb-4">How to Apply</h2>
            <p className="text-lg text-slate-600">Our straightforward admissions process for the upcoming academic year.</p>
          </div>

          <div className="grid md:grid-cols-4 gap-8 relative">
            {/* Connecting line for desktop */}
            <div className="hidden md:block absolute top-12 left-[10%] right-[10%] h-0.5 bg-slate-200 z-0"></div>

            {[
              { icon: <Users size={24} />, title: "1. Inquire & Visit", desc: "Fill out an inquiry form and schedule a campus tour or attend an open house." },
              { icon: <FileText size={24} />, title: "2. Submit Application", desc: "Complete the online application form and pay the application fee." },
              { icon: <CheckCircle2 size={24} />, title: "3. Provide Documents", desc: "Submit transcripts, teacher recommendations, and standardized test scores." },
              { icon: <Calendar size={24} />, title: "4. Interview", desc: "Student and parent interviews with our admissions team." }
            ].map((step, idx) => (
              <div key={idx} className="relative z-10 flex flex-col items-center text-center">
                <div className="w-24 h-24 bg-white rounded-full border-4 border-slate-50 shadow-sm flex items-center justify-center text-school-navy mb-6">
                  {step.icon}
                </div>
                <h3 className="text-xl font-bold text-school-navy mb-3">{step.title}</h3>
                <p className="text-slate-600 text-sm">{step.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <button className="px-8 py-4 bg-school-navy text-white font-semibold rounded-full hover:bg-slate-800 transition-colors shadow-lg">
              Start Online Application
            </button>
          </div>
        </div>
      </section>

      {/* Key Dates & Tuition */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16">
            
            {/* Key Dates */}
            <div>
              <h2 className="text-3xl font-serif font-bold text-school-navy mb-8">Key Dates</h2>
              <div className="space-y-6">
                {[
                  { date: "September 1", event: "Applications Open" },
                  { date: "November 15", event: "Fall Open House" },
                  { date: "January 15", event: "Application Deadline" },
                  { date: "February 1", event: "Financial Aid Deadline" },
                  { date: "March 10", event: "Admissions Decisions Released" },
                  { date: "April 10", event: "Enrollment Contracts Due" }
                ].map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center border-b border-slate-200 pb-4">
                    <span className="font-semibold text-school-navy">{item.event}</span>
                    <span className="text-school-gold font-medium">{item.date}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tuition & Aid */}
            <div>
              <h2 className="text-3xl font-serif font-bold text-school-navy mb-8">Tuition & Financial Aid</h2>
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 mb-8">
                <h3 className="text-xl font-bold text-school-navy mb-6">2026-2027 Tuition</h3>
                <div className="space-y-4 mb-8">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600">Lower School (Pre-K - 5)</span>
                    <span className="font-semibold text-school-navy">$24,500</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600">Middle School (6 - 8)</span>
                    <span className="font-semibold text-school-navy">$28,000</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600">Upper School (9 - 12)</span>
                    <span className="font-semibold text-school-navy">$32,500</span>
                  </div>
                </div>
                <div className="pt-6 border-t border-slate-100">
                  <h4 className="font-bold text-school-navy mb-2">Financial Assistance</h4>
                  <p className="text-sm text-slate-600 mb-4">
                    Oakridge Academy is committed to making our education accessible to qualified students regardless of their family's financial circumstances. Over 30% of our students receive need-based financial aid.
                  </p>
                  <button className="text-school-gold font-semibold hover:underline">
                    Learn about Financial Aid &rarr;
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-serif font-bold text-school-navy mb-4">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-6">
            {[
              { q: "Do you offer transportation?", a: "Yes, we offer bus routes covering most major neighborhoods within a 15-mile radius of the campus." },
              { q: "What is the average class size?", a: "Our average class size is 14 students, allowing for personalized attention and meaningful participation." },
              { q: "Is there an after-school program?", a: "Yes, we offer an extended day program until 6:00 PM for Lower and Middle School students, featuring various enrichment activities." }
            ].map((faq, idx) => (
              <div key={idx} className="bg-slate-50 p-6 rounded-xl">
                <h3 className="font-bold text-school-navy mb-2">{faq.q}</h3>
                <p className="text-slate-600">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
