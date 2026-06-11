export interface Specialty {
  id: string
  name: string
  iconName: "Heart" | "Sparkles" | "Stethoscope" | "Baby" | "Bone" | "Dna" | "Leaf" | "Pill"
  description: string
  doctorCount: number
}

export const specialties: Specialty[] = [
  {
    id: "spec-1",
    name: "Cardiology",
    iconName: "Heart",
    description: "Heart diseases, chest pains, hypertension, heart attacks, blockages",
    doctorCount: 4
  },
  {
    id: "spec-2",
    name: "Dermatology",
    iconName: "Sparkles",
    description: "Skin conditions, acne, hair fall, allergies, cosmetic surgeries",
    doctorCount: 6
  },
  {
    id: "spec-3",
    name: "General Physician",
    iconName: "Stethoscope",
    description: "Fever, cold, blood pressure, diabetes, general consultations",
    doctorCount: 15
  },
  {
    id: "spec-4",
    name: "Pediatrics",
    iconName: "Baby",
    description: "Child health, growth monitoring, infant vaccination, fever in kids",
    doctorCount: 8
  },
  {
    id: "spec-5",
    name: "Orthopedics",
    iconName: "Bone",
    description: "Bone fractures, joint pains, back ache, ligament injuries",
    doctorCount: 5
  },
  {
    id: "spec-6",
    name: "Gynecology",
    iconName: "Dna",
    description: "Pregnancy, periods, women health, PCOS, maternal checkups",
    doctorCount: 7
  },
  {
    id: "spec-7",
    name: "Ayurvedic Consultant",
    iconName: "Leaf",
    description: "Natural wellness, chronic conditions, Panchakarma, herbal remedies",
    doctorCount: 4
  },
  {
    id: "spec-8",
    name: "Homeopathic Consultant",
    iconName: "Pill",
    description: "Classical homoeopathy, constitutional remedies, side-effect free healing",
    doctorCount: 6
  }
];
