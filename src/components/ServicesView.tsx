import React, { useState } from 'react';
import { 
  Heart, 
  User, 
  Baby, 
  Activity, 
  Sparkles, 
  Briefcase, 
  Stethoscope, 
  Brain, 
  Thermometer, 
  CheckCircle,
  ChevronDown,
  ChevronUp,
  Phone,
  MessageSquare,
  ShieldCheck,
  Award,
  Users
} from 'lucide-react';
import { Service, FAQItem, TeamMember } from '../types';

interface ServicesViewProps {
  onSelectServiceToBook: (serviceId: string) => void;
  onNavigateHome: () => void;
  onShowEmergencyCall: () => void;
}

export default function ServicesView({ 
  onSelectServiceToBook,
  onNavigateHome,
  onShowEmergencyCall
}: ServicesViewProps) {
  const [activeFaq, setActiveFaq] = useState<string | null>(null);
  
  // Callback form state
  const [callbackName, setCallbackName] = useState('');
  const [callbackPhone, setCallbackPhone] = useState('');
  const [callbackSubmitted, setCallbackSubmitted] = useState(false);
  const [callbackError, setCallbackError] = useState('');

  const servicesList: Service[] = [
    {
      id: 'cardiac_support',
      title: 'Cardiac Support',
      description: 'Continuous post-surgery monitoring, remote supervisor assessment, and professional ECG tracking for chronic heart patients.',
      icon: 'Heart',
      startingPrice: '₹2,499'
    },
    {
      id: 'elderly_care',
      title: 'Geriatric Care',
      description: 'Compassionate 24/7 assistance for elderly members focusing on medication tracking, physical mobility, feeding, and genuine emotional companionship.',
      icon: 'User',
      startingPrice: '₹1,800'
    },
    {
      id: 'pediatrics_care',
      title: 'Pediatrics Care',
      description: 'Specialized neonatal nurse assistance, baby care, developmental monitoring, and customized support for primary mother recovery.',
      icon: 'Baby',
      startingPrice: '₹2,200'
    }
  ];

  const compactServices = [
    { id: 'post_op', title: 'Post-Op Rehab', rate: '₹2,100/day', icon: Stethoscope },
    { id: 'stroke_support', title: 'Stroke Support', rate: '₹2,500/day', icon: Activity },
    { id: 'palliative_care', title: 'Palliative Care', rate: '₹2,800/day', icon: Heart },
    { id: 'injection_iv', title: 'Injection/IV Services', rate: '₹500/visit', icon: Thermometer },
    { id: 'mental_health', title: 'Mental Health Support', rate: '₹1,500/session', icon: Brain },
    { id: 'physiotherapy', title: 'Physiotherapy', rate: '₹800/session', icon: Sparkles },
    { id: 'lab_at_home', title: 'Lab diagnostics at Home', rate: 'As per test', icon: Briefcase }
  ];

  const team: TeamMember[] = [
    {
      id: '1',
      name: 'Nurse Priya Sharma',
      role: 'ICU Specialist',
      experience: '8 Yrs Hospital Exp',
      verified: true,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA_GAIt88l28UIYMLvu0tMTE1Oo0V676EaGeJnmU2Wc-V8dGYbzHK472QQvnRRMEZtMdczMEZGm25FZ9VZwkbytRlAXhygdwpK3BEYKP2RLJoOCmthKzrG-4bY_Z6FEuh-kqPahWgCby7XieJfpajMH3XqbIHOJ-2A200qCrivge-4WZMWoYQqXTCUQfQth6qq3w_3nlulCG1mSPO9uM3etVWngfwqChS7gybq2AtaA98MUJKm4gJrMnUNgvWdliLFscvaWM01st-I'
    },
    {
      id: '2',
      name: 'Rahul Varma',
      role: 'Geriatric Expert Coordinator',
      experience: '6 Yrs Hospice Exp',
      verified: true,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA_GAIt88l28UIYMLvu0tMTE1Oo0V676EaGeJnmU2Wc-V8dGYbzHK472QQvnRRMEZtMdczMEZGm25FZ9VZwkbytRlAXhygdwpK3BEYKP2RLJoOCmthKzrG-4bY_Z6FEuh-kqPahWgCby7XieJfpajMH3XqbIHOJ-2A200qCrivge-4WZMWoYQqXTCUQfQth6qq3w_3nlulCG1mSPO9uM3etVWngfwqChS7gybq2AtaA98MUJKm4gJrMnUNgvWdliLFscvaWM01st-I' 
    }
  ];

  const faqItems: FAQItem[] = [
    {
      id: '1',
      question: 'How do you verify your caregivers?',
      answer: 'Every caregiver goes through a strict 3-step verification system: official police character verification check, credential validation with Jaipur registered medical state boards, and a thorough vetting process by our clinical medical supervisor.'
    },
    {
      id: '2',
      question: 'Is 24/7 care truly available?',
      answer: 'Yes, we provide 12 Hours Day, 12 Hours Night or continuous 24 Hour live-in rotas. Our coordinators manage backups seamlessly so the patient is never left unassisted.'
    },
    {
      id: '3',
      question: 'What is the hiring process?',
      answer: '1. Select a service area of Jaipur. 2. A designated clinical supervisor conducts an assessment. 3. Caregiver selection is presented. 4. Care begins and supervisor check-ins commence within 6 hours.'
    }
  ];

  const handleCallbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCallbackError('');

    if (!callbackName.trim()) {
      setCallbackError('Please enter your name.');
      return;
    }
    if (!callbackPhone.trim() || callbackPhone.replace(/\D/g, '').length < 10) {
      setCallbackError('Please enter a valid 10-digit mobile number.');
      return;
    }

    setCallbackSubmitted(true);
  };

  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Heart': return <Heart className="w-7 h-7" />;
      case 'User': return <User className="w-7 h-7" />;
      case 'Baby': return <Baby className="w-7 h-7" />;
      default: return <Activity className="w-7 h-7" />;
    }
  };

  return (
    <div className="w-full">
      {/* Services Hero Section */}
      <section className="relative px-5 pt-12 pb-10 overflow-hidden text-center bg-white border-b border-slate-100">
        <div className="max-w-2xl mx-auto relative z-10">
          <span className="inline-block px-4 py-1 rounded-full bg-teal-50 text-teal-700 text-xs font-bold mb-4 tracking-wider uppercase">
            Clinical-Chic Excellence
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 mb-3 tracking-tight">
            Elite Home Care <br /><span className="text-teal-700">Tailored for Your Family</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-md mx-auto">
            Hospital-grade nursing and companion assistance delivered under premium hospitality standards in the familiar sanctuary of your home.
          </p>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-teal-100/10 rounded-full blur-3xl pointer-events-none select-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-100/10 rounded-full blur-3xl pointer-events-none select-none" />
      </section>

      {/* Primary Medical Portfolio Cards */}
      <section className="px-margin-mobile py-12 max-w-4xl mx-auto">
        <div className="flex justify-between items-end mb-8 border-b pb-2">
          <div>
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 leading-tight">
              Our Medical Portfolio
            </h3>
            <p className="text-xs text-slate-500 mt-1">Hospital-quality home care specialized categories</p>
          </div>
          <span className="text-xs font-extrabold text-teal-800 tracking-wider bg-teal-50 px-3 py-1 rounded-full">
            10 SERVICES IN JAIPUR
          </span>
        </div>

        {/* Major Services List */}
        <div className="space-y-6 mb-12">
          {servicesList.map((service) => (
            <div 
              key={service.id} 
              className="bg-white border text-left border-slate-150 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-6"
            >
              <div className="max-w-xl">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2.5 rounded-xl bg-teal-50 text-teal-700">
                    {getServiceIcon(service.icon)}
                  </div>
                  <h4 className="text-lg font-bold text-slate-900">{service.title}</h4>
                </div>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>

              <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-4 border-t sm:border-t-0 pt-4 sm:pt-0 border-slate-100 shrink-0">
                <div className="text-left sm:text-right">
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Starting from</p>
                  <p className="text-xl font-extrabold text-teal-800">
                    {service.startingPrice}<span className="text-xs font-semibold text-slate-500">/day</span>
                  </p>
                </div>
                <button 
                  onClick={() => onSelectServiceToBook(service.id)}
                  className="bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs px-5 py-3 rounded-xl shadow transition-colors active:scale-95"
                >
                  Hire Now
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Compact Specialty Care Grid */}
        <div className="mb-16">
          <h4 className="text-sm font-extrabold text-slate-400 uppercase tracking-wider mb-4 ml-1">
            Specialist & Auxiliary Care List
          </h4>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {compactServices.map((specialty) => {
              const IconComp = specialty.icon;
              return (
                <div 
                  key={specialty.id} 
                  className="bg-white border text-left border-slate-100 p-4 rounded-xl shadow-xs hover:border-teal-200 transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="p-2 bg-teal-50 text-teal-700 rounded-lg w-fit mb-3">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <h5 className="font-bold text-slate-900 text-sm mb-1">{specialty.title}</h5>
                    <p className="text-xs text-slate-500 mb-4">{specialty.rate}</p>
                  </div>
                  <button 
                    onClick={() => onSelectServiceToBook(specialty.id)}
                    className="text-teal-700 font-bold text-[11px] uppercase tracking-wider text-left inline-flex items-center gap-1 group"
                  >
                    Hire Care <span className="group-hover:translate-x-0.5 transition-transform">→</span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Transparent Pricing Table */}
      <section className="bg-slate-50/70 border-y border-slate-100 py-16 px-5">
        <div className="max-w-2xl mx-auto text-center">
          <h3 className="text-2xl font-bold text-slate-950 mb-3 tracking-tight">
            Transparent Billing Policy
          </h3>
          <p className="text-slate-600 text-sm mb-8 leading-relaxed">
            No hidden administration or placement fees. We follow ethical billing with direct caregiver transparency.
          </p>

          <div className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-teal-50/50 border-b border-slate-200">
                  <th className="p-4 py-3 text-xs font-extrabold text-teal-900 uppercase">Service Plan Type</th>
                  <th className="p-4 py-3 text-xs font-extrabold text-teal-900 uppercase text-right">Standard Rate (Jaipur)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <td className="p-4 text-sm font-semibold text-slate-800">Caretaker Attendant (12 Hours Shift)</td>
                  <td className="p-4 text-sm font-bold text-slate-900 text-right">₹1,200</td>
                </tr>
                <tr>
                  <td className="p-4 text-sm font-semibold text-slate-800">Skilled Nursing Care (12 Hours Shift)</td>
                  <td className="p-4 text-sm font-bold text-slate-900 text-right">₹1,800</td>
                </tr>
                <tr>
                  <td className="p-4 text-sm font-semibold text-slate-800">icu / Critical Care Nursing (12 Hours Shift)</td>
                  <td className="p-4 text-sm font-bold text-slate-900 text-right">₹2,500</td>
                </tr>
                <tr>
                  <td className="p-4 text-sm font-semibold text-slate-800">Full Day Continuous Live-in Support (24 Hours)</td>
                  <td className="p-4 text-sm font-bold text-slate-900 text-right">Starting ₹2,200</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-[11px] text-slate-400 italic">
            *Final rates may adjust slightly based on clinical patient acuity levels and specific specialized machinery requirements.
          </p>
        </div>
      </section>

      {/* Vetted Experts Specialists Team */}
      <section className="py-16 px-5 max-w-4xl mx-auto text-left">
        <div className="mb-8">
          <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
            Meet Our Care specialists
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            Vetted medical experts in our network with 5+ years of active hospital care experience.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {team.map((member) => (
            <div key={member.id} className="bg-white border border-slate-150 rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between">
              <div className="relative h-64 overflow-hidden">
                <img 
                  alt={member.name} 
                  className="w-full h-full object-cover pointer-events-none select-none" 
                  referrerPolicy="no-referrer"
                  src={member.image}
                />
                <div className="absolute top-3 right-3 bg-white/95 backdrop-blur px-3 py-1 rounded-full text-[10px] font-bold text-teal-700 tracking-wider shadow-sm flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  BACKGROUND VERIFIED
                </div>
              </div>
              <div className="p-5 text-left bg-slate-50 border-t border-slate-100">
                <h4 className="font-bold text-slate-900 text-base">{member.name}</h4>
                <p className="text-xs font-semibold text-teal-800 mt-1">{member.role}</p>
                <div className="flex items-center gap-1 text-[11px] text-slate-500 mt-3 font-semibold">
                  <span>●</span> <span>{member.experience}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Accordion FAQ Query list */}
      <section className="py-16 px-5 bg-teal-50/20 border-t border-slate-100">
        <div className="max-w-2xl mx-auto text-left">
          <h3 className="text-2xl font-bold text-slate-950 text-center mb-8">
            Common Queries
          </h3>

          <div className="space-y-3">
            {faqItems.map((faq) => {
              const isOpen = activeFaq === faq.id;
              return (
                <div 
                  key={faq.id} 
                  className="bg-white border border-slate-150 rounded-xl overflow-hidden shadow-xs transition-all"
                >
                  <button
                    type="button"
                    onClick={() => setActiveFaq(isOpen ? null : faq.id)}
                    className="w-full flex items-center justify-between p-5 text-left font-bold text-slate-800 text-sm sm:text-base outline-none cursor-pointer focus:bg-slate-50/50"
                  >
                    <span>{faq.question}</span>
                    {isOpen ? <ChevronUp className="w-5 h-5 text-teal-750" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
                  </button>

                  {isOpen && (
                    <div className="p-5 pt-0 text-slate-600 text-xs sm:text-sm leading-relaxed border-t border-slate-50/80 bg-teal-50/10">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Request Callback Section */}
      <section className="py-16 px-5 bg-teal-800 text-white">
        <div className="max-w-md mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-3">Trusted Care for Every Family</h2>
          <p className="text-teal-100 text-sm mb-8">Request a callback to book a supervisor nurse assessment.</p>

          <div className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl text-left shadow-xl">
            {callbackSubmitted ? (
              <div className="text-center py-6">
                <CheckCircle className="w-12 h-12 text-emerald-400 mx-auto mb-4" />
                <h4 className="font-bold text-lg mb-1 text-white">Request Received</h4>
                <p className="text-xs text-teal-100 max-w-xs mx-auto leading-relaxed mt-2Grid">
                  We've logged your request. A clinical care supervisor will call you in 15 minutes to coordinate details.
                </p>
                <button 
                  type="button" 
                  onClick={() => setCallbackSubmitted(false)}
                  className="mt-6 text-xs text-white underline hover:opacity-85 font-medium"
                >
                  Submit another callback request
                </button>
              </div>
            ) : (
              <form onSubmit={handleCallbackSubmit} className="space-y-4">
                {callbackError && (
                  <div className="bg-red-50/10 border border-red-500/30 text-white text-xs p-2.5 rounded-lg">
                    {callbackError}
                  </div>
                )}
                
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold uppercase tracking-wider text-teal-100">
                    Patient's Full Name
                  </label>
                  <input 
                    value={callbackName}
                    onChange={(e) => setCallbackName(e.target.value)}
                    className="w-full bg-white/10 border-none focus:ring-2 focus:ring-teal-400 rounded-lg p-3 text-sm text-white placeholder:text-white/40 font-semibold outline-none"
                    placeholder="John Doe" 
                    type="text"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold uppercase tracking-wider text-teal-100">
                    Phone Number
                  </label>
                  <input 
                    value={callbackPhone}
                    onChange={(e) => setCallbackPhone(e.target.value.replace(/\D/g, '').substring(0, 10))}
                    className="w-full bg-white/10 border-none focus:ring-2 focus:ring-teal-400 rounded-lg p-3 text-sm text-white placeholder:text-white/40 font-semibold outline-none font-mono"
                    placeholder="+91 99999 99999" 
                    type="tel"
                    maxLength={10}
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full bg-white hover:bg-slate-50 text-teal-800 font-extrabold py-4 rounded-xl shadow-lg transition-transform active:scale-95"
                >
                  Request a Callback
                </button>

                <div className="flex items-center justify-around text-[10px] text-teal-200 uppercase tracking-wider border-t border-white/10 pt-4 mt-2">
                  <span className="flex items-center gap-1">
                    <Phone className="w-3.5 h-3.5 text-emerald-400" /> +91 141 223 4567
                  </span>
                  <span>|</span>
                  <span className="flex items-center gap-1">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-400" /> 24/7 SUPPORT
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
