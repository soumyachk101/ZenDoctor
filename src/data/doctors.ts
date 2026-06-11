export interface Doctor {
  id: string
  slug: string
  name: string
  qualifications: string
  specialty: string
  treatmentType: 'Allopathy' | 'Homoeopathy' | 'Ayurvedic'
  experienceYears: number
  city: string
  clinicName: string
  clinicAddress: string
  consultationFee: number
  timings: string
  availableDays: string[]
  availableToday: boolean
  verified: boolean
  languages: string[]
  image: string
  bio: string
}

export const doctors: Doctor[] = [
  {
    id: "doc-1",
    slug: "dr-sourav-banerjee",
    name: "Dr. Sourav Banerjee",
    qualifications: "MD, DM (Cardiology), FACC",
    specialty: "Cardiology",
    treatmentType: "Allopathy",
    experienceYears: 18,
    city: "Kolkata",
    clinicName: "Heart Care Clinic",
    clinicAddress: "12/A, Gariahat Road, Ballygunge, Kolkata - 700019",
    consultationFee: 700,
    timings: "5:00 PM - 8:00 PM",
    availableDays: ["Monday", "Wednesday", "Friday"],
    availableToday: true,
    verified: true,
    languages: ["Bengali", "English", "Hindi"],
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400",
    bio: "Dr. Sourav Banerjee is a highly distinguished cardiologist in Kolkata with nearly two decades of clinical experience. He specializes in interventional cardiology, heart failure management, and preventive cardiac care."
  },
  {
    id: "doc-2",
    slug: "dr-ananya-sen",
    name: "Dr. Ananya Sen",
    qualifications: "MBBS, MD (Dermatology)",
    specialty: "Dermatology",
    treatmentType: "Allopathy",
    experienceYears: 12,
    city: "Kolkata",
    clinicName: "Skin & Aesthetic Studio",
    clinicAddress: "45, Salt Lake Sector 1, Block B, Kolkata - 700064",
    consultationFee: 600,
    timings: "11:00 AM - 2:00 PM",
    availableDays: ["Tuesday", "Thursday", "Saturday"],
    availableToday: false,
    verified: true,
    languages: ["Bengali", "English"],
    image: "https://images.unsplash.com/photo-1594824813573-246434de83fb?auto=format&fit=crop&q=80&w=400",
    bio: "Dr. Ananya Sen is an expert dermatologist and trichologist specializing in clinical dermatology, acne therapy, anti-aging solutions, and laser hair treatments."
  },
  {
    id: "doc-3",
    slug: "dr-ranjit-ghosh",
    name: "Dr. Ranjit Ghosh",
    qualifications: "BHMS (Calcutta University), MD (Homoeopathy)",
    specialty: "Homeopathic Consultant",
    treatmentType: "Homoeopathy",
    experienceYears: 22,
    city: "Howrah",
    clinicName: "Niramoy Homeo Chamber",
    clinicAddress: "108, Netaji Subhas Road, Kadamtala, Howrah - 711101",
    consultationFee: 300,
    timings: "10:00 AM - 1:00 PM, 6:00 PM - 8:00 PM",
    availableDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    availableToday: true,
    verified: true,
    languages: ["Bengali", "Hindi"],
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=400",
    bio: "Dr. Ranjit Ghosh is one of the most trusted Homeopathic doctors in Howrah. He provides classical, side-effect-free homeopathic remedies for chronic skin disorders, respiratory issues, and joint pains."
  },
  {
    id: "doc-4",
    slug: "dr-priya-sharma",
    name: "Dr. Priya Sharma",
    qualifications: "BAMS (Ayurvedacharya), MD (Ayurveda)",
    specialty: "Ayurvedic Consultant",
    treatmentType: "Ayurvedic",
    experienceYears: 14,
    city: "Siliguri",
    clinicName: "Ayush Panchakarma Kendra",
    clinicAddress: "Hill Cart Road, near Sevoke More, Siliguri - 734001",
    consultationFee: 400,
    timings: "4:00 PM - 7:00 PM",
    availableDays: ["Monday", "Wednesday", "Saturday"],
    availableToday: true,
    verified: true,
    languages: ["English", "Hindi", "Nepali"],
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400",
    bio: "Dr. Priya Sharma is dedicated to restoring wellness through traditional Ayurvedic principles, customized diet plans, and rejuvenating Panchakarma detox treatments."
  },
  {
    id: "doc-5",
    slug: "dr-amit-chatterjee",
    name: "Dr. Amit Chatterjee",
    qualifications: "MBBS, MD (Pediatrics)",
    specialty: "Pediatrics",
    treatmentType: "Allopathy",
    experienceYears: 16,
    city: "Durgapur",
    clinicName: "Child Health Care Centre",
    clinicAddress: "B-22, Junction Mall Road, Durgapur - 713216",
    consultationFee: 500,
    timings: "9:00 AM - 12:00 PM",
    availableDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    availableToday: true,
    verified: true,
    languages: ["Bengali", "English", "Hindi"],
    image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=400",
    bio: "Dr. Amit Chatterjee is an affectionate and highly knowledgeable pediatrician in Durgapur, providing routine vaccinations, growth monitoring, and comprehensive care for infants, kids, and adolescents."
  },
  {
    id: "doc-6",
    slug: "dr-subrata-das",
    name: "Dr. Subrata Das",
    qualifications: "MBBS, MS (Orthopedics), MCh",
    specialty: "Orthopedics",
    treatmentType: "Allopathy",
    experienceYears: 20,
    city: "Asansol",
    clinicName: "Bone & Joint Care Clinic",
    clinicAddress: "GT Road, near Hutton Road Crossing, Asansol - 713301",
    consultationFee: 500,
    timings: "5:00 PM - 7:30 PM",
    availableDays: ["Tuesday", "Friday", "Sunday"],
    availableToday: false,
    verified: true,
    languages: ["Bengali", "English"],
    image: "https://images.unsplash.com/photo-1637059824899-a441006a6875?auto=format&fit=crop&q=80&w=400",
    bio: "Dr. Subrata Das specializes in joint replacement surgery, arthroscopy, and complex fracture management. He has successfully operated on thousands of patients across West Bengal."
  },
  {
    id: "doc-7",
    slug: "dr-payel-roy",
    name: "Dr. Payel Roy",
    qualifications: "MBBS, MD, DNB (Obstetrics & Gynecology)",
    specialty: "Gynecology",
    treatmentType: "Allopathy",
    experienceYears: 10,
    city: "Kolkata",
    clinicName: "Matrika Women Care",
    clinicAddress: "88, Rashbehari Avenue, Kolkata - 700026",
    consultationFee: 650,
    timings: "3:00 PM - 6:00 PM",
    availableDays: ["Monday", "Thursday", "Saturday"],
    availableToday: true,
    verified: true,
    languages: ["Bengali", "English", "Hindi"],
    image: "https://images.unsplash.com/photo-1591604021695-0c69b7c05981?auto=format&fit=crop&q=80&w=400",
    bio: "Dr. Payel Roy is a dedicated gynecologist and obstetrician focused on high-risk pregnancy care, infertility consultation, and minimally invasive laparoscopic gynecological surgeries."
  },
  {
    id: "doc-8",
    slug: "dr-koushik-mukherjee",
    name: "Dr. Koushik Mukherjee",
    qualifications: "MBBS, MD (General Medicine)",
    specialty: "General Physician",
    treatmentType: "Allopathy",
    experienceYears: 15,
    city: "Howrah",
    clinicName: "Wellness Clinic",
    clinicAddress: "22, Salkia School Road, Howrah - 711106",
    consultationFee: 400,
    timings: "6:00 PM - 9:00 PM",
    availableDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    availableToday: true,
    verified: true,
    languages: ["Bengali", "English", "Hindi"],
    image: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=400",
    bio: "Dr. Koushik Mukherjee is a popular general physician in Howrah who handles diabetes management, hypertension control, fever panels, and lifestyle counseling."
  },
  {
    id: "doc-9",
    slug: "dr-sukomal-naskar",
    name: "Dr. Sukomal Naskar",
    qualifications: "BHMS (Homoeopathic Medical College & Hospital)",
    specialty: "Homeopathic Consultant",
    treatmentType: "Homoeopathy",
    experienceYears: 8,
    city: "Kolkata",
    clinicName: "Homoeo Cure Chamber",
    clinicAddress: "3, Jadavpur Central Road, Kolkata - 700032",
    consultationFee: 250,
    timings: "4:00 PM - 7:00 PM",
    availableDays: ["Wednesday", "Saturday", "Sunday"],
    availableToday: false,
    verified: false,
    languages: ["Bengali", "English"],
    image: "https://images.unsplash.com/photo-1622902047079-659e6a8270ed?auto=format&fit=crop&q=80&w=400",
    bio: "Dr. Sukomal Naskar offers holistic homeopathic remedies tailored to individual constitutions, with high success in treating allergies, sinusitis, and migraine."
  }
];
