import React from 'react';
import { Phone, Mail, MapPin, Clock, ShieldCheck, Headphones } from 'lucide-react';
import FadeIn from '../components/FadeIn';

const Contact = () => {
  return (
    <div className="bg-white">
      {/* 1. HERO / HEADER SECTION */}
      <section className="bg-slate-900 py-20 px-8 text-center text-white">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-black mb-6">
            Start Your <span className="text-[#14b8a6]">Professional</span> Audit
          </h1>
          <p className="text-xl text-slate-400 leading-relaxed">
            Ready to modernize your practice? Our experts are here to help you optimize 
            your revenue and secure your IT infrastructure.
          </p>
        </div>
      </section>

      {/* 2. MAIN CONTACT SECTION */}
      <section className="py-24 px-8 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16">
          
          {/* LEFT COLUMN: CONTACT FORM */}
          <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-2xl border border-slate-100">
            <h2 className="text-3xl font-bold text-[#1e3a8a] mb-2">Request a Consultation</h2>
            <p className="text-slate-500 mb-10">We typically respond within 24 hours.</p>
            
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-[#1e3a8a] mb-2">Full Name</label>
                  <input type="text" placeholder="John Doe" className="w-full p-4 bg-slate-50 border rounded-xl outline-none focus:ring-2 focus:ring-[#14b8a6] transition" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-[#1e3a8a] mb-2">Practice Name</label>
                  <input type="text" placeholder="City Medical Center" className="w-full p-4 bg-slate-50 border rounded-xl outline-none focus:ring-2 focus:ring-[#14b8a6] transition" />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-[#1e3a8a] mb-2">Email Address</label>
                  <input type="email" placeholder="john@practice.com" className="w-full p-4 bg-slate-50 border rounded-xl outline-none focus:ring-2 focus:ring-[#14b8a6] transition" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-[#1e3a8a] mb-2">Phone Number</label>
                  <input type="tel" placeholder="+92 XXX XXXXXXX" className="w-full p-4 bg-slate-50 border rounded-xl outline-none focus:ring-2 focus:ring-[#14b8a6] transition" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-[#1e3a8a] mb-2">Service Interest</label>
                <select className="w-full p-4 bg-slate-50 border rounded-xl outline-none focus:ring-2 focus:ring-[#14b8a6] transition appearance-none">
                  <option>Select a Service</option>
                  <option>Medical Billing & RCM</option>
                  <option>Healthcare IT Solutions</option>
                  <option>Integrated (Both)</option>
                  <option>Provider Credentialing</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-[#1e3a8a] mb-2">How can we help you?</label>
                <textarea rows="4" placeholder="Tell us about your practice needs..." className="w-full p-4 bg-slate-50 border rounded-xl outline-none focus:ring-2 focus:ring-[#14b8a6] transition"></textarea>
              </div>

              <button className="w-full bg-[#14b8a6] text-white py-5 rounded-xl font-bold text-lg hover:bg-[#0d9488] transition-all shadow-lg active:scale-[0.98]">
                Schedule Free Assessment
              </button>

              <div className="flex items-center justify-center gap-2 text-slate-400 text-xs mt-4">
                <ShieldCheck size={14} /> 
                <span>Your information is handled following HIPAA privacy standards.</span>
              </div>
            </form>
          </div>

          {/* RIGHT COLUMN: CONTACT INFO & TRUST */}
          <div className="flex flex-col justify-center">
            <div className="space-y-12">
              <div className="flex gap-6 group">
                <div className="w-16 h-16 bg-[#f0fdfa] rounded-2xl flex items-center justify-center text-[#14b8a6] group-hover:bg-[#14b8a6] group-hover:text-white transition-all duration-300">
                  <Phone size={28} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-[#1e3a8a]">Call Directly</h4>
                  <p className="text-slate-500">For urgent RCM or IT support inquiries.</p>
                  <p className="text-lg font-bold text-[#14b8a6] mt-1">+92 XXX XXXXXXX</p>
                </div>
              </div>

              <div className="flex gap-6 group">
                <div className="w-16 h-16 bg-[#eff6ff] rounded-2xl flex items-center justify-center text-[#1e3a8a] group-hover:bg-[#1e3a8a] group-hover:text-white transition-all duration-300">
                  <Mail size={28} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-[#1e3a8a]">Email Inquiries</h4>
                  <p className="text-slate-500 font-semibold">info@optirevhealthcare.com</p>
                  <p className="text-sm text-slate-400">Response time: &lt; 24 Hours</p>
                </div>
              </div>

              <div className="flex gap-6 group">
                <div className="w-16 h-16 bg-[#f8fafc] rounded-2xl flex items-center justify-center text-slate-400 group-hover:bg-slate-900 group-hover:text-white transition-all duration-300">
                  <Clock size={28} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-[#1e3a8a]">Working Hours</h4>
                  <p className="text-slate-500">Monday - Friday: 9:00 AM - 6:00 PM</p>
                  <p className="text-slate-500">24/7 IT Emergency Support available.</p>
                </div>
              </div>
            </div>

            {/* SECURITY BOX */}
            <div className="mt-16 p-10 bg-[#1e3a8a] rounded-[2.5rem] text-white shadow-2xl relative overflow-hidden">
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-[#14b8a6] rounded-lg"><Headphones size={24} /></div>
                  <h3 className="text-2xl font-bold">Proactive Support</h3>
                </div>
                <p className="text-slate-300 leading-relaxed mb-6">
                  Our dedicated account managers and IT team work as an extension of your practice, 
                  ensuring your data is secure and your revenue is growing.
                </p>
                <div className="flex gap-4 opacity-50 text-xs font-bold tracking-widest uppercase">
                  <span>HIPAA</span>
                  <span>|</span>
                  <span>HITECH</span>
                  <span>|</span>
                  <span>SOC2</span>
                </div>
              </div>
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-[#14b8a6]/10 rounded-full blur-3xl"></div>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
};

export default Contact;