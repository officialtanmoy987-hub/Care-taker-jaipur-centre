import React, { useState } from 'react';
import { 
  Home as HomeIcon, 
  Heart, 
  Calendar, 
  Contact, 
  Menu, 
  X, 
  Phone, 
  MessageSquare,
  ShieldAlert,
  Ambulance,
  ExternalLink,
  ShieldCheck,
  Award
} from 'lucide-react';
import HomeView from './components/HomeView';
import ServicesView from './components/ServicesView';
import BookingFormView from './components/BookingFormView';
import AboutView from './components/AboutView';
import { BookingDetails } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'services' | 'booking' | 'about'>('home');
  const [selectedServiceId, setSelectedServiceId] = useState<string | undefined>(undefined);
  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false);
  const [isCallModalOpen, setIsCallModalOpen] = useState<boolean>(false);
  const [isEmergencyModalOpen, setIsEmergencyModalOpen] = useState<boolean>(false);

  // Maintain booking history locally for real-time validation feedback
  const [pastBookings, setPastBookings] = useState<BookingDetails[]>([]);

  const handleBookingCompleted = (details: BookingDetails) => {
    setPastBookings((prev) => [details, ...prev]);
    // Optionally clean preset state
    setSelectedServiceId(undefined);
  };

  const triggerPresetBooking = (serviceId?: string) => {
    setSelectedServiceId(serviceId);
    setActiveTab('booking');
    setIsDrawerOpen(false);
  };

  const handleCallNowClick = () => {
    setIsCallModalOpen(true);
  };

  const handleEmergencyClick = () => {
    setIsEmergencyModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#faf8ff] text-slate-800 flex flex-col font-sans select-none overflow-x-hidden pb-16 md:pb-0">
      
      {/* Stick Header / Top App Bar */}
      <header className="sticky top-0 w-full z-40 bg-white/80 backdrop-blur-xl border-b border-white/40 shadow-sm h-[72px] flex items-center justify-between px-5 md:px-12">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setIsDrawerOpen(true)}
            className="p-1.5 -ml-1 text-teal-700 hover:bg-teal-50 rounded-lg md:hidden"
            id="mobile-drawer-toggle"
          >
            <Menu className="w-6 h-6" />
          </button>
          
          <div onClick={() => setActiveTab('home')} className="flex items-center gap-2 cursor-pointer group">
            <div className="w-10 h-10 rounded-full bg-teal-700 flex items-center justify-center text-white font-extrabold shadow-sm group-hover:scale-105 transition-transform">
              十
            </div>
            <div className="text-left">
              <h1 className="text-lg md:text-xl font-black text-slate-900 tracking-tight leading-none">
                CareTaker
              </h1>
              <span className="text-[10px] md:text-xs font-bold text-teal-700 uppercase tracking-widest leading-none block mt-0.5">
                JAIPUR CENTRE
              </span>
            </div>
          </div>
        </div>

        {/* Desktop Navigation Link Tabs */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-bold">
          <button 
            onClick={() => { setActiveTab('home'); setSelectedServiceId(undefined); }}
            className={`transition-colors py-1 ${activeTab === 'home' ? 'text-teal-700 border-b-2 border-teal-750' : 'text-slate-500 hover:text-teal-800'}`}
          >
            Home
          </button>
          <button 
            onClick={() => { setActiveTab('services'); setSelectedServiceId(undefined); }}
            className={`transition-colors py-1 ${activeTab === 'services' ? 'text-teal-700 border-b-2 border-teal-750' : 'text-slate-500 hover:text-teal-800'}`}
          >
            Our Services
          </button>
          <button 
            onClick={() => triggerPresetBooking()}
            className={`transition-colors py-1 ${activeTab === 'booking' ? 'text-teal-700 border-b-2 border-teal-750' : 'text-slate-500 hover:text-teal-800'}`}
          >
            Book Caregiver
          </button>
          <button 
            onClick={() => { setActiveTab('about'); setSelectedServiceId(undefined); }}
            className={`transition-colors py-1 ${activeTab === 'about' ? 'text-teal-700 border-b-2 border-teal-750' : 'text-slate-500 hover:text-teal-800'}`}
          >
            About & Contact
          </button>
        </nav>

        {/* Call Now Action Button */}
        <button 
          onClick={handleCallNowClick}
          className="bg-teal-700 hover:bg-teal-800 text-white font-bold py-2 px-5 rounded-xl text-sm transition-all shadow-md hover:shadow-teal-100 active:scale-95"
          id="global-call-now"
        >
          Call Now
        </button>
      </header>

      {/* Sidebar Navigation Drawer (Mobile) */}
      <div 
        className={`fixed inset-0 bg-slate-950/40 backdrop-blur-xs z-50 transition-opacity duration-300 md:hidden ${
          isDrawerOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsDrawerOpen(false)}
      >
        <aside 
          className={`fixed inset-y-0 left-0 w-72 bg-white shadow-2xl flex flex-col p-5 transition-transform duration-300 ease-out h-full ${
            isDrawerOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b pb-4 mb-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-teal-700 flex items-center justify-center text-white font-black text-sm">
                十
              </div>
              <div className="text-left">
                <p className="font-extrabold text-slate-800 tracking-tight leading-none text-base">Care Taker</p>
                <p className="text-[9px] font-bold text-teal-700 tracking-widest mt-0.5 uppercase">Jaipur Hub</p>
              </div>
            </div>
            <button 
              onClick={() => setIsDrawerOpen(false)}
              className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-50 focus:outline-none"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Nav Links */}
          <nav className="flex-1 space-y-1">
            <button 
              onClick={() => { setActiveTab('home'); setIsDrawerOpen(false); }}
              className={`w-full flex items-center gap-4 p-3 rounded-xl text-sm text-left transition-all ${
                activeTab === 'home' 
                  ? 'bg-teal-50 text-teal-800 font-extrabold' 
                  : 'text-slate-600 hover:bg-slate-50 font-semibold'
              }`}
            >
              <HomeIcon className="w-5 h-5 flex-shrink-0" />
              <span>Home Hub</span>
            </button>

            <button 
              onClick={() => { setActiveTab('services'); setIsDrawerOpen(false); }}
              className={`w-full flex items-center gap-4 p-3 rounded-xl text-sm text-left transition-all ${
                activeTab === 'services' 
                  ? 'bg-teal-50 text-teal-800 font-extrabold' 
                  : 'text-slate-600 hover:bg-slate-50 font-semibold'
              }`}
            >
              <Heart className="w-5 h-5 flex-shrink-0" />
              <span>Our Services</span>
            </button>

            <button 
              onClick={() => { triggerPresetBooking(); }}
              className={`w-full flex items-center gap-4 p-3 rounded-xl text-sm text-left transition-all ${
                activeTab === 'booking' 
                  ? 'bg-teal-50 text-teal-800 font-extrabold' 
                  : 'text-slate-600 hover:bg-slate-50 font-semibold'
              }`}
            >
              <Calendar className="w-5 h-5 flex-shrink-0" />
              <span>Book Caregiver</span>
            </button>

            <button 
              onClick={() => { setActiveTab('about'); setIsDrawerOpen(false); }}
              className={`w-full flex items-center gap-4 p-3 rounded-xl text-sm text-left transition-all ${
                activeTab === 'about' 
                  ? 'bg-teal-50 text-teal-800 font-extrabold' 
                  : 'text-slate-600 hover:bg-slate-50 font-semibold'
              }`}
            >
              <Contact className="w-5 h-5 flex-shrink-0" />
              <span>Contact & About us</span>
            </button>
          </nav>

          <div className="pt-4 border-t text-[11px] text-slate-400 font-medium">
            <p className="flex items-center gap-1.5 justify-center">
              <ShieldCheck className="w-4 h-4 text-teal-700" /> Vetted Network Care
            </p>
          </div>
        </aside>
      </div>

      {/* Main Screen Router Render */}
      <main className="flex-1 w-full max-w-5xl mx-auto">
        {activeTab === 'home' && (
          <HomeView 
            onNavigateToBooking={triggerPresetBooking}
            onNavigateToServices={() => setActiveTab('services')}
            onNavigateToContact={() => setActiveTab('about')}
            onShowEmergencyCall={handleEmergencyClick}
          />
        )}

        {activeTab === 'services' && (
          <ServicesView 
            onSelectServiceToBook={triggerPresetBooking}
            onNavigateHome={() => setActiveTab('home')}
            onShowEmergencyCall={handleEmergencyClick}
          />
        )}

        {activeTab === 'booking' && (
          <BookingFormView 
            initialServiceId={selectedServiceId}
            onBookingCompleted={handleBookingCompleted}
            onNavigateHome={() => { setActiveTab('home'); setSelectedServiceId(undefined); }}
          />
        )}

        {activeTab === 'about' && (
          <AboutView 
            onNavigateToBooking={() => triggerPresetBooking()}
            onShowEmergencyCall={handleEmergencyClick}
          />
        )}
      </main>

      {/* Interactive Floating WhatsApp Button */}
      <div className="fixed bottom-20 md:bottom-6 right-6 z-40">
        <a 
          href="https://wa.me/911412234567?text=Hello,%20I'm%20looking%20for%20assistance%20from%20CareTaker."
          target="_blank"
          rel="noreferrer"
          className="w-14 h-14 rounded-full shadow-2xl bg-emerald-500 hover:bg-emerald-600 text-white flex items-center justify-center transition-transform hover:scale-105 active:scale-95 border border-emerald-600"
          title="WhatsApp Support"
        >
          <MessageSquare className="w-7 h-7" />
        </a>
      </div>

      {/* Mobile Bottom Navigation Bar (Bottom Tabs) */}
      <nav className="fixed bottom-0 left-0 right-0 h-16 bg-white/95 backdrop-blur-lg border-t border-slate-100 flex items-center justify-around z-40 md:hidden">
        <button 
          onClick={() => { setActiveTab('home'); setSelectedServiceId(undefined); }}
          className={`flex flex-col items-center gap-1 shrink-0 ${activeTab === 'home' ? 'text-teal-700 font-extrabold' : 'text-slate-400 hover:text-slate-600'}`}
        >
          <HomeIcon className="w-5 h-5" />
          <span className="text-[10px] font-bold">Home</span>
        </button>

        <button 
          onClick={() => { setActiveTab('services'); setSelectedServiceId(undefined); }}
          className={`flex flex-col items-center gap-1 shrink-0 ${activeTab === 'services' ? 'text-teal-700 font-extrabold' : 'text-slate-400 hover:text-slate-600'}`}
        >
          <Heart className="w-5 h-5" />
          <span className="text-[10px] font-bold">Services</span>
        </button>

        <button 
          onClick={() => triggerPresetBooking()}
          className={`flex flex-col items-center gap-1 shrink-0 ${activeTab === 'booking' ? 'text-teal-700 font-extrabold' : 'text-slate-400 hover:text-slate-600'}`}
        >
          <Calendar className="w-5 h-5" />
          <span className="text-[10px] font-bold">Booking</span>
        </button>

        <button 
          onClick={() => { setActiveTab('about'); setSelectedServiceId(undefined); }}
          className={`flex flex-col items-center gap-1 shrink-0 ${activeTab === 'about' ? 'text-teal-700 font-extrabold' : 'text-slate-400 hover:text-slate-600'}`}
        >
          <Contact className="w-5 h-5" />
          <span className="text-[10px] font-bold">About Us</span>
        </button>
      </nav>

      {/* Multi-Screen Footer Component */}
      <footer className="bg-slate-900 text-white w-full py-12 px-5 md:px-12 border-t border-slate-850 text-left mt-8 shrink-0">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-10 justify-between">
          <div className="max-w-sm">
            <h2 className="text-xl font-extrabold text-teal-400 mb-2">CareTaker Jaipur</h2>
            <p className="text-xs text-slate-400 leading-relaxed">
              Premium home care clinical excellence services targeting professional, background-verified caregiving assignments across Jaipur neighborhoods since 2018.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-12 gap-y-6">
            <div className="space-y-2">
              <h5 className="text-xs font-bold text-teal-300 uppercase tracking-widest">Quick Links</h5>
              <ul className="space-y-1.5 text-xs text-slate-400">
                <li><a href="https://wa.me/911412234567" target="_blank" rel="noreferrer" className="hover:underline hover:text-white transition-colors">WhatsApp Support</a></li>
                <li><button onClick={() => triggerPresetBooking()} className="hover:underline hover:text-white text-left transition-colors font-medium">Book Caregiver</button></li>
                <li><button onClick={handleCallNowClick} className="hover:underline hover:text-white text-left transition-colors font-medium">Emergency Contact</button></li>
              </ul>
            </div>

            <div className="space-y-2">
              <h5 className="text-xs font-bold text-teal-300 uppercase tracking-widest">Departments</h5>
              <ul className="space-y-1.5 text-xs text-slate-400">
                <li><button onClick={() => triggerPresetBooking('cardiac_support')} className="hover:underline hover:text-white text-left transition-colors">Cardiology Nursing</button></li>
                <li><button onClick={() => triggerPresetBooking('pediatrics_care')} className="hover:underline hover:text-white text-left transition-colors">Pediatrics Care</button></li>
                <li><button onClick={() => triggerPresetBooking('elderly_care')} className="hover:underline hover:text-white text-left transition-colors">General Eldercare</button></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="max-w-5xl mx-auto pt-8 mt-8 border-t border-slate-800 text-center">
          <p className="text-[10px] text-slate-500 font-semibold">
            © 2026 Care Taker Jaipur Centre (CTJC). Premium Healthcare Excellence. All rights reserved.
          </p>
        </div>
      </footer>

      {/* CALL COODINATOR MODAL / POPUP OVERLAY */}
      {isCallModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/50 backdrop-blur-xs animate-fade-in">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 text-center shadow-2xl relative animate-scale-up border text-left">
            <button 
              onClick={() => setIsCallModalOpen(false)}
              className="absolute top-4 right-4 p-1 rounded-lg text-slate-400 hover:bg-slate-50"
            >
              <X className="w-5 h-5" />
            </button>
            
            <div className="w-12 h-12 bg-teal-50 text-teal-700 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Phone className="w-6 h-6 animate-pulse" />
            </div>

            <h3 className="text-lg font-bold text-slate-900 mb-1">Call Care Coordinator</h3>
            <p className="text-xs text-slate-500 mb-6 max-w-xs mx-auto">
              Connect with our live reception terminal in Jaipur to finalize scheduling details.
            </p>

            <div className="space-y-3">
              <a 
                href="tel:+911412234567"
                className="w-full py-4 bg-teal-800 hover:bg-teal-900 text-white font-bold rounded-xl text-sm flex items-center justify-center gap-2 shadow-sm transition-all active:scale-95"
              >
                Call Support: +91 141 223 4567
              </a>
              <button 
                type="button"
                onClick={() => setIsCallModalOpen(false)}
                className="w-full py-3.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs transition-all"
              >
                Go Back
              </button>
            </div>
          </div>
        </div>
      )}

      {/* EMERGENCY DISPATCH TERMINAL MODAL (HELP) */}
      {isEmergencyModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs animate-fade-in">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 text-center shadow-2xl relative animate-scale-up border border-red-100 text-left">
            <button 
              onClick={() => setIsEmergencyModalOpen(false)}
              className="absolute top-4 right-4 p-1 rounded-lg text-slate-400 hover:bg-slate-50"
            >
              <X className="w-5 h-5" />
            </button>
            
            <div className="w-12 h-12 bg-red-50 text-red-600 rounded-xl flex items-center justify-center mx-auto mb-4 animate-bounce">
              <Ambulance className="w-6 h-6" />
            </div>

            <h3 className="text-lg font-bold text-slate-900 mb-1">Emergency Care Coordinator</h3>
            <p className="text-xs text-red-600 font-semibold mb-6 max-w-xs mx-auto flex items-center gap-1 justify-center">
              <ShieldCheck className="w-4 h-4 text-red-500 flex-shrink-0" />
              PRIORITIZED ACTIVE DISPATCH DISH
            </p>

            <div className="space-y-3">
              <a 
                href="tel:108"
                className="w-full py-4 bg-red-600 hover:bg-red-750 text-white font-bold rounded-xl text-sm flex items-center justify-center gap-2 shadow transition-all active:scale-95"
              >
                Dial Local 108 Hotline
              </a>
              <a 
                href="tel:+911412234567"
                className="w-full py-4 bg-teal-800 hover:bg-teal-900 text-white font-bold rounded-xl text-sm flex items-center justify-center gap-2 shadow transition-all active:scale-95"
              >
                Dial CTJC Support: +91 141 223 4567
              </a>
              <button 
                type="button"
                onClick={() => setIsEmergencyModalOpen(false)}
                className="w-full py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs transition-all"
              >
                Go Back
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
