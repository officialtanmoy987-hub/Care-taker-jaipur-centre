import React from 'react';
import { 
  Calendar, 
  MessageSquare, 
  ShieldCheck, 
  Clock, 
  Heart, 
  Activity, 
  User, 
  Briefcase, 
  Users, 
  Ambulance, 
  ChevronRight, 
  Star, 
  MapPin, 
  ArrowRight,
  Info,
  Check,
  X,
  Sparkles
} from 'lucide-react';
import { Service } from '../types';

interface HomeViewProps {
  onNavigateToBooking: (serviceId?: string) => void;
  onNavigateToServices: () => void;
  onNavigateToContact: () => void;
  onShowEmergencyCall: () => void;
}

export default function HomeView({ 
  onNavigateToBooking, 
  onNavigateToServices, 
  onNavigateToContact,
  onShowEmergencyCall
}: HomeViewProps) {
  
  const stats = [
    { value: '10+', label: 'Years Experience' },
    { value: '5000+', label: 'Patients Served' },
    { value: '100+', label: 'Vetted Caregivers' }
  ];

  const quickServices = [
    {
      id: 'elderly_care',
      title: 'Elderly Care',
      description: 'Specialized geriatric assistance focusing on mobility, companionship, and medication.',
      icon: User,
      color: 'bg-teal-50 text-teal-600 border-teal-200'
    },
    {
      id: 'home_nursing',
      title: 'Home Nursing',
      description: 'Professional skilled nursing care within the comfort of your home for chronic conditions.',
      icon: Heart,
      color: 'bg-emerald-50 text-emerald-600 border-emerald-200'
    },
    {
      id: 'patient_attendant',
      title: 'Patient Attendant',
      description: 'Non-medical support for daily living activities, hygiene, and nutrition monitoring.',
      icon: Activity,
      color: 'bg-cyan-50 text-cyan-600 border-cyan-200'
    },
    {
      id: 'post_surgery_care',
      title: 'Post-Surgery Care',
      color: 'bg-blue-50 text-blue-600 border-blue-200',
      icon: Sparkles,
      description: 'Wound dressing, pain management, and monitoring vital signs for speedy recovery.'
    }
  ];

  const testimonials = [
    {
      id: '1',
      name: 'Rajesh Khanna',
      text: '"The nurse provided for my father was exceptional. Very professional, punctual, and highly compassionate."',
      rating: 5,
      date: 'Jaipur'
    },
    {
      id: '2',
      name: 'Priya Sharma',
      text: '"Excellent 24/7 support during my post-surgery recovery. The coordinator checked in on us daily."',
      rating: 5,
      date: 'Jaipur'
    },
    {
      id: '3',
      name: 'Amit Mandhani',
      text: '"Having live-in elder care for grandmother took away a lot of stress. Truly recommend Care Taker. Excellent team."',
      rating: 5,
      date: 'Jaipur'
    }
  ];

  const jaipurAreas = [
    'Vaishali Nagar', 'Mansarovar', 'Malviya Nagar', 
    'Raja Park', 'Bani Park', 'Vidhyadhar Nagar'
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center justify-center pt-8 pb-16 overflow-hidden">
        {/* Background Image with Gradient Overlay */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-teal-900/40 via-slate-900/70 to-[#faf8ff] z-10" />
          <img 
            alt="Care Taker Hero" 
            className="w-full h-full object-cover select-none" 
            referrerPolicy="no-referrer"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCA9qjrPN-aj54DafIcaIVJQNQ6vIpPKyjiUGPjM2NwzmHwyULFSd-30Voi9Xu_5XOVLM330BWd-xYmDwTywZfLCXxccPbs0NSyFCQmnezeXevMMlc47n8wUJ-jte-QJrSVvECGL8MMtoYNvRgeJKiIhnQLk-JftTh_oKmBOj43z6ASRB2Q8yZ25ynshdCdq4oTnO7K2LizFL0yqgKpprNf_415ASJD5Y7Rdv49OgnamLube1JXWDz2j-SJAJ7bj-FvXQEeT2CzqyA"
          />
        </div>

        <div className="relative z-20 max-w-4xl mx-auto px-5 text-center mt-8">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white drop-shadow-xl mb-6 tracking-tight leading-tight">
            Compassionate Home Healthcare, Delivered to Your Doorstep
          </h1>
          <p className="text-lg sm:text-xl text-slate-100 max-w-2xl mx-auto mb-8 drop-shadow-md">
            Jaipur's premier home care service connecting your family with background-verified, hospital-trained nurses and caregivers.
          </p>

          {/* Glassmorphism CTA Card */}
          <div className="backdrop-blur-xl bg-white/75 border border-white/50 p-6 rounded-2xl max-w-md mx-auto shadow-2xl">
            <div className="flex flex-col gap-3">
              <button 
                onClick={() => onNavigateToBooking()}
                id="btn-book-caregiver"
                className="w-full bg-teal-700 hover:bg-teal-800 text-white py-4 rounded-xl font-bold transition-all flex items-center justify-center gap-3 shadow-lg active:scale-[0.98]"
              >
                <Calendar className="w-5 h-5" />
                Book a Caregiver
              </button>
              
              <a 
                href="https://wa.me/911412234567?text=Hello,%20I'm%20looking%20for%20a%20caregiver%20in%20Jaipur."
                target="_blank"
                rel="noreferrer"
                id="btn-whatsapp-now"
                className="w-full bg-emerald-500 hover:bg-emerald-600 text-white py-4 rounded-xl font-bold transition-all flex items-center justify-center gap-3 border border-emerald-600 shadow-md active:scale-[0.98]"
              >
                <MessageSquare className="w-5 h-5" />
                WhatsApp Now
              </a>
            </div>

            <div className="flex justify-around items-center mt-6 border-t border-slate-900/10 pt-4">
              <div className="flex flex-col items-center text-slate-800">
                <ShieldCheck className="w-6 h-6 text-teal-700 mb-1" />
                <span className="text-xs font-semibold">Verified Staff</span>
              </div>
              <div className="flex flex-col items-center text-slate-800">
                <Clock className="w-6 h-6 text-teal-700 mb-1" />
                <span className="text-xs font-semibold">24/7 Support</span>
              </div>
              <div className="flex flex-col items-center text-slate-800">
                <Heart className="w-6 h-6 text-teal-700 mb-1" />
                <span className="text-xs font-semibold">Safe Care</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 px-5 bg-white border-b border-teal-50">
        <div className="max-w-4xl mx-auto grid grid-cols-3 gap-6 text-center">
          {stats.map((stat, i) => (
            <div key={i} className="flex flex-col">
              <div className="text-teal-700 font-extrabold text-3xl sm:text-4xl">{stat.value}</div>
              <p className="text-xs sm:text-sm text-slate-600 font-medium mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Emergency Banner */}
      <div className="bg-red-50 border-y border-red-200 py-4 px-5 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-sm">
        <div className="flex items-center gap-3">
          <Ambulance className="w-6 h-6 text-red-600 animate-bounce" />
          <div>
            <span className="font-bold text-slate-900 block sm:inline mr-2 text-sm sm:text-base">
              Need Immediate Care Assistance?
            </span>
            <span className="text-xs text-slate-600">
              Our 24/7 emergency dispatch coordinator is standing by.
            </span>
          </div>
        </div>
        <button 
          onClick={onShowEmergencyCall}
          className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-full text-xs font-extrabold tracking-wider animate-pulse transition-colors"
        >
          HELP
        </button>
      </div>

      {/* Services Grid */}
      <section className="py-16 px-5 bg-teal-50/30">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-center text-teal-900 mb-3">
            Our Premium Services
          </h2>
          <p className="text-center text-slate-600 text-sm sm:text-base max-w-xl mx-auto mb-10">
            Professional medical and non-medical home care plans tailored to ensure premium rehabilitation and continuous safety.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {quickServices.map((service) => {
              const IconComponent = service.icon;
              return (
                <div 
                  key={service.id} 
                  className="bg-white p-6 rounded-2xl shadow-sm border-l-4 border-teal-700 hover:shadow-md transition-all group flex flex-col justify-between"
                >
                  <div>
                    <div className="p-3 rounded-xl w-fit mb-4 bg-teal-50 text-teal-700">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2">{service.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-6">{service.description}</p>
                  </div>
                  <button 
                    onClick={() => onNavigateToBooking(service.id)}
                    className="text-teal-700 font-bold text-sm inline-flex items-center gap-1 group-hover:gap-2 transition-all self-start"
                  >
                    Hire Caregiver <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-8">
            <button 
              onClick={onNavigateToServices}
              className="inline-flex items-center gap-1 text-sm font-bold text-teal-800 hover:text-teal-900 transition-colors bg-teal-100/50 hover:bg-teal-100 px-5 py-2.5 rounded-full"
            >
              View Full Healthcare Portfolio <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Why We Are Different Comparison Section */}
      <section className="py-16 px-5 bg-white">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-center text-slate-900 mb-3">
            Why We Are Different
          </h2>
          <p className="text-center text-slate-600 text-sm sm:text-base mb-10">
            Evaluating options for your family care? Here is why Jaipur families trust Care Taker's elite hospitality framework.
          </p>

          <div className="relative bg-slate-50 border border-slate-200/60 p-6 rounded-2xl overflow-hidden shadow-sm">
            <div className="grid grid-cols-2 gap-4 mb-6 text-sm sm:text-base border-b border-slate-200 pb-3">
              <div className="text-center font-bold text-slate-400">Traditional Agency</div>
              <div className="text-center font-bold text-teal-700">Care Taker Jaipur</div>
            </div>

            <div className="space-y-6">
              <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4">
                <div className="flex items-center gap-1 text-red-600">
                  <X className="w-5 h-5 flex-shrink-0" />
                </div>
                <p className="text-xs sm:text-sm text-slate-700 font-semibold text-center flex-1">
                  Comprehensive Staff Police & Medical Verification
                </p>
                <div className="flex items-center gap-1 text-[#22C55E]">
                  <Check className="w-5 h-5 flex-shrink-0" />
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4">
                <div className="flex items-center gap-1 text-red-600">
                  <X className="w-5 h-5 flex-shrink-0" />
                </div>
                <p className="text-xs sm:text-sm text-slate-700 font-semibold text-center flex-1">
                  Rotational Support & Daily Patient Vitals Updates
                </p>
                <div className="flex items-center gap-1 text-[#22C55E]">
                  <Check className="w-5 h-5 flex-shrink-0" />
                </div>
              </div>

              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-1 text-red-600">
                  <X className="w-5 h-5 flex-shrink-0" />
                </div>
                <p className="text-xs sm:text-sm text-slate-700 font-semibold text-center flex-1">
                  Registered Medical Backups & Coordinator Supervision
                </p>
                <div className="flex items-center gap-1 text-[#22C55E]">
                  <Check className="w-5 h-5 flex-shrink-0" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Steps to Safe Care (Timeline) */}
      <section className="py-16 px-5 bg-teal-50/10 border-t border-slate-100">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-center text-slate-900 mb-10">
            Steps to Safe Care
          </h2>

          <div className="relative border-l-2 border-teal-200 ml-5 pl-8 space-y-10">
            <div className="relative">
              <span className="absolute -left-[45px] top-0 w-8 h-8 rounded-full bg-teal-700 text-white flex items-center justify-center font-bold text-sm shadow">
                1
              </span>
              <h3 className="text-lg font-bold text-slate-900 mb-1">Consultation</h3>
              <p className="text-sm text-slate-600">
                Discuss your needs with our medical coordinators via a private call or simple WhatsApp brief.
              </p>
            </div>

            <div className="relative">
              <span className="absolute -left-[45px] top-0 w-8 h-8 rounded-full bg-teal-700 text-white flex items-center justify-center font-bold text-sm shadow">
                2
              </span>
              <h3 className="text-lg font-bold text-slate-900 mb-1">Clinical Assessment</h3>
              <p className="text-sm text-slate-600">
                A registered supervisor nurse conducts a home visit to evaluate vitals and establish a care plan.
              </p>
            </div>

            <div className="relative">
              <span className="absolute -left-[45px] top-0 w-8 h-8 rounded-full bg-teal-700 text-white flex items-center justify-center font-bold text-sm shadow">
                3
              </span>
              <h3 className="text-lg font-bold text-slate-900 mb-1">Caregiver Matching</h3>
              <p className="text-sm text-slate-600">
                We analyze client compatibility, matching specialized profiles based on professional training and personality.
              </p>
            </div>

            <div className="relative">
              <span className="absolute -left-[45px] top-0 w-8 h-8 rounded-full bg-teal-700 text-white flex items-center justify-center font-bold text-sm shadow">
                4
              </span>
              <h3 className="text-lg font-bold text-slate-900 mb-1">Care Deployment</h3>
              <p className="text-sm text-slate-600">
                Care activities begin with continuous supervisor review, family reports, and seamless backup duty handovers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Patient Stories Testimonials Section */}
      <section className="py-16 px-5 bg-teal-800 text-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-center mb-2">Patient Stories</h2>
          <p className="text-teal-100 text-center text-sm mb-10">Real experiences from families across Jaipur.</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.id} className="bg-white/15 backdrop-blur-md border border-white/20 p-6 rounded-2xl flex flex-col justify-between">
                <div>
                  <div className="flex gap-1 text-amber-300 mb-3">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-300" />
                    ))}
                  </div>
                  <p className="text-sm text-slate-100 italic leading-relaxed mb-6">
                    {t.text}
                  </p>
                </div>
                <div>
                  <p className="font-bold text-white text-sm">— {t.name}</p>
                  <p className="text-xs text-teal-200 mt-0.5">{t.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Coverage Areas Map Representation */}
      <section className="py-16 px-5 bg-white">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Serving All of Jaipur</h2>
            <p className="text-sm text-slate-600 mt-2">Bringing clinical excellence to your neighborhood doorstep.</p>
          </div>

          {/* Simulated Map Container */}
          <div className="relative h-52 rounded-2xl overflow-hidden bg-slate-50 border border-slate-200 shadow-inner flex flex-col justify-between p-4 mb-8">
            <div 
              className="absolute inset-0 opacity-[0.14] select-none pointer-events-none" 
              style={{
                backgroundImage: 'radial-gradient(#0f766e 1.5px, transparent 1.5px)',
                backgroundSize: '20px 20px'
              }}
            />
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="flex flex-col items-center animate-bounce">
                <MapPin className="w-12 h-12 text-teal-700 drop-shadow" />
              </div>
            </div>
            
            <div className="self-end bg-teal-100 text-teal-900 border border-teal-200 font-bold px-3 py-1 rounded-full text-xs">
              Jaipur, RJ
            </div>
            <div className="bg-white/95 backdrop-blur-sm self-center text-slate-800 text-xs font-bold py-2 px-6 rounded-lg shadow-sm border border-slate-100 text-center">
              Care Taker Jaipur Base Hub (C-Scheme Terminal)
            </div>
          </div>

          {/* Grid listing of serviced locations */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {jaipurAreas.map((area, i) => (
              <div 
                key={i} 
                className="flex items-center gap-2 text-sm text-slate-700 bg-slate-50 hover:bg-teal-50 border border-slate-100 rounded-xl p-3 px-4 font-medium transition-colors"
              >
                <div className="w-2 h-2 rounded-full bg-teal-600" />
                {area}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
