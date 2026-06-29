export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  qualification: string;
  experience: number;
  bio: string;
  image: string;
  languages: string[];
}

export interface Service {
  id: string;
  name: string;
  description: string;
  duration: string;
  priceRange?: string;
  image: string;
  iconName: string;
}

export interface Review {
  id: string;
  patient: string;
  treatment: string;
  rating: number;
  review: string;
  image: string;
  visitDate: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Teeth Whitening' | 'Veneers' | 'Braces' | 'Implants' | 'Smile Makeover' | 'Root Canal';
  beforeImage: string;
  afterImage: string;
  description?: string;
}

export interface Appointment {
  id: string;
  patientName: string;
  email: string;
  phone: string;
  doctorId: string;
  treatment: string;
  appointmentDate: string; // YYYY-MM-DD
  appointmentTime: string; // HH:MM
  notes?: string;
  status: 'pending' | 'confirmed' | 'cancelled';
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}
