/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Dumbbell, 
  MapPin, 
  Phone, 
  Clock, 
  Star, 
  MessageSquare, 
  ArrowRight,
  CheckCircle2,
  Instagram,
  Facebook,
  Twitter,
  Menu,
  X
} from 'lucide-react';

// Types for Gym Data
interface GymData {
  name: string;
  address: string;
  rating: number;
  openingHours: string;
  summary: string;
}

export default function App() {
  const [gymData, setGymData] = useState<GymData | null>(null);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({ name: '', phone: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Mock data for initial render or fallback
  const fallbackData: GymData = {
    name: "ATHEN UNISEX GYM",
    address: "Near Meilmidalam Thirupu, Enayam, Parambu Vilai, Tamil Nadu 629157",
    rating: 5.0,
    openingHours: "Opens 5:00 AM Mon",
    summary: "Athen Gym is hands-down one of the best gyms in the area! Known for super supportive trainers who motivate you every time you train. The equipment is clean, modern, and always well-maintained, creating an energetic atmosphere for peak performance."
  };

  useEffect(() => {
    // Simulate fetching gym details
    setTimeout(() => {
      setGymData(fallbackData);
      setLoading(false);
    }, 1500);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await fetch('/api/enquire', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      
      const result = await response.json();
      if (result.success) {
        // Redirect to WhatsApp
        window.open(result.whatsappLink, '_blank');
        setFormData({ name: '', phone: '', message: '' });
      }
    } catch (error) {
      console.error("Error submitting enquiry:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Facilities', href: '#facilities' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Location', href: '#location' },
  ];

  return (
    <div className="min-h-screen bg-zinc-900 text-white font-sans selection:bg-yellow-400 selection:text-black">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-zinc-900/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-yellow-400 rounded-lg flex items-center justify-center">
                <Dumbbell className="text-black w-6 h-6" />
              </div>
              <span className="text-2xl font-bold tracking-tighter uppercase italic">ATHEN GYM</span>
            </div>
            
            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  className="text-sm font-medium text-zinc-400 hover:text-yellow-400 transition-colors uppercase tracking-widest"
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="#enquire"
                className="bg-yellow-400 text-black px-6 py-2.5 rounded-full text-sm font-bold hover:bg-yellow-300 transition-all transform hover:scale-105 active:scale-95 uppercase tracking-tighter"
              >
                Join Now
              </a>
            </div>

            {/* Mobile Menu Toggle */}
            <button 
              className="md:hidden p-2 text-zinc-400"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="md:hidden bg-zinc-900 border-b border-white/5 px-4 py-8 flex flex-col gap-6"
            >
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-lg font-medium text-zinc-300 hover:text-yellow-400"
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="#enquire"
                onClick={() => setIsMenuOpen(false)}
                className="bg-yellow-400 text-black px-6 py-4 rounded-xl text-center font-bold"
              >
                Join Now
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop" 
            alt="Dark Gym Background"
            className="w-full h-full object-cover opacity-50 grayscale brightness-[0.3] contrast-125"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-zinc-900/80" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <span className="inline-block px-4 py-1.5 bg-yellow-400/10 border border-yellow-400/20 rounded-full text-yellow-400 text-xs font-bold uppercase tracking-[0.2em] mb-6">
              Premium Fitness Center
            </span>
            <h1 className="text-6xl md:text-8xl font-black leading-[0.9] uppercase italic mb-8 tracking-tighter">
              Push Your <span className="text-yellow-400">Limits</span> <br />
              Find Your <span className="outline-text">Strength</span>
            </h1>
            <p className="text-zinc-400 text-lg md:text-xl max-w-xl mb-10 leading-relaxed">
              Experience the ultimate training environment with state-of-the-art equipment and expert guidance. Your journey to peak performance starts here.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="#enquire"
                className="bg-yellow-400 text-black px-10 py-5 rounded-full font-black text-lg flex items-center justify-center gap-2 hover:bg-yellow-300 transition-all group shadow-[0_0_25px_rgba(250,204,21,0.4)] hover:shadow-[0_0_35px_rgba(250,204,21,0.6)]"
              >
                Enquire Now <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a 
                href="#facilities"
                className="border border-white/40 bg-white/5 backdrop-blur-sm px-10 py-5 rounded-full font-bold text-lg flex items-center justify-center gap-2 hover:bg-white/10 transition-all"
              >
                View Facilities
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section (Dynamic Data) */}
      <section id="about" className="py-24 bg-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-black uppercase italic mb-8 tracking-tighter">
                Why Choose <span className="text-yellow-400">Athen Gym?</span>
              </h2>
              {loading ? (
                <div className="space-y-4 animate-pulse">
                  <div className="h-4 bg-zinc-800 rounded w-3/4"></div>
                  <div className="h-4 bg-zinc-800 rounded w-full"></div>
                  <div className="h-4 bg-zinc-800 rounded w-5/6"></div>
                </div>
              ) : (
                <div className="space-y-8">
                  <p className="text-zinc-400 text-lg leading-relaxed">
                    {gymData?.summary}
                  </p>
                  <div className="grid grid-cols-2 gap-6">
                    <div className="p-6 bg-zinc-900 rounded-2xl border border-white/10">
                      <div className="flex items-center gap-2 text-yellow-400 mb-2">
                        <Star className="w-5 h-5 fill-yellow-400" />
                        <span className="font-bold">{gymData?.rating} / 5.0</span>
                      </div>
                      <p className="text-xs text-zinc-500 uppercase font-bold tracking-widest">Google Rating</p>
                    </div>
                    <div className="p-6 bg-zinc-900 rounded-2xl border border-white/10">
                      <div className="flex items-center gap-2 text-yellow-400 mb-2">
                        <Clock className="w-5 h-5" />
                        <span className="font-bold">Open Daily</span>
                      </div>
                      <p className="text-xs text-zinc-500 uppercase font-bold tracking-widest">{gymData?.openingHours}</p>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-square rounded-3xl overflow-hidden border-8 border-zinc-900 relative group">
                {/* The main gym interior image */}
                <img 
                  src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop" 
                  alt="Athen Gym Interior"
                  className="w-full h-full object-cover grayscale brightness-50 contrast-125 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                
                {/* Visual overlay to mimic the exact "yellow stripes" from the provided photo */}
                <div className="absolute inset-0 pointer-events-none flex flex-col justify-center gap-8 px-4">
                  <div className="w-full h-4 bg-yellow-400/60 shadow-[0_0_20px_rgba(250,204,21,0.5)]" />
                  <div className="w-full h-4 bg-yellow-400/60 shadow-[0_0_20px_rgba(250,204,21,0.5)]" />
                  <div className="w-full h-4 bg-yellow-400/60 shadow-[0_0_20px_rgba(250,204,21,0.5)]" />
                </div>
                
                {/* Industrial vibe overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40" />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-yellow-400 p-8 rounded-3xl hidden lg:block shadow-[0_0_30px_rgba(250,204,21,0.3)]">
                <span className="text-4xl font-black text-black block">10+</span>
                <span className="text-black font-bold uppercase text-xs tracking-widest">Years Experience</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Facilities Section */}
      <section id="facilities" className="py-24 bg-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black uppercase italic mb-4 tracking-tighter">Our <span className="text-yellow-400">Facilities</span></h2>
            <p className="text-zinc-500 max-w-xl mx-auto">Everything you need to transform your body and mind under one roof.</p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Weight Training", desc: "Premium free weights and machines.", icon: <Dumbbell /> },
              { title: "Cardio Zone", desc: "Treadmills, cycles, and ellipticals.", icon: <ArrowRight /> },
              { title: "Personal Training", desc: "Expert coaches for your goals.", icon: <Star /> }
            ].map((item, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="p-8 bg-zinc-800 rounded-3xl border border-white/10 hover:border-yellow-400/30 transition-all"
              >
                <div className="w-12 h-12 bg-yellow-400/10 rounded-xl flex items-center justify-center text-yellow-400 mb-6">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-zinc-500 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section - Dark Vibe */}
      <section id="gallery" className="py-24 bg-zinc-800 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl font-black uppercase italic tracking-tighter">Our <span className="text-yellow-400">Gallery</span></h2>
              <p className="text-zinc-500 mt-2 uppercase text-xs font-bold tracking-widest">Visual Tour</p>
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[
              "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?q=80&w=2069&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?q=80&w=1974&auto=format&fit=crop"
            ].map((url, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="aspect-[3/4] rounded-2xl overflow-hidden group relative border border-white/5"
              >
                <img 
                  src={url} 
                  alt={`Gym Gallery ${i}`}
                  className="w-full h-full object-cover grayscale brightness-50 contrast-125 group-hover:grayscale-0 group-hover:brightness-100 group-hover:scale-110 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-yellow-400/20 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                
                {/* Signature yellow stripes for gallery items */}
                <div className="absolute inset-0 pointer-events-none flex flex-col justify-center gap-4 px-2 opacity-30 group-hover:opacity-60 transition-opacity">
                  <div className="w-full h-1 bg-yellow-400" />
                  <div className="w-full h-1 bg-yellow-400" />
                  <div className="w-full h-1 bg-yellow-400" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section id="location" className="py-24 bg-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-4xl font-black uppercase italic mb-8 tracking-tighter">Find <span className="text-yellow-400">Us</span></h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-zinc-900 rounded-xl flex items-center justify-center text-yellow-400 shrink-0">
                    <MapPin />
                  </div>
                  <div>
                    <p className="font-bold text-lg mb-1">Address</p>
                    <p className="text-zinc-400">{gymData?.address || fallbackData.address}</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-zinc-900 rounded-xl flex items-center justify-center text-yellow-400 shrink-0">
                    <Phone />
                  </div>
                  <div>
                    <p className="font-bold text-lg mb-1">Contact</p>
                    <p className="text-zinc-400">+91 63846 68545</p>
                  </div>
                </div>
                <div className="pt-8">
                  <a 
                    href="https://maps.app.goo.gl/6uaq1vDo7SSRypn48" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-yellow-400 font-bold hover:underline"
                  >
                    Open in Google Maps <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
            <div className="h-[400px] rounded-3xl overflow-hidden border border-white/5 grayscale hover:grayscale-0 transition-all duration-700">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3949.4444444444!2d77.19!3d8.24!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b04555555555555%3A0x5555555555555555!2sEnayam%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1711000000000!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Enquiry Form Section */}
      <section id="enquire" className="py-24 relative overflow-hidden bg-zinc-900">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[1000px] bg-yellow-400/5 rounded-full blur-[120px] -z-10" />
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-zinc-800/50 backdrop-blur-xl p-8 md:p-12 rounded-[40px] border border-white/10 shadow-2xl">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-black uppercase italic mb-4 tracking-tighter">Start Your <span className="text-yellow-400">Transformation</span></h2>
              <p className="text-zinc-400">Fill in the details below and we'll get back to you on WhatsApp.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-zinc-500 ml-1">Full Name</label>
                  <input 
                    type="text" 
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    placeholder="John Doe"
                    className="w-full bg-black/50 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-yellow-400 transition-all placeholder:text-zinc-700"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-zinc-500 ml-1">Phone Number</label>
                  <input 
                    type="tel" 
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    placeholder="+91 00000 00000"
                    className="w-full bg-black/50 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-yellow-400 transition-all placeholder:text-zinc-700"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-zinc-500 ml-1">Message (Optional)</label>
                <textarea 
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  placeholder="Tell us about your fitness goals..."
                  className="w-full bg-black/50 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-yellow-400 transition-all placeholder:text-zinc-700 resize-none"
                />
              </div>
              <button 
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-yellow-400 text-black py-5 rounded-2xl font-black text-xl uppercase tracking-tighter hover:bg-yellow-300 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
              >
                {isSubmitting ? (
                  <div className="w-6 h-6 border-4 border-black/20 border-t-black rounded-full animate-spin" />
                ) : (
                  <>
                    Enquire Now <MessageSquare className="w-6 h-6" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/10 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-yellow-400 rounded flex items-center justify-center">
                <Dumbbell className="text-black w-5 h-5" />
              </div>
              <span className="text-xl font-bold tracking-tighter uppercase italic">ATHEN GYM</span>
            </div>
            
            <div className="flex gap-6">
              <a href="#" className="text-zinc-500 hover:text-yellow-400 transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="text-zinc-500 hover:text-yellow-400 transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="text-zinc-500 hover:text-yellow-400 transition-colors"><Twitter className="w-5 h-5" /></a>
            </div>

            <p className="text-zinc-600 text-sm">© 2026 The Gym. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
