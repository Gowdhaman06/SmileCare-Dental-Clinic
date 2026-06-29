import { Doctor, Service, Review, GalleryItem, FAQItem } from '../types';

export const doctorsData: Doctor[] = [
  {
    id: 'doc-1',
    name: 'Dr. Marcus Vance, DDS',
    specialty: 'Chief Cosmetic Dentist',
    qualification: 'Harvard School of Dental Medicine (DDS), Fellowship in Esthetic Dentistry',
    experience: 15,
    bio: 'Dr. Marcus Vance specializes in creating beautiful, healthy smiles through advanced cosmetic procedures. With over 15 years of clinical practice, he is passionate about combining clinical precision with an artistic eye to deliver life-changing smile makeovers.',
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
    languages: ['English', 'Spanish']
  },
  {
    id: 'doc-2',
    name: 'Dr. Sarah Lin, DMD, MS',
    specialty: 'Lead Orthodontist',
    qualification: 'UPenn Dental Medicine, Master of Science in Orthodontics & Dentofacial Orthopedics',
    experience: 12,
    bio: 'Dr. Sarah Lin is committed to providing personalized orthodontic care for children, teens, and adults. She is a certified Invisalign Elite provider and specializes in digital bracket systems, functional appliances, and advanced alignment techniques.',
    image: 'https://images.unsplash.com/photo-1594824813573-246434de83fb?auto=format&fit=crop&w=600&q=80',
    languages: ['English', 'Mandarin']
  },
  {
    id: 'doc-3',
    name: 'Dr. Jonathan Reynolds, DDS',
    specialty: 'Oral Surgeon & Implantologist',
    qualification: 'Columbia University College of Dental Medicine, Residency in Oral and Maxillofacial Surgery',
    experience: 18,
    bio: 'Dr. Reynolds is a board-certified oral and maxillofacial surgeon specializing in full-arch dental implants, complex bone grafting, wisdom teeth extractions, and facial reconstructive surgery in a safe and comfortable environment.',
    image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=600&q=80',
    languages: ['English']
  },
  {
    id: 'doc-4',
    name: 'Dr. Elena Rostova, DMD',
    specialty: 'Pediatric & Family Dentist',
    qualification: 'Boston University Henry M. Goldman School of Dental Medicine',
    experience: 8,
    bio: 'Dr. Elena Rostova makes dental visits a fun and positive experience for young patients. She focuses on preventative care, early developmental checks, and uses gentle techniques to ease child anxiety during dental cleanings and treatments.',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80',
    languages: ['English', 'Russian']
  }
];

export const servicesData: Service[] = [
  {
    id: 'svc-general',
    name: 'General Dentistry',
    description: 'Comprehensive dental examinations, advanced digital X-rays, professional hygiene cleanings, composite fillings, and preventative treatments designed to maintain optimal oral health.',
    duration: '45 - 60 min',
    priceRange: '$120 - $250',
    image: 'https://images.unsplash.com/photo-1579684389782-64d84b5e905d?auto=format&fit=crop&w=800&q=80',
    iconName: 'GiToothbrush'
  },
  {
    id: 'svc-cosmetic',
    name: 'Cosmetic Dentistry',
    description: 'Transform your smile with custom porcelain veneers, dental bonding, and full smile design procedures tailored to enhance alignment, shape, color, and facial symmetry.',
    duration: '1.5 - 3 hours',
    priceRange: '$800 - $2,500',
    image: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=800&q=80',
    iconName: 'GiTooth'
  },
  {
    id: 'svc-implants',
    name: 'Dental Implants',
    description: 'Permanent, natural-looking tooth replacements using premium titanium implants and customized porcelain crowns. Restores complete bite function, bone health, and smile aesthetics.',
    duration: '2 - 3 hours (surgery)',
    priceRange: '$1,500 - $4,500',
    image: 'https://images.unsplash.com/photo-1468495244123-6c6c332eeece?auto=format&fit=crop&w=800&q=80',
    iconName: 'GiImplants'
  },
  {
    id: 'svc-whitening',
    name: 'Teeth Whitening',
    description: 'In-office professional laser teeth whitening providing up to 8 shades of brightening in a single visit, complemented by take-home maintenance custom trays.',
    duration: '60 min',
    priceRange: '$299 - $599',
    image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=800&q=80',
    iconName: 'GiShinyApple'
  },
  {
    id: 'svc-orthodontics',
    name: 'Orthodontics',
    description: 'Innovative teeth straightening options including Invisalign clear aligners, traditional ceramic braces, and modern self-ligating brackets for both adults and teens.',
    duration: '30 - 45 min (sessions)',
    priceRange: '$3,500 - $6,500',
    image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=800&q=80',
    iconName: 'GiBraces'
  },
  {
    id: 'svc-rootcanal',
    name: 'Root Canal Therapy',
    description: 'Gentle, state-of-the-art endodontic treatment to save infected or deeply decayed teeth, relieve acute pain, and protect the tooth structure with custom crowns.',
    duration: '60 - 90 min',
    priceRange: '$700 - $1,300',
    image: 'https://images.unsplash.com/photo-1579684288025-78e5f6e3c358?auto=format&fit=crop&w=800&q=80',
    iconName: 'GiSyringe'
  },
  {
    id: 'svc-pediatric',
    name: 'Pediatric Dentistry',
    description: 'Caring, stress-free dental services specifically designed for kids. Includes dental sealants, fluoride treatments, early growth checks, and dental education.',
    duration: '30 - 45 min',
    priceRange: '$90 - $180',
    image: 'https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&w=800&q=80',
    iconName: 'GiTeddyBear'
  },
  {
    id: 'svc-surgery',
    name: 'Oral Surgery & Extractions',
    description: 'Expert surgical solutions including safe wisdom tooth removal, tooth extractions, and bone grafting under comfortable local anesthesia or twilight sedation.',
    duration: '45 - 90 min',
    priceRange: '$200 - $900',
    image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=800&q=80',
    iconName: 'GiScalpel'
  }
];

export const reviewsData: Review[] = [
  {
    id: 'rev-1',
    patient: 'Eleanor Sterling',
    treatment: 'Porcelain Veneers & Smile Makeover',
    rating: 5,
    review: 'Dr. Vance and the team completely transformed my smile! The process was painless, highly detailed, and the result is incredibly natural. I finally have the confidence to smile in pictures. The clinic is absolutely premium!',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
    visitDate: '2026-05-14'
  },
  {
    id: 'rev-2',
    patient: 'Michael Chen',
    treatment: 'Dental Implants',
    rating: 5,
    review: 'I was extremely nervous about getting dental implants, but Dr. Reynolds explained every step and put me at complete ease. The technology they use is top-notch, and the healing was faster than I expected. Best dental office ever.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    visitDate: '2026-06-02'
  },
  {
    id: 'rev-3',
    patient: 'Jessica Taylor',
    treatment: 'Invisalign Treatment',
    rating: 5,
    review: 'Dr. Lin is an absolute gem. I went in for adult alignment using Invisalign and the results are stunning. The custom plan was easy to follow, and the appointments were always prompt and professional. Highly recommended!',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
    visitDate: '2026-04-20'
  },
  {
    id: 'rev-4',
    patient: 'Robert Harrison',
    treatment: 'Teeth Whitening',
    rating: 5,
    review: 'Fast, efficient, and outstanding results. I did the in-office whitening and was amazed at how many shades lighter my teeth became in just one hour. Very little sensitivity. Will definitely return for regular checkups!',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    visitDate: '2026-06-18'
  }
];

export const galleryData: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Laser Teeth Whitening Case #104',
    category: 'Teeth Whitening',
    beforeImage: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=600&q=80',
    afterImage: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=600&q=80',
    description: 'Patient received 60-minute laser whitening treatment, removing severe coffee stains and achieving 7 shades improvement.'
  },
  {
    id: 'gal-2',
    title: 'Porcelain Veneers Case #72',
    category: 'Veneers',
    beforeImage: 'https://images.unsplash.com/photo-1579684389782-64d84b5e905d?auto=format&fit=crop&w=600&q=80',
    afterImage: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=600&q=80',
    description: 'Correction of microdontia and minor crowding using 6 custom-fabricated E-Max porcelain veneers on upper arch.'
  },
  {
    id: 'gal-3',
    title: 'Invisalign Clear Aligners Case #158',
    category: 'Braces',
    beforeImage: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=600&q=80',
    afterImage: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=600&q=80',
    description: 'Resolution of moderate spacing and open bite issues over a 14-month custom Invisalign treatment.'
  },
  {
    id: 'gal-4',
    title: 'Full Arch Dental Implants Case #94',
    category: 'Implants',
    beforeImage: 'https://images.unsplash.com/photo-1468495244123-6c6c332eeece?auto=format&fit=crop&w=600&q=80',
    afterImage: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=600&q=80',
    description: 'Restoration of missing posterior teeth using premium Straumann implants and custom zirconia crowns.'
  },
  {
    id: 'gal-5',
    title: 'Smile Makeover Case #118',
    category: 'Smile Makeover',
    beforeImage: 'https://images.unsplash.com/photo-1579684389782-64d84b5e905d?auto=format&fit=crop&w=600&q=80',
    afterImage: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=600&q=80',
    description: 'Complete restorative makeover involving laser gingival contouring, E-Max crowns, and whitening.'
  }
];

export const faqData: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'Do I need to book an appointment, or can I walk in?',
    answer: 'While we highly recommend booking an appointment in advance to secure your preferred date and time, we do accept walk-ins for dental emergencies. For regular checkups and cleanings, booking online or calling our front desk ensures minimal waiting time.'
  },
  {
    id: 'faq-2',
    question: 'Is emergency dental treatment available?',
    answer: 'Yes. We offer same-day emergency dental appointments for severe pain, tooth fractures, dental abscesses, and knocked-out teeth. Please call our dedicated emergency line or use the floating emergency button on our website for instant support.'
  },
  {
    id: 'faq-3',
    question: 'What types of dental insurance do you accept?',
    answer: 'We accept most major PPO dental insurance plans (including Delta Dental, Aetna, Cigna, MetLife, and United Healthcare). Our administrative team handles the claim submission process for you. Please contact our office to verify your specific coverage details.'
  },
  {
    id: 'faq-4',
    question: 'What financing and payment options do you support?',
    answer: 'We accept cash, all major credit cards, and Apple Pay. For larger treatments (like dental implants or orthodontics), we partner with CareCredit to offer interest-free monthly installment plans. We also provide a 5% discount for full payments made in cash.'
  },
  {
    id: 'faq-5',
    question: 'How long does in-office teeth whitening take and is it safe?',
    answer: 'Our professional laser whitening treatment takes approximately 60 minutes. It is 100% safe, clinically tested, and monitored by our cosmetic dentist. We apply a protective gel to your gums to prevent irritation and minimize post-treatment sensitivity.'
  }
];
