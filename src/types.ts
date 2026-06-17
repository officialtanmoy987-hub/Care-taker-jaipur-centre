export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  startingPrice: string;
  category?: 'nursing' | 'elderly' | 'specialist' | 'other';
}

export interface Review {
  id: string;
  name: string;
  role?: string;
  rating: number;
  text: string;
  date?: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  experience: string;
  verified: boolean;
  image: string;
}

export interface BookingDetails {
  patientName: string;
  age: string;
  gender: 'Male' | 'Female' | 'Other' | '';
  requirement: string;
  serviceArea: string;
  shiftType: string;
  mobileNumber: string;
  getWhatsAppUpdates: boolean;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}
