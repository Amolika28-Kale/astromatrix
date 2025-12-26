import React from 'react';
import { MessageCircle, Phone, ShieldCheck, Clock, Star, CreditCard, ChevronRight, UserCheck, Globe, Award, Sparkles, BookOpen, Heart, Briefcase, Moon } from 'lucide-react';

export default function Astromatrics() {
  return (
    <div className="min-h-screen bg-[#FCF9F1] text-slate-900 font-sans scroll-smooth">
      
      {/* HEADER */}
      <header className="flex justify-between items-center px-6 md:px-12 py-5 bg-[#1A1A2E] text-white shadow-lg sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(250,204,21,0.5)]">
            <span className="text-indigo-900 font-bold">A</span>
          </div>
          <a href='#'>
          <h1 className="text-2xl font-bold tracking-tight">Astromatrics</h1>
          </a>
        </div>
        
        <nav className="hidden md:flex gap-8 text-sm font-medium text-slate-300">
          <a href="#" className="hover:text-yellow-400 transition-colors">Home</a>
          <a href="#about" className="hover:text-yellow-400 transition-colors">About</a>
          <a href="#services" className="hover:text-yellow-400 transition-colors">Services</a>
          <a href="#horoscope" className="hover:text-yellow-400 transition-colors">Horoscope</a>
          <a href="#astrologers" className="hover:text-yellow-400 transition-colors">Astrologers</a>
        </nav>
        
        <button className="bg-yellow-400 text-indigo-950 px-6 py-2.5 rounded-full font-bold text-sm hover:bg-yellow-300 transition-all shadow-md active:scale-95">
          Consult Now
        </button>
      </header>

      {/* HERO SECTION */}
      <section id="home" className="relative overflow-hidden bg-[#1A1A2E] text-white pt-20 pb-32 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="z-10 text-center md:text-left">
            <div className="flex items-center gap-2 justify-center md:justify-start mb-4">
              <span className="inline-block px-4 py-1 rounded-full bg-indigo-500/20 text-yellow-400 text-xs font-bold uppercase tracking-widest border border-yellow-400/30">
                ✨ India's Most Trusted Astrology Platform
              </span>
            </div>
            <h2 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6">
              Navigate Your <span className="text-yellow-400 italic font-serif">Destiny</span> with Precision
            </h2>
            <p className="text-slate-300 text-lg mb-8 max-w-lg mx-auto md:mx-0 leading-relaxed">
              Unlock the secrets of the cosmos. Our world-class Vedic experts provide clarity on your most pressing questions regarding love, career, and wealth through personalized birth chart analysis.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <button className="flex items-center justify-center gap-2 bg-yellow-400 text-indigo-950 px-8 py-4 rounded-xl font-bold text-lg hover:bg-yellow-300 transition-all shadow-[0_10px_20px_rgba(250,204,21,0.3)] active:scale-95">
                <MessageCircle size={22} /> Chat with Astrologer
              </button>
              <button className="flex items-center justify-center gap-2 bg-transparent border-2 border-slate-500 text-white px-8 py-4 rounded-xl font-bold text-lg hover:border-yellow-400 hover:text-yellow-400 transition-all">
                <Phone size={22} /> Call Astrologer
              </button>
            </div>
            <p className="mt-6 text-sm text-slate-400">First Consultation at just <span className="text-yellow-400 font-bold">₹1</span></p>
          </div>
          
          <div className="relative flex justify-center">
            <div className="absolute inset-0 bg-indigo-500 rounded-full blur-[120px] opacity-30 animate-pulse"></div>
            <img 
src='https://media.istockphoto.com/id/1800733079/photo/zodiac-spiral-and-signs-of-the-zodiac-in-space.webp?a=1&b=1&s=612x612&w=0&k=20&c=Md7S9gc9ms1qWCbrAPiSWsXga91TW-y3gpVK2Eblsp4='       
       alt="Cosmic Galaxy" 
              className="relative rounded-3xl shadow-2xl border-4 border-indigo-900/50 w-full max-w-lg transform hover:scale-105 transition-transform duration-700"
            />
          </div>

          <div className="hidden md:flex gap-6 text-xs text-slate-300 mt-2">
  <span className="flex items-center gap-1"><ShieldCheck size={14}/> 100% Secure</span>
  <span className="flex items-center gap-1"><UserCheck size={14}/> Verified Experts</span>
  <span className="flex items-center gap-1"><Clock size={14}/> 24/7 Available</span>
</div>
<div className="mt-10 grid grid-cols-3 gap-6 text-center max-w-md mx-auto md:mx-0">
  <div>
    <h4 className="text-2xl font-bold text-yellow-400">5M+</h4>
    <p className="text-xs text-slate-400">Happy Users</p>
  </div>
  <div>
    <h4 className="text-2xl font-bold text-yellow-400">500+</h4>
    <p className="text-xs text-slate-400">Expert Astrologers</p>
  </div>
  <div>
    <h4 className="text-2xl font-bold text-yellow-400">4.9★</h4>
    <p className="text-xs text-slate-400">User Rating</p>
  </div>
</div>

        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="py-24 px-6 md:px-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="relative">
               <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#FCF9F1] p-6 rounded-2xl border border-slate-100 shadow-sm hover:bg-indigo-50 transition-colors">
                  <Globe className="text-indigo-600 mb-4" size={32} />
                  <h5 className="font-bold text-xl mb-2">Vedic Tradition</h5>
                  <p className="text-sm text-slate-500">Ancient 5,000-year-old wisdom applied to 21st-century problems.</p>
                </div>
                <div className="bg-[#1A1A2E] p-6 rounded-2xl text-white mt-8 shadow-xl">
                  <Award className="text-yellow-400 mb-4" size={32} />
                  <h5 className="font-bold text-xl mb-2">ISO Certified</h5>
                  <p className="text-sm text-slate-300">The first astrology platform to maintain strict quality standards.</p>
                </div>
                <div className="bg-yellow-400 p-6 rounded-2xl shadow-lg">
                  <UserCheck className="text-indigo-900 mb-4" size={32} />
                  <h5 className="font-bold text-xl mb-2">Top 1% Experts</h5>
                  <p className="text-sm text-indigo-900/70">Only 1 out of 100 astrologers pass our rigorous testing.</p>
                </div>
                <div className="bg-[#FCF9F1] p-6 rounded-2xl border border-slate-100 shadow-sm mt-8">
                  <ShieldCheck className="text-indigo-600 mb-4" size={32} />
                  <h5 className="font-bold text-xl mb-2">Total Anonymity</h5>
                  <p className="text-sm text-slate-500">Your birth details and identity are never shared with third parties.</p>
                </div>
                
              </div>
            </div>
            
            <div>
              <h3 className="text-4xl font-extrabold text-indigo-950 mb-6 leading-tight">
                Authentic Astrology for the <span className="text-indigo-600 underline decoration-yellow-400 decoration-4">Modern World</span>
              </h3>
              <p className="text-slate-600 text-lg mb-6 leading-relaxed">
                At Astromatrics, we believe your birth chart (Kundli) is a roadmap of your soul's journey. Our mission is to provide you with the compass to navigate that map.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex gap-4">
                  <div className="bg-indigo-100 p-1 h-fit rounded-full text-indigo-600"><Sparkles size={16}/></div>
                  <p className="text-slate-600 text-sm">Real-time planetary transit alerts tailored to your sun sign.</p>
                </div>
                <div className="flex gap-4">
                  <div className="bg-indigo-100 p-1 h-fit rounded-full text-indigo-600"><Sparkles size={16}/></div>
                  <p className="text-slate-600 text-sm">Matchmaking algorithms based on Ashtakoota and Guna Milan.</p>
                </div>
                <div className="flex gap-4">
                  <div className="bg-indigo-100 p-1 h-fit rounded-full text-indigo-600"><Sparkles size={16}/></div>
                  <p className="text-slate-600 text-sm">Personalized gemstone recommendations to balance your Doshas.</p>
                </div>
              </div>
              <button className="bg-indigo-600 text-white px-8 py-3 rounded-full font-bold hover:bg-indigo-700 transition-all shadow-md">
                Discover Our Story
              </button>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-6 mt-10">
  <div className="bg-indigo-50 p-6 rounded-xl">
    <h5 className="font-bold text-indigo-900 mb-2">Ethical Guidance</h5>
    <p className="text-sm text-slate-600">
      No fear-based predictions. Only practical, positive and solution-oriented advice.
    </p>
  </div>
  <div className="bg-indigo-50 p-6 rounded-xl">
    <h5 className="font-bold text-indigo-900 mb-2">Personalized Readings</h5>
    <p className="text-sm text-slate-600">
      Every consultation is customized using your birth date, time and place.
    </p>
  </div>
</div>

        </div>
      </section>

      {/* HOROSCOPE QUICK VIEW */}
      <section id="horoscope" className="py-20 bg-[#1A1A2E] text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h3 className="text-3xl font-bold mb-4">Daily Horoscope</h3>
            <p className="text-indigo-300 italic">Check what the stars have in store for you today</p>
          </div>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
            {['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'].map((sign) => (
              <div key={sign} className="group cursor-pointer">
                <div className="bg-white/5 border border-white/10 p-6 rounded-2xl text-center group-hover:bg-yellow-400 group-hover:text-indigo-950 transition-all duration-300">
                  <Moon className="mx-auto mb-2 opacity-50 group-hover:opacity-100" size={24} />
                  <p className="text-xs font-bold uppercase tracking-widest">{sign}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="text-center mt-12">
  <p className="text-indigo-300 mb-4">
    Want detailed predictions based on your Kundli?
  </p>
  <button className="bg-yellow-400 text-indigo-950 px-8 py-3 rounded-full font-bold hover:bg-yellow-300 transition">
    Get Full Horoscope Report
  </button>
</div>

      </section>

      {/* SERVICES - EXPANDED */}
      <section id="services" className="py-24 px-6 md:px-12 bg-[#FCF9F1]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold text-indigo-950 mb-4">Comprehensive Consultations</h3>
            <p className="text-slate-500 max-w-2xl mx-auto leading-relaxed">
              Whether you are facing a crossroads in your career or seeking soulmate clarity, our experts use multi-dimensional techniques to provide answers.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-slate-100 hover:shadow-2xl transition-all">
              <div className="w-14 h-14 bg-pink-100 text-pink-600 rounded-2xl flex items-center justify-center mb-6"><Heart size={28}/></div>
              <h4 className="text-2xl font-bold text-indigo-950 mb-4">Love & Relationship</h4>
              <p className="text-slate-500 mb-6 leading-relaxed">Understand your synastry with a partner. We analyze Venus and Mars positions to predict compatibility, marriage timelines, and emotional healing.</p>
              <ul className="text-sm text-slate-600 space-y-2 font-medium">
                <li className="flex items-center gap-2">• Relationship Compatibility</li>
                <li className="flex items-center gap-2">• Delay in Marriage</li>
                <li className="flex items-center gap-2">• Healing After Breakup</li>
              </ul>
            </div>

            <div className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-slate-100 hover:shadow-2xl transition-all">
              <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-6"><Briefcase size={28}/></div>
              <h4 className="text-2xl font-bold text-indigo-950 mb-4">Career & Wealth</h4>
              <p className="text-slate-500 mb-6 leading-relaxed">Analyze the 10th house of your chart to find your true calling. Our experts guide you on job changes, business success, and financial stability.</p>
              <ul className="text-sm text-slate-600 space-y-2 font-medium">
                <li className="flex items-center gap-2">• Business Growth Strategy</li>
                <li className="flex items-center gap-2">• Government Job Prospects</li>
                <li className="flex items-center gap-2">• Financial Windfalls</li>
              </ul>
            </div>

            <div className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-slate-100 hover:shadow-2xl transition-all">
              <div className="w-14 h-14 bg-purple-100 text-purple-600 rounded-2xl flex items-center justify-center mb-6"><BookOpen size={28}/></div>
              <h4 className="text-2xl font-bold text-indigo-950 mb-4">Spiritual Healing</h4>
              <p className="text-slate-500 mb-6 leading-relaxed">Identify karmic blockages through your past-life chart (D9/D60). We offer practical remedies including Mantra chanting and Yantra suggestions.</p>
              <ul className="text-sm text-slate-600 space-y-2 font-medium">
                <li className="flex items-center gap-2">• Sade Sati Remedies</li>
                <li className="flex items-center gap-2">• Pitra Dosha Solutions</li>
                <li className="flex items-center gap-2">• Meditation Guidance</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-20 bg-indigo-950 text-white rounded-3xl p-10 text-center">
  <h4 className="text-2xl font-bold mb-4">
    Not sure which service you need?
  </h4>
  <p className="text-indigo-300 mb-6">
    Talk to our senior astrologers and get guided to the right solution.
  </p>
  <button className="bg-yellow-400 text-indigo-950 px-8 py-3 rounded-full font-bold">
    Free Guidance Call
  </button>
</div>

      </section>

      {/* ASTROLOGERS SECTION */}
      <section id="astrologers" className="py-20 bg-indigo-950 text-white px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h3 className="text-3xl font-bold mb-2">Verified Experts</h3>
              <p className="text-indigo-300 italic">Available now for a private consultation</p>
            </div>
            <button className="text-yellow-400 font-bold flex items-center gap-1 hover:underline">
              Browse 500+ Experts <ChevronRight size={18} />
            </button>
          </div>
<p className="text-sm text-indigo-300 mb-6">
  Filter astrologers by language, expertise, experience & budget
</p>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Astro Priyanshi", exp: "12 yrs", cat: "Vedic, Tarot, Face Reading", rate: "₹25/min", lang: "Hindi, English" },
              { name: "Acharya Rajesh", exp: "18 yrs", cat: "KP, Vastu, Palmistry", rate: "₹40/min", lang: "Hindi, Sanskrit" },
              { name: "Pandit Mukesh", exp: "25 yrs", cat: "Nadi, Vedic, Numerology", rate: "₹60/min", lang: "Hindi, Gujarati" }
            ].map((astro, i) => (
              <div key={i} className="bg-white/10 backdrop-blur-md rounded-3xl p-6 border border-white/10 hover:border-yellow-400/50 transition-all group">
                <div className="flex gap-4 mb-6">
                  <div className="relative">
                    <img src={`https://i.pravatar.cc/150?u=${astro.name}`} className="w-24 h-24 rounded-2xl object-cover border-2 border-yellow-400 grayscale group-hover:grayscale-0 transition-all" alt={astro.name} />
                    <div className="absolute -bottom-2 -right-2 bg-green-500 w-5 h-5 rounded-full border-4 border-[#1A1A2E] animate-pulse"></div>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-bold">{astro.name}</h4>
                    <p className="text-indigo-300 text-sm font-medium">{astro.cat}</p>
                    <div className="flex justify-between items-center mt-2">
                      <p className="text-xs text-slate-400">Exp: {astro.exp}</p>
                      <span className="text-yellow-400 font-bold text-xs">{astro.rate}</span>
                    </div>
                    <div className="flex text-yellow-400 mt-2"><Star size={12} fill="currentColor" /><Star size={12} fill="currentColor" /><Star size={12} fill="currentColor" /><Star size={12} fill="currentColor" /><Star size={12} fill="currentColor" /><span className="text-[10px] text-slate-300 ml-2">(4.8k reviews)</span></div>
                  </div>
                </div>
                <div className="text-[10px] text-slate-400 mb-4 flex gap-2">
                  <span className="bg-white/5 px-2 py-1 rounded">🗣️ {astro.lang}</span>
                </div>
                <div className="flex gap-3">
                  <button className="flex-1 bg-transparent border border-white/20 hover:bg-white/10 py-3 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2">
                    <MessageCircle size={16}/> Chat
                  </button>
                  <button className="flex-1 bg-yellow-400 text-indigo-950 hover:bg-yellow-300 py-3 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2">
                    <Phone size={16}/> Call
                  </button>
                </div>
                <div className="mt-16 text-center">
  <p className="text-indigo-300 text-sm mb-4">
    All astrologers are background-verified and performance-rated
  </p>
  <div className="flex justify-center gap-6 text-xs text-slate-400">
    <span className="flex items-center gap-1"><ShieldCheck size={14}/> Secure Payments</span>
    <span className="flex items-center gap-1"><CreditCard size={14}/> Pay per Minute</span>
    <span className="flex items-center gap-1"><UserCheck size={14}/> Identity Protected</span>
  </div>
</div>

              </div>
              
            ))}
          </div>
        </div>
      </section>
<section className="py-20 bg-[#FCF9F1] px-6">
  <div className="max-w-7xl mx-auto text-center">
    <h3 className="text-3xl font-bold mb-12">User Experiences</h3>

    <div className="grid md:grid-cols-3 gap-8">
      {[
        { name: "Rohit S.", text: "Career prediction was shockingly accurate. Got promoted within 3 months!" },
        { name: "Neha P.", text: "Marriage timing and remedies really worked for me. Highly recommended." },
        { name: "Amit K.", text: "Very calm, practical and no fear tactics. Loved the experience." }
      ].map((t, i) => (
        <div key={i} className="bg-white p-8 rounded-2xl shadow">
          ⭐⭐⭐⭐⭐
          <p className="text-slate-600 mt-4 italic">"{t.text}"</p>
          <p className="mt-4 font-bold text-indigo-900">{t.name}</p>
        </div>
      ))}
    </div>
  </div>
</section>

      {/* FOOTER */}
      <footer className="bg-[#1A1A2E] text-slate-400 py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-1">
            <h4 className="text-white text-2xl font-bold mb-6">Astromatrics</h4>
            <p className="text-sm leading-relaxed mb-6">
              Astromatrics is a premier destination for Vedic wisdom. We provide ethical, accurate, and actionable astrological consultations globally. Our 24/7 support ensures you are never alone in your time of doubt.
            </p>
            <div className="flex gap-4">
               {/* Social Icons would go here */}
               <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:text-white cursor-pointer"><Star size={18}/></div>
               <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:text-white cursor-pointer"><Star size={18}/></div>
            </div>
          </div>
          <div>
            <h5 className="text-white font-bold mb-6">Explore Astrology</h5>
            <ul className="space-y-4 text-sm">
              <li><a href="#horoscope" className="hover:text-yellow-400 transition-colors">Free Daily Horoscope</a></li>
              <li><a href="#services" className="hover:text-yellow-400 transition-colors">Marriage Compatibility</a></li>
              <li><a href="#horoscope" className="hover:text-yellow-400 transition-colors">Lal Kitab Remedies</a></li>
              <li><a href="#services" className="hover:text-yellow-400 transition-colors">Business Astrology</a></li>
              <li><a href="#astrologers" className="hover:text-yellow-400 transition-colors">Talk to Premium Experts</a></li>
            </ul>
          </div>
          <div>
            <h5 className="text-white font-bold mb-6">Trust & Safety</h5>
            <ul className="space-y-4 text-sm">
              <li className="hover:text-white cursor-pointer">Privacy & Data Shield</li>
              <li className="hover:text-white cursor-pointer">Terms and Conditions</li>
              <li className="hover:text-white cursor-pointer">Refund Policy</li>
              <li className="hover:text-white cursor-pointer">Grievance Redressal</li>
              <li className="hover:text-white cursor-pointer">Astrologer Verification</li>
            </ul>
          </div>
          <div>
            <h5 className="text-white font-bold mb-6">Download Our App</h5>
            <p className="text-xs mb-6">Get daily planetary transit notifications and exclusive discounts on your mobile.</p>
            <div className="space-y-3">
              <div className="bg-white/5 p-3 rounded-xl border border-white/10 flex items-center gap-3 cursor-pointer hover:bg-white/10 transition-all">
                <div className="w-8 h-8 bg-indigo-500 rounded flex items-center justify-center">A</div>
                <div className="text-left">
                  <p className="text-[10px] uppercase opacity-50">Download on the</p>
                  <p className="text-sm font-bold text-white">App Store</p>
                </div>
              </div>
              <div className="bg-white/5 p-3 rounded-xl border border-white/10 flex items-center gap-3 cursor-pointer hover:bg-white/10 transition-all">
                <div className="w-8 h-8 bg-green-500 rounded flex items-center justify-center">G</div>
                <div className="text-left">
                  <p className="text-[10px] uppercase opacity-50">Get it on</p>
                  <p className="text-sm font-bold text-white">Google Play</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="border-t border-white/5 mt-16 pt-8 text-center text-xs">
          © 2025 Astromatrics. Serving clarity across the stars. Note: Astrology is a guidance tool and should not be a substitute for medical or legal professional advice.
        </div>
      </footer>
    </div>
  );
}