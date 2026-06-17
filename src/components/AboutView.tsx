import React from 'react';
import { 
  Rocket, 
  Eye, 
  MapPin, 
  Phone, 
  MessageSquare, 
  Ambulance, 
  Star, 
  Calendar,
  Building,
  Award,
  Clock,
  Sparkles
} from 'lucide-react';

interface AboutViewProps {
  onNavigateToBooking: () => void;
  onShowEmergencyCall: () => void;
}

export default function AboutView({ 
  onNavigateToBooking,
  onShowEmergencyCall 
}: AboutViewProps) {
  
  const googleReviews = [
    {
      id: '1',
      rating: 5,
      text: '"The most professional home healthcare service I have ever experienced. Vitals were monitored daily, and pricing was completely transparent."',
      author: 'Rajesh K.'
    },
    {
      id: '2',
      rating: 5,
      text: '"Transparent rates and extremely supportive coordinators. The ICU supervisor made home visits to examine grandmother every alternate day."',
      author: 'Ananya S.'
    }
  ];

  return (
    <div className="w-full">
      {/* Visual Header Banner */}
      <section className="relative h-[320px] max-h-[353px] flex items-end p-5 overflow-hidden text-left">
        <div className="absolute inset-0 z-0">
          <img 
            className="w-full h-full object-cover select-none pointer-events-none" 
            referrerPolicy="no-referrer"
            alt="Premium, modern hospital lobby in Jaipur with minimalist architecture." 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDhEGVeq0p7nrIelQKORWU4Htr-dOsqCFo410E9hAo5y--CQqG8ZagZOjj87VJ8qZ2N06E2r6_jotehr4yFPpwheynaN3QV1h9efl-MAuGUOkClWpX6VRKGKMwow62SoYxiM7mpa_-xSlLOoFS_ijw4nOcdwoX0CgbjnWDYv8ssHph5MPn9pcfsrrFoP49KJmdAeL69xjnyU-ADtZ8JyhoB2eP5reIaLTmHbkfZxnTqsPcIoUSXSEKTrOibHxeLLvfr-li8JC3n79s"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#faf8ff] via-slate-900/40 to-transparent z-10" />
        </div>
        <div className="relative z-10 w-full mb-2">
          <span className="inline-block px-3 py-1 bg-teal-50 text-teal-800 rounded-full text-[10px] font-bold mb-3 tracking-wider select-none">
            ESTABLISHED 2018
          </span>
          <h2 className="text-3xl font-extrabold text-slate-900 leading-tight mb-2 tracking-tight">
            Defining Jaipur's Healthcare Future
          </h2>
          <p className="text-slate-800 text-sm font-semibold max-w-sm">
            Excellence, Empathy, and Elite Medical Care.
          </p>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="px-5 py-12 space-y-6 max-w-xl mx-auto">
        <div className="bg-white border border-slate-150 rounded-2xl p-6 shadow-sm text-left">
          <div className="w-12 h-12 bg-teal-50 text-teal-700 rounded-xl flex items-center justify-center mb-4">
            <Rocket className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-slate-900 mb-2">Our Mission</h3>
          <p className="text-slate-600 text-sm leading-relaxed">
            To deliver uncompromised, premium healthcare services through clinical precision and a patient-first hospitality model. We are dedicated to redefining patient recovery through state-of-the-art facilities and compassionate expertise.
          </p>
        </div>

        <div className="bg-white border border-slate-150 rounded-2xl p-6 shadow-sm text-left">
          <div className="w-12 h-12 bg-emerald-50 text-emerald-700 rounded-xl flex items-center justify-center mb-4">
            <Eye className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-slate-900 mb-2">Our Vision</h3>
          <p className="text-slate-600 text-sm leading-relaxed">
            To become the global gold standard for integrated care, where technology meets human touch. We envision a Jaipur where every citizen has seamless access to world-class medical specialists and luxury care environments.
          </p>
        </div>
      </section>

      {/* Journey Timeline */}
      <section className="px-5 py-16 bg-slate-50 border-y border-slate-100 text-left">
        <div className="max-w-xl mx-auto">
          <h3 className="text-2xl font-bold text-slate-950 text-center mb-10 tracking-tight">
            Our Clinical Journey
          </h3>

          <div className="relative border-l-2 border-teal-200 ml-3 pl-8 space-y-10">
            <div className="relative">
              <span className="absolute -left-[41px] top-0.5 w-6 h-6 rounded-full bg-teal-700 border-4 border-white text-white flex items-center justify-center ring-1 ring-teal-200" />
              <div className="text-xs font-bold text-teal-800 tracking-wider">2018</div>
              <h4 className="text-base font-bold text-slate-900 mt-1">The Foundation</h4>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Care Taker Jaipur Centre launched with a focus on specialized geriatrics, home nursing, and premium luxury rehabilitation.
              </p>
            </div>

            <div className="relative">
              <span className="absolute -left-[41px] top-0.5 w-6 h-6 rounded-full bg-teal-700 border-4 border-white text-white flex items-center justify-center ring-1 ring-teal-200" />
              <div className="text-xs font-bold text-teal-800 tracking-wider">2021</div>
              <h4 className="text-base font-bold text-slate-900 mt-1">Digital Hub Expansion</h4>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Introduced advanced coordinator-led remote patient monitoring dashboards and launched our 24/7 client dispatch hub.
              </p>
            </div>

            <div className="relative">
              <span className="absolute -left-[41px] top-0.5 w-6 h-6 rounded-full bg-teal-700 border-4 border-white text-white flex items-center justify-center ring-1 ring-teal-200" />
              <div className="text-xs font-bold text-teal-800 tracking-wider">2024</div>
              <h4 className="text-base font-bold text-slate-900 mt-1">Centre of Excellence</h4>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Accredited as Jaipur's premier healthcare coordinator network for post-surgery oncology, cardiac support, and geriatric research.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Google Reviews Integration Card */}
      <section className="px-5 py-16">
        <div className="max-w-xl mx-auto bg-white border border-slate-150 rounded-2xl p-6 shadow-md text-center">
          <div className="flex flex-col items-center justify-center gap-1.5 mb-4">
            <img 
              alt="Google Logo" 
              className="h-6 object-contain pointer-events-none select-none mb-1 shadow-xs bg-slate-50 p-1 px-1 rounded border" 
              referrerPolicy="no-referrer"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBOeNOKHPfk-RutAhl_HGZzv0DqTnZ8G7TJjer4O4SY6ij3X3nqIDoQ2vwaLit2aayZEJP_OdCVDERw8gcfOcRexdVDxDwa0CelF7j1R7Zl6ugX5vq521kZK7tSUiL5lMbmM_qUAMCv3xshNogM2rs-kh2sFtu9OcnuTyZ8ZG9JJIMoTHNbt_eJAYpDVaVtLtDjUZyITk-kBnlsX0GGB2NyxvPPopk7QDgpGrm0SrNIoCQHcjGwhquz-V9mM1cCmq7Zepj5tRlTyow"
            />
            <div className="flex text-amber-400 gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
              ))}
            </div>
          </div>
          
          <h3 className="text-3xl font-extrabold text-slate-900 leading-none">
            4.7 <span className="text-sm font-semibold text-slate-500">/ 5.0 Rating</span>
          </h3>
          <p className="text-xs text-slate-500 font-semibold mt-2 mb-6">
            Based on 1,240+ verified customer patient reviews
          </p>

          <div className="space-y-4">
            {googleReviews.map((review) => (
              <div key={review.id} className="p-4 bg-slate-50/70 border border-slate-100 rounded-xl text-left">
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed italic">
                  {review.text}
                </p>
                <p className="text-xs font-bold text-teal-800 mt-2">— {review.author}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Get in Touch Section */}
      <section className="px-5 py-12 space-y-6 max-w-xl mx-auto" id="contact">
        <div className="text-center">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#005c55] tracking-tight">
            Get in Touch
          </h2>
          <p className="text-slate-500 text-sm mt-1 max-w-sm mx-auto">
            Our central care concierge service is standing by 24/7 for you.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4">
          <a 
            href="tel:+911412234567"
            className="flex items-center gap-4 p-5 bg-teal-800 text-white rounded-2xl shadow hover:bg-teal-900 transition-colors"
          >
            <div className="w-11 h-11 bg-white/10 rounded-xl flex items-center justify-center shrink-0">
              <Phone className="w-5 h-5 text-teal-200 animate-pulse" />
            </div>
            <div className="text-left">
              <p className="text-[10px] font-bold tracking-wider text-teal-200 uppercase">Phone Support</p>
              <p className="text-base sm:text-lg font-bold">+91 141 223 4567</p>
            </div>
          </a>

          <a 
            href="https://wa.me/911412234567"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-4 p-5 bg-emerald-500 text-white rounded-2xl shadow hover:bg-emerald-600 transition-colors"
          >
            <div className="w-11 h-11 bg-white/10 rounded-xl flex items-center justify-center shrink-0">
              <MessageSquare className="w-5 h-5 text-emerald-100" />
            </div>
            <div className="text-left">
              <p className="text-[10px] font-bold tracking-wider text-emerald-100 uppercase">WhatsApp Concierge</p>
              <p className="text-base sm:text-lg font-bold">Connect Now</p>
            </div>
          </a>

          <button 
            type="button"
            onClick={onShowEmergencyCall}
            className="flex items-center gap-4 p-5 bg-red-600 text-white rounded-2xl shadow hover:bg-red-700 transition-colors w-full"
          >
            <div className="w-11 h-11 bg-white/10 rounded-xl flex items-center justify-center shrink-0">
              <Ambulance className="w-5 h-5 text-red-100" />
            </div>
            <div className="text-left">
              <p className="text-[10px] font-bold tracking-wider text-red-200 uppercase">Emergency Hotline</p>
              <p className="text-base sm:text-lg font-bold">108 - Direct Link</p>
            </div>
          </button>
        </div>

        {/* Embedded Map Visual section */}
        <div className="mt-8 border border-slate-200 shadow-sm rounded-2xl overflow-hidden relative h-64 bg-slate-100">
          <img 
            className="w-full h-full object-cover pointer-events-none select-none filter contrast-[1.02]" 
            referrerPolicy="no-referrer"
            alt="Map of central Jaipur medical hub" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuATllPyfGh_MGQw0vcAjY1Al1ITtZg2gQjY1WshLW9uR1tvn0YVrQ-FJQTDMU2b5Ratg3bhu0CUh5XO43Knzm2D6fONdl4cVTy4mN3GRftfICDQqz9_KL5X5rsHtWzBHwTY2eBZHLbVcHHdqxjcCTz4a1zRAWBp0uwPKRfzaH2h4EW2uwY7J19x5gOg4GJ1suCABIGvSfUFQswG8mVYGgkF_JIrCPzN3X3iV9nIxTtLX6UoW5QVQOEbREH3vbW_2CYUInDNdLALvgA"
          />
          <div className="absolute inset-0 bg-teal-900/10 flex items-center justify-center pointer-events-none">
            <div className="bg-white/95 backdrop-blur-sm shadow-xl p-2 px-4 rounded-xl border border-slate-200/50 flex items-center gap-2">
              <MapPin className="text-teal-700 w-4.5 h-4.5" />
              <span className="text-xs font-bold text-slate-800">C-Scheme, Jaipur, RJ</span>
            </div>
          </div>
        </div>

        <div className="bg-slate-50 border border-slate-100 p-5 rounded-2xl text-left mt-4">
          <h4 className="text-xs font-bold text-teal-850 uppercase tracking-wider mb-1 flex items-center gap-1">
            <Building className="w-3.5 h-3.5 text-teal-700" /> Corporate Headquarters
          </h4>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-semibold">
            Plot 12, Healthcare Lane, C-Scheme, Jaipur, Rajasthan 302001
          </p>
        </div>
      </section>
    </div>
  );
}
