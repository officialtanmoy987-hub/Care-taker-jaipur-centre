import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, 
  ArrowRight, 
  Check, 
  CheckCircle, 
  MessageSquare, 
  Baby, 
  Activity, 
  User, 
  Calendar, 
  Sun, 
  Moon, 
  Clock, 
  Info,
  Smartphone,
  Sparkles
} from 'lucide-react';
import { BookingDetails } from '../types';

interface BookingFormViewProps {
  initialServiceId?: string;
  onBookingCompleted: (details: BookingDetails) => void;
  onNavigateHome: () => void;
}

export default function BookingFormView({ 
  initialServiceId, 
  onBookingCompleted,
  onNavigateHome 
}: BookingFormViewProps) {
  const [step, setStep] = useState<number>(1);
  const [patientName, setPatientName] = useState<string>('');
  const [age, setAge] = useState<string>('');
  const [gender, setGender] = useState<'Male' | 'Female' | 'Other' | ''>('Male');
  const [requirement, setRequirement] = useState<string>('elderly_care');
  const [serviceArea, setServiceArea] = useState<string>('Vaishali Nagar');
  const [shiftType, setShiftType] = useState<string>('12_hour_day');
  const [mobileNumber, setMobileNumber] = useState<string>('');
  const [getWhatsAppUpdates, setGetWhatsAppUpdates] = useState<boolean>(true);
  const [isSuccess, setIsSuccess] = useState<boolean>(false);
  const [validationError, setValidationError] = useState<string>('');

  // Handle preset service selection from homepage
  useEffect(() => {
    if (initialServiceId) {
      if (initialServiceId === 'home_nursing' || initialServiceId === 'cardiac_support') {
        setRequirement('post_surgery_nursing');
      } else if (initialServiceId === 'pediatrics_care') {
        setRequirement('newborn_care');
      } else {
        setRequirement('elderly_care');
      }
    }
  }, [initialServiceId]);

  const handleNextStep = () => {
    setValidationError('');
    
    if (step === 1) {
      if (!patientName.trim()) {
        setValidationError('Please enter the patient\'s name.');
        return;
      }
      if (!age || parseInt(age, 10) <= 0 || parseInt(age, 10) > 120) {
        setValidationError('Please enter a valid age (1-120).');
        return;
      }
      if (!requirement) {
        setValidationError('Please select a primary care requirement.');
        return;
      }
      setStep(2);
    } else if (step === 2) {
      if (!serviceArea) {
        setValidationError('Please select a service area.');
        return;
      }
      if (!shiftType) {
        setValidationError('Please select a shift type.');
        return;
      }
      setStep(3);
    }
  };

  const handleBackStep = () => {
    setValidationError('');
    setStep((prev) => Math.max(1, prev - 1));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError('');

    if (!mobileNumber.trim() || mobileNumber.replace(/\D/g, '').length < 10) {
      setValidationError('Please enter a valid 10-digit mobile number.');
      return;
    }

    const bookingData: BookingDetails = {
      patientName,
      age,
      gender,
      requirement: getRequirementLabel(requirement),
      serviceArea,
      shiftType: getShiftLabel(shiftType),
      mobileNumber,
      getWhatsAppUpdates
    };

    setIsSuccess(true);
    onBookingCompleted(bookingData);
  };

  const getRequirementLabel = (req: string) => {
    switch (req) {
      case 'elderly_care': return 'Elderly Care';
      case 'post_surgery_nursing': return 'Post-Surgery Nursing';
      case 'newborn_care': return 'Newborn & Mother Care';
      default: return 'General Care';
    }
  };

  const getShiftLabel = (st: string) => {
    switch (st) {
      case '12_hour_day': return '12 Hour Day';
      case '12_hour_night': return '12 Hour Night';
      case '24_hour_livein': return '24 Hour Live-in';
      default: return 'Flexible Shift';
    }
  };

  const calculateProgress = () => {
    if (isSuccess) return 100;
    return Math.round((step / 3) * 100);
  };

  const getStepTitle = () => {
    switch (step) {
      case 1: return 'Patient Details';
      case 2: return 'Location & Time';
      case 3: return 'Secure Contact';
      default: return '';
    }
  };

  if (isSuccess) {
    return (
      <div className="max-w-md mx-auto px-5 py-12 text-center animate-fade-in">
        <div className="w-24 h-24 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm border border-teal-200">
          <CheckCircle className="w-14 h-14 text-teal-700" />
        </div>
        
        <h2 className="text-2xl font-bold text-teal-900 mb-3 tracking-tight">
          Booking Request Received!
        </h2>
        
        <p className="text-slate-600 text-sm leading-relaxed mb-8 max-w-sm mx-auto">
          We've prioritized your request. A designated Care Coordinator will call you at <span className="font-bold text-teal-800">+91 {mobileNumber}</span> inside <span className="font-bold text-teal-800">15 minutes</span> to finalize the customized nurse assignment.
        </p>

        <div className="bg-slate-50 border border-slate-100 p-4 rounded-xl text-left mb-8 text-xs space-y-2 max-w-xs mx-auto">
          <div className="flex justify-between border-b pb-1">
            <span className="text-slate-500">Patient:</span>
            <span className="font-semibold text-slate-800">{patientName} ({age} yrs, {gender})</span>
          </div>
          <div className="flex justify-between border-b pb-1">
            <span className="text-slate-500">Requirement:</span>
            <span className="font-semibold text-slate-800">{getRequirementLabel(requirement)}</span>
          </div>
          <div className="flex justify-between border-b pb-1">
            <span className="text-slate-500">Location Area:</span>
            <span className="font-semibold text-slate-800">{serviceArea}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Shift Preferred:</span>
            <span className="font-semibold text-slate-800">{getShiftLabel(shiftType)}</span>
          </div>
        </div>

        <div className="space-y-3 max-w-xs mx-auto">
          <a 
            href={`https://wa.me/911412234567?text=Hello,%20I%20just%20submitted%20a%20care%20request%20for%20my%20relative%20${encodeURIComponent(patientName)}.%20Can%20we%20connect?`}
            target="_blank"
            rel="noreferrer"
            className="w-full h-14 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-bold text-sm flex items-center justify-center gap-2 shadow-md transition-all"
          >
            <MessageSquare className="w-5 h-5" />
            WhatsApp Us Directly
          </a>
          
          <button 
            onClick={onNavigateHome}
            className="w-full h-14 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-xl font-semibold text-sm transition-all shadow-sm"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto px-5 py-8">
      {/* Progress Indicator */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-2">
          <span className="text-teal-700 text-sm font-semibold">
            Step {step} of 3: {getStepTitle()}
          </span>
          <span className="text-slate-400 text-sm font-medium">
            {calculateProgress()}%
          </span>
        </div>
        <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
          <div 
            className="h-full bg-teal-700 transition-all duration-500 ease-out" 
            style={{ width: `${calculateProgress()}%` }}
          />
        </div>
      </div>

      {validationError && (
        <div className="bg-red-50 border border-red-200 text-red-700 text-xs p-3 rounded-xl mb-6">
          {validationError}
        </div>
      )}

      {/* Form Steps */}
      <div className="bg-white rounded-2xl p-1">
        {step === 1 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Who needs care?</h2>
            
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider ml-1">
                Patient Name
              </label>
              <input 
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                className="w-full h-14 px-4 rounded-xl bg-slate-50 border border-slate-100 focus:bg-white focus:border-teal-500 text-slate-800 placeholder:text-slate-400 transition-all font-medium inline-block align-middle outline-none"
                placeholder="Full name of patient" 
                type="text"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider ml-1">
                  Age
                </label>
                <input 
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  className="w-full h-14 px-4 rounded-xl bg-slate-50 border border-slate-100 focus:bg-white focus:border-teal-500 text-slate-800 placeholder:text-slate-400 transition-all font-medium inline-block align-middle outline-none"
                  placeholder="Years" 
                  type="number"
                  min="1"
                  max="120"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider ml-1">
                  Gender
                </label>
                <select 
                  value={gender}
                  onChange={(e) => setGender(e.target.value as any)}
                  className="w-full h-14 px-4 rounded-xl bg-slate-50 border border-slate-100 focus:bg-white focus:border-teal-500 text-slate-800 transition-all font-medium inline-block align-middle outline-none cursor-pointer"
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            <div className="space-y-3">
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider ml-1">
                Primary Requirement
              </label>

              <div className="grid grid-cols-1 gap-2">
                <button 
                  type="button"
                  onClick={() => setRequirement('elderly_care')}
                  className={`flex items-center gap-4 p-4 rounded-xl border text-left transition-all group ${
                    requirement === 'elderly_care' 
                      ? 'border-teal-700 bg-teal-50/50 text-teal-900 font-semibold shadow-sm' 
                      : 'border-slate-150 hover:border-teal-200 bg-white text-slate-700'
                  }`}
                >
                  <User className={`w-5 h-5 flex-shrink-0 ${requirement === 'elderly_care' ? 'text-teal-700' : 'text-slate-400'}`} />
                  <span className="text-sm">Elderly Care</span>
                </button>

                <button 
                  type="button"
                  onClick={() => setRequirement('post_surgery_nursing')}
                  className={`flex items-center gap-4 p-4 rounded-xl border text-left transition-all group ${
                    requirement === 'post_surgery_nursing' 
                      ? 'border-teal-700 bg-teal-50/50 text-teal-900 font-semibold shadow-sm' 
                      : 'border-slate-150 hover:border-teal-200 bg-white text-slate-700'
                  }`}
                >
                  <Activity className={`w-5 h-5 flex-shrink-0 ${requirement === 'post_surgery_nursing' ? 'text-teal-700' : 'text-slate-400'}`} />
                  <span className="text-sm">Post-Surgery Nursing</span>
                </button>

                <button 
                  type="button"
                  onClick={() => setRequirement('newborn_care')}
                  className={`flex items-center gap-4 p-4 rounded-xl border text-left transition-all group ${
                    requirement === 'newborn_care' 
                      ? 'border-teal-700 bg-teal-50/50 text-teal-900 font-semibold shadow-sm' 
                      : 'border-slate-150 hover:border-teal-200 bg-white text-slate-700'
                  }`}
                >
                  <Baby className={`w-5 h-5 flex-shrink-0 ${requirement === 'newborn_care' ? 'text-teal-700' : 'text-slate-400'}`} />
                  <span className="text-sm">Newborn & Mother Care</span>
                </button>
              </div>
            </div>

            <button 
              type="button" 
              onClick={handleNextStep}
              className="w-full h-14 bg-teal-700 hover:bg-teal-800 text-white rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg active:scale-[0.98] transition-transform mt-8"
            >
              Continue <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Where & For How Long?</h2>

            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider ml-1">
                Service Area (Jaipur)
              </label>
              <select 
                value={serviceArea}
                onChange={(e) => setServiceArea(e.target.value)}
                className="w-full h-14 px-4 rounded-xl bg-slate-50 border border-slate-100 focus:bg-white focus:border-teal-500 text-slate-800 transition-all font-medium inline-block align-middle outline-none cursor-pointer"
              >
                <option value="Vaishali Nagar">Vaishali Nagar</option>
                <option value="Mansarovar">Mansarovar</option>
                <option value="Malviya Nagar">Malviya Nagar</option>
                <option value="Raja Park">Raja Park</option>
                <option value="Bani Park">Bani Park</option>
                <option value="Vidhyadhar Nagar">Vidhyadhar Nagar</option>
                <option value="C-Scheme">C-Scheme</option>
                <option value="Jagatpura">Jagatpura</option>
                <option value="Civil Lines">Civil Lines</option>
              </select>
            </div>

            <div className="space-y-3">
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider ml-1">
                Shift Type
              </label>

              <div className="grid grid-cols-2 gap-3">
                <button 
                  type="button"
                  onClick={() => setShiftType('12_hour_day')}
                  className={`flex flex-col items-center justify-center p-4 rounded-xl border text-center transition-all gap-2 ${
                    shiftType === '12_hour_day' 
                      ? 'border-teal-700 bg-teal-50/50 text-teal-900 font-semibold shadow-sm' 
                      : 'border-slate-150 hover:border-teal-250 bg-white text-slate-600'
                  }`}
                >
                  <Sun className={`w-5 h-5 ${shiftType === '12_hour_day' ? 'text-teal-700' : 'text-slate-400'}`} />
                  <span className="text-xs font-semibold">12 Hour Day</span>
                </button>

                <button 
                  type="button"
                  onClick={() => setShiftType('12_hour_night')}
                  className={`flex flex-col items-center justify-center p-4 rounded-xl border text-center transition-all gap-2 ${
                    shiftType === '12_hour_night' 
                      ? 'border-teal-700 bg-teal-50/50 text-teal-900 font-semibold shadow-sm' 
                      : 'border-slate-150 hover:border-teal-250 bg-white text-slate-600'
                  }`}
                >
                  <Moon className={`w-5 h-5 ${shiftType === '12_hour_night' ? 'text-teal-700' : 'text-slate-400'}`} />
                  <span className="text-xs font-semibold">12 Hour Night</span>
                </button>

                <button 
                  type="button"
                  onClick={() => setShiftType('24_hour_livein')}
                  className={`col-span-2 flex items-center justify-center p-4 rounded-xl border text-center transition-all gap-3 ${
                    shiftType === '24_hour_livein' 
                      ? 'border-teal-700 bg-teal-50/50 text-teal-900 font-semibold shadow-sm' 
                      : 'border-slate-150 hover:border-teal-250 bg-white text-slate-600'
                  }`}
                >
                  <Clock className={`w-5 h-5 ${shiftType === '24_hour_livein' ? 'text-teal-700' : 'text-slate-400'}`} />
                  <span className="text-xs font-semibold">24 Hour Live-in</span>
                </button>
              </div>
            </div>

            <div className="p-4 bg-teal-50/70 border border-teal-100 rounded-xl flex gap-3 text-xs leading-relaxed text-teal-800">
              <Info className="w-4 h-4 text-teal-700 flex-shrink-0 mt-0.5" />
              <p>
                All care providers in our Jaipur network undergo continuous supervision and check-ins by clinical supervisor registered nurses.
              </p>
            </div>

            <div className="flex gap-3 mt-8">
              <button 
                type="button"
                onClick={handleBackStep}
                className="w-14 h-14 flex items-center justify-center bg-slate-100 hover:bg-slate-250 text-slate-800 rounded-xl transition-colors shrink-0"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              
              <button 
                type="button"
                onClick={handleNextStep}
                className="flex-1 h-14 bg-teal-700 hover:bg-teal-800 text-white rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg active:scale-[0.98] transition-transform"
              >
                Continue <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="relative w-full h-44 rounded-2xl overflow-hidden relative shadow-sm border mb-4">
              <img 
                className="w-full h-full object-cover pointer-events-none select-none" 
                referrerPolicy="no-referrer"
                alt="Smiling Indian caregiver in a teal medical scrub uniform helping an elder patient in a modern home." 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAV_48oGUthUIXsOxtkvX0GgnccfZYP-mhvpd7ljjQqJcyc-7O0bEmudHq7R8bgewV0RJwyiNgAB0TeIVvBSY9bppyrIHXzuS6bN6qZQ89BzhwRWBZ4x1I9j21krVHl3FubZcsQspZOopO-L_o_VH2wi-kuIWjQKtNGv5fvBSm5AxGtACR0PYagK3LYTs9Vm787w7DHQPUcQivIQdIGsoU4hGeUOn-LKFayVHgAYMf-q7QkjjnRTKEafVgbB9k_wJZtYpZ9bfhDA_g"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
              <div className="absolute bottom-4 left-4 text-white">
                <span className="inline-block bg-teal-500 text-xs font-bold px-2 py-0.5 rounded mb-1">Premium Healthcare</span>
                <p className="text-xs opacity-90">Warmth, expertise and hospital standards at your hand</p>
              </div>
            </div>

            <div className="space-y-1">
              <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Almost there!</h2>
              <p className="text-xs text-slate-500 font-medium">We will reach out to organize your caregiver profile match.</p>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider ml-1">
                Your Mobile Number
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-bold text-slate-400 select-none">
                  +91
                </span>
                <input 
                  value={mobileNumber}
                  onChange={(e) => setMobileNumber(e.target.value.replace(/\D/g, '').substring(0, 10))}
                  className="w-full h-14 pl-14 pr-4 rounded-xl bg-slate-50 border border-slate-100 focus:bg-white focus:border-teal-500 text-slate-800 placeholder:text-slate-400 transition-all font-bold inline-block align-middle outline-none tracking-wider font-mono text-base"
                  placeholder="98765 43210" 
                  type="tel"
                  maxLength={10}
                />
              </div>
            </div>

            {/* WhatsApp updates switcher */}
            <div className="flex items-center justify-between p-4 bg-teal-50/30 border border-teal-100/50 rounded-xl gap-4">
              <div className="flex gap-3">
                <MessageSquare className="w-5 h-5 text-emerald-500 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-sm font-bold text-slate-800">WhatsApp Profiles Dispatch</p>
                  <p className="text-xs text-slate-500">Instantly receive selected caretaker CV profiles on WhatsApp</p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer select-none">
                <input 
                  type="checkbox" 
                  checked={getWhatsAppUpdates}
                  onChange={(e) => setGetWhatsAppUpdates(e.target.checked)}
                  className="sr-only peer" 
                />
                <div className="w-11 h-6 bg-slate-200 rounded-full peer peer-focus:ring-2 peer-focus:ring-teal-300 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-teal-700"></div>
              </label>
            </div>

            <div className="flex gap-3 mt-8">
              <button 
                type="button"
                onClick={handleBackStep}
                className="w-14 h-14 flex items-center justify-center bg-slate-100 hover:bg-slate-250 text-slate-800 rounded-xl transition-colors shrink-0"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              
              <button 
                type="submit"
                className="flex-1 h-14 bg-teal-700 hover:bg-teal-800 text-white rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg active:scale-[0.98] transition-transform"
              >
                Confirm Booking
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
