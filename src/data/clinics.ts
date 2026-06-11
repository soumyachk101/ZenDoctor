export interface Clinic {
  id: string
  slug: string
  name: string
  address: string
  city: string
  specialties: string[]
  doctorCount: number
  description: string
  image: string
}

export const clinics: Clinic[] = [
  {
    id: "clinic-1",
    slug: "heart-care-clinic",
    name: "Heart Care Clinic",
    address: "12/A, Gariahat Road, Ballygunge, Kolkata - 700019",
    city: "Kolkata",
    specialties: ["Cardiology", "General Physician"],
    doctorCount: 4,
    description: "A state-of-the-art cardiology and cardiac wellness clinic located in the heart of South Kolkata, providing ECG, Echocardiogram, and consulting.",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: "clinic-2",
    slug: "skin-aesthetic-studio",
    name: "Skin & Aesthetic Studio",
    address: "45, Salt Lake Sector 1, Block B, Kolkata - 700064",
    city: "Kolkata",
    specialties: ["Dermatology", "Plastic Surgery"],
    doctorCount: 3,
    description: "Premium skin, hair, and aesthetic treatment facility. Highly advanced equipment for laser, acne, and anti-aging treatments.",
    image: "https://images.unsplash.com/photo-1527689368864-3a821dbccc34?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: "clinic-3",
    slug: "niramoy-homeo-chamber",
    name: "Niramoy Homeo Chamber",
    address: "108, Netaji Subhas Road, Kadamtala, Howrah - 711101",
    city: "Howrah",
    specialties: ["Homeopathic Consultant"],
    doctorCount: 2,
    description: "Classic homeopathy chamber specializing in natural and constitutional healing for complex diseases.",
    image: "https://images.unsplash.com/photo-1584515934449-634840d05501?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: "clinic-4",
    slug: "ayush-panchakarma-kendra",
    name: "Ayush Panchakarma Kendra",
    address: "Hill Cart Road, near Sevoke More, Siliguri - 734001",
    city: "Siliguri",
    specialties: ["Ayurvedic Consultant"],
    doctorCount: 2,
    description: "Traditional Ayurvedic medicine, consultation, Panchakarma detoxification, and stress management clinic in North Bengal.",
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: "clinic-5",
    slug: "child-health-care-centre",
    name: "Child Health Care Centre",
    address: "B-22, Junction Mall Road, Durgapur - 713216",
    city: "Durgapur",
    specialties: ["Pediatrics", "Neonatology"],
    doctorCount: 3,
    description: "Dedicated child clinic offering pediatric consultations, vaccination services, and infant nutrition counseling.",
    image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: "clinic-6",
    slug: "bone-joint-care-clinic",
    name: "Bone & Joint Care Clinic",
    address: "GT Road, near Hutton Road Crossing, Asansol - 713301",
    city: "Asansol",
    specialties: ["Orthopedics", "Physiotherapy"],
    doctorCount: 3,
    description: "Premier clinic for orthopedic care, bone density checking, fracture setups, and senior physiotherapy consultation.",
    image: "https://images.unsplash.com/photo-1486825586573-7131f7991bdd?auto=format&fit=crop&q=80&w=400"
  }
];
