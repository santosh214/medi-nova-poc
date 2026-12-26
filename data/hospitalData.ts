export type ServiceName =
  | "Bone & Joint Rehabilitation"
  | "Obesity Treatment"
  | "Spa Treatment"
  | "Yoga Therapy"
  | "Naturopathy Treatment"
  | "Chinese Treatment";

export interface HospitalService {
  name: ServiceName;
  description: string;
  image: string;
}

export interface Facility {
  name: string;
  image: string;
}

export const hospitalInfo = {
  name: "The Medinova Retreat",
  location: "Ew-85, Scheme No. 94 E, Bengali Square, PNB Bank Service Road, Indore, Madhya Pradesh",
  phone: "+91 98267 09696",
  phoneLink: "+919826709696",
  additionalPhones: [
    { label: "0731-4061555", link: "+917314061555" },
    { label: "9826095940", link: "+919826095940" },
  ],
  email: "druchoudhary1@gmail.com",
  facebook: "https://www.facebook.com/TheMedinovaRetreat/",
  instagram: "https://instagram.com/medinova_retreat",
  whatsapp: "https://wa.me/919826709696",
  youtube: "https://www.youtube.com/@themedinovaretreatindore7747",
};

export const services: HospitalService[] = [
  {
    name: "Bone & Joint Rehabilitation",
    description: "Integrated care and rehabilitation for bone and joint health.",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Obesity Treatment",
    description: "A holistic approach to wellbeing, including the Medi Slim programme.",
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Spa Treatment",
    description: "Restorative spa experiences as part of a broader wellness approach.",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Yoga Therapy",
    description: "A mindful practice that brings movement, breath and balance together.",
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Naturopathy Treatment",
    description: "A natural therapy option within Medinova’s integrated care offering.",
    image: "https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Chinese Treatment",
    description: "Traditional Chinese treatment offered as part of the retreat’s therapies.",
    image: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=900&q=85",
  },
];

export const facilities: Facility[] = [
  {
    name: "Ayurvedic Therapies & Spa",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Snehan",
    image: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Pizhichil",
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Netra Purana",
    image: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Abhyangam",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Arom Therapy",
    image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=900&q=85",
  },
];

export const profile = {
  introduction:
    "Health is not the absence of disease but the total state of wellbeing — social, physical and mental. Medinova is a world-class centre that offers alternative healing techniques. A panel of trained doctors brings its cumulative knowledge to service. The uniqueness of the centre lies in its all-around scientific and holistic approach to health and reverence for all life forms.",
  history:
    "Medinova was established in 1997 in Indore with an aim to provide integrated healthcare treatment and rehabilitation to chronically ill patients through a multidisciplinary approach, providing different therapies under one roof. Medinova sees healthcare as a service-oriented endeavour that needs constant upgradation. Its ultramodern setup is evident in every facet of The Medinova Retreat.",
  welcome:
    "The Medinova Retreat is a trusted name in the treatment and rehabilitation of bones and joints.",
  facilitiesPhilosophy:
    "A philosophy of life, not a religion, embracing the evolution of consciousness, both human and divine. Concept Therapy teaches that a human being is a composite personality: body, mind and soul. The whole being — body, mind and soul — must be considered to understand how each affects health and disease.",
  whatsNew:
    "Health is not the absence of disease but the total state of wellbeing — social, physical and mental. Medinova is a world-class centre offering alternative healing techniques.",
};

export const conditions = [
  "Arthritis",
  "Joint pain",
  "Backache",
  "Cervical and lumbar spondylitis",
  "Rheumatism",
  "Autoimmune disorders",
  "GI diseases",
  "Paralysis",
  "Ankylosing spondylitis",
  "Gout",
  "Sciatica",
  "Hemiplegia",
  "Nervous disorders",
  "Vitiligo",
  "Dermatitis",
  "Migraine",
  "Sinusitis",
  "Amoebiasis",
  "Hyperacidity",
  "Diabetes",
  "Depression",
  "Anxiety",
  "IBS",
  "Chronic skin disease and eczema",
  "Myopia",
  "Bronchial asthma",
  "Abdominal disorders",
  "Hepatitis",
  "Menstrual disorders",
  "High blood pressure",
  "High uric acid",
  "High cholesterol",
  "Eosinophilia",
  "Calcaneal spur",
  "Insomnia",
  "Anxiety neurosis",
  "Allergic rhinitis",
  "Anaemia",
  "Hypothyroidism",
  "Hypotension",
  "Hiatus hernia",
  "Refractive error",
  "Sleep apnoea",
  "Stable heart cases",
  "Obesity",
];

export const videos = [
  { id: "CdU0LyIZKUQ", title: "Medinova video 1" },
  { id: "l7kKRJgIBPE", title: "Medinova video 2" },
  { id: "gplk33WeIV4", title: "Medinova video 3" },
  { id: "chr2k_jLio8", title: "Medinova video 4" },
];

export const websiteLinks = {
  about: "https://medinova.in/about.html",
  services: "https://medinova.in/services.html",
  testimonials: "https://medinova.in/testimonials.html",
};
