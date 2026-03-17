/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Star, ArrowRight, CheckCircle2, Quote, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "bg-brand-dark/90 backdrop-blur-md py-4 shadow-lg" : "bg-transparent py-6"}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-brand-orange rounded-full flex items-center justify-center">
            <div className="w-4 h-4 bg-white rounded-sm rotate-45" />
          </div>
          <span className="font-display text-2xl tracking-tighter uppercase">Vantage</span>
        </div>
        
        <div className="hidden md:flex items-center gap-10">
          {["Services", "Process", "Work", "Testimonials"].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="text-sm font-medium hover:text-brand-orange transition-colors uppercase tracking-widest">
              {item}
            </a>
          ))}
          <button className="bg-white text-brand-dark px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-brand-orange hover:text-white transition-all">
            Get Started
          </button>
        </div>

        <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 right-0 bg-brand-dark border-t border-white/10 p-6 flex flex-col gap-6 md:hidden"
        >
          {["Services", "Process", "Work", "Testimonials"].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="text-lg font-medium uppercase tracking-widest" onClick={() => setIsMenuOpen(false)}>
              {item}
            </a>
          ))}
          <button className="bg-brand-orange text-white px-6 py-4 rounded-xl text-sm font-bold uppercase tracking-widest">
            Get Your Free Audit
          </button>
        </motion.div>
      )}
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Cinematic Background */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2000" 
          alt="Modern Office" 
          className="w-full h-full object-cover scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/80 via-brand-dark/40 to-brand-dark" />
        <div className="absolute inset-0 bg-radial-gradient from-transparent to-brand-dark/60" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center gap-8"
        >
          {/* Badge */}
          <div className="flex items-center gap-3 bg-white/5 backdrop-blur-xl border border-white/10 px-4 py-2 rounded-full">
            <div className="flex -space-x-1">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} size={14} className="fill-brand-orange text-brand-orange" />
              ))}
            </div>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/80">
              Trusted by 500+ Luxury Brands
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-display text-6xl md:text-9xl leading-[0.85] tracking-tighter uppercase">
            We Build <br />
            <span className="text-brand-orange">Digital Empires</span>
          </h1>

          <p className="max-w-xl text-lg md:text-xl text-white/60 font-light leading-relaxed">
            Premium marketing for brands that refuse to be ordinary. We combine cinematic design with data-driven growth strategies.
          </p>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row items-center gap-4 mt-4">
            <button className="group relative bg-brand-orange text-white px-10 py-5 rounded-full text-sm font-bold uppercase tracking-[0.2em] overflow-hidden transition-all hover:scale-105 active:scale-95">
              <span className="relative z-10 flex items-center gap-2">
                Get Your Free Audit <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300 opacity-10" />
            </button>
            <span className="text-[10px] font-bold uppercase tracking-widest text-white/40">
              Limited spots available for Q2
            </span>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] font-bold">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-white to-transparent" />
      </motion.div>
    </section>
  );
};

const LogoBar = () => {
  const logos = [
    "LUMINA", "AETHER", "VELOCITY", "ORACLE", "ZENITH", "PRISM", "NOVA", "ECHO"
  ];

  return (
    <div className="py-20 bg-brand-dark border-y border-white/5 overflow-hidden">
      <div className="flex whitespace-nowrap animate-scroll">
        {[...logos, ...logos].map((logo, i) => (
          <div key={i} className="mx-16 flex items-center gap-3">
            <div className="w-2 h-2 bg-brand-orange rounded-full" />
            <span className="font-display text-4xl text-white/10 hover:text-white/40 transition-colors cursor-default tracking-widest">
              {logo}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

const Process = () => {
  const steps = [
    {
      number: "01",
      title: "Discovery",
      desc: "Deep dive into your brand DNA and market positioning."
    },
    {
      number: "02",
      title: "Strategy",
      desc: "Custom growth roadmap designed for high-end conversion."
    },
    {
      number: "03",
      title: "Execution",
      desc: "Cinematic content creation and precision ad placement."
    },
    {
      number: "04",
      title: "Optimization",
      desc: "Real-time scaling based on proprietary performance data."
    }
  ];

  return (
    <section id="process" className="py-32 px-6 bg-brand-dark">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-2xl">
            <span className="text-brand-orange font-bold uppercase tracking-[0.3em] text-xs mb-4 block">Our Methodology</span>
            <h2 className="font-display text-5xl md:text-7xl uppercase leading-none">
              The Proprietary <br /> <span className="text-outline">Growth Engine</span>
            </h2>
          </div>
          <p className="max-w-sm text-white/40 font-light leading-relaxed">
            We don't just run ads. We engineer digital experiences that command attention and drive prestige.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-px bg-white/10 border border-white/10">
          {steps.map((step, i) => (
            <div key={i} className="bg-brand-dark p-10 group hover:bg-brand-gray transition-colors">
              <span className="font-display text-6xl text-white/5 group-hover:text-brand-orange/20 transition-colors block mb-6">
                {step.number}
              </span>
              <h3 className="text-xl font-bold uppercase tracking-widest mb-4">{step.title}</h3>
              <p className="text-sm text-white/40 leading-relaxed font-light">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const reviews = [
    {
      name: "Julian Thorne",
      role: "CEO, Aether Watches",
      text: "Vantage transformed our digital presence from a standard shop to a luxury destination. Our ROAS increased by 400% in just three months.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200"
    },
    {
      name: "Elena Rossi",
      role: "Founder, Rossi Interiors",
      text: "The cinematic quality of their work is unmatched. They understood our brand aesthetic perfectly and delivered results beyond our expectations.",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200"
    },
    {
      name: "Marcus Chen",
      role: "Marketing Director, Lumina",
      text: "A true partner in growth. Their data-driven approach combined with world-class design is what sets them apart from every other agency.",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200"
    }
  ];

  return (
    <section id="testimonials" className="py-32 px-6 bg-brand-gray/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <span className="text-brand-orange font-bold uppercase tracking-[0.3em] text-xs mb-4 block">Social Proof</span>
          <h2 className="font-display text-5xl md:text-7xl uppercase">Client Success</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="bg-brand-dark/50 backdrop-blur-xl border border-white/5 p-10 rounded-3xl flex flex-col justify-between"
            >
              <div>
                <Quote className="text-brand-orange mb-6" size={32} />
                <p className="text-lg text-white/80 font-light leading-relaxed italic mb-8">
                  "{review.text}"
                </p>
              </div>
              <div className="flex items-center gap-4">
                <img 
                  src={review.image} 
                  alt={review.name} 
                  className="w-12 h-12 rounded-full object-cover grayscale hover:grayscale-0 transition-all"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-bold text-sm uppercase tracking-widest">{review.name}</h4>
                  <p className="text-[10px] text-white/40 uppercase tracking-widest">{review.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-20 px-6 border-t border-white/5 bg-brand-dark">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
        <div className="flex flex-col items-center md:items-start gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-brand-orange rounded-full flex items-center justify-center">
              <div className="w-3 h-3 bg-white rounded-sm rotate-45" />
            </div>
            <span className="font-display text-xl tracking-tighter uppercase">Vantage</span>
          </div>
          <p className="text-[10px] text-white/20 uppercase tracking-[0.2em]">
            © 2026 Vantage Creative. All Rights Reserved.
          </p>
        </div>

        <div className="flex gap-8">
          {["Instagram", "LinkedIn", "Twitter"].map((social) => (
            <a key={social} href="#" className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/40 hover:text-brand-orange transition-colors">
              {social}
            </a>
          ))}
        </div>

        <button className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.3em] text-white/60 group">
          Back to top <motion.div animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 2 }}><ArrowRight size={14} className="-rotate-90" /></motion.div>
        </button>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <LogoBar />
      <Process />
      <Testimonials />
      
      {/* Final CTA Section */}
      <section className="py-32 px-6 bg-brand-orange text-white text-center overflow-hidden relative">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full font-display text-[20vw] leading-none select-none -translate-x-1/4 translate-y-1/4 rotate-12">
            VANTAGE VANTAGE VANTAGE
          </div>
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto">
          <h2 className="font-display text-6xl md:text-8xl uppercase mb-8 leading-none">
            Ready to scale <br /> your empire?
          </h2>
          <p className="text-xl mb-12 font-light opacity-90 max-w-xl mx-auto">
            Stop settling for average. Let's build something that commands the market's attention.
          </p>
          <button className="bg-white text-brand-orange px-12 py-6 rounded-full text-sm font-bold uppercase tracking-[0.3em] hover:scale-105 transition-transform shadow-2xl">
            Claim Your Free Audit
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
