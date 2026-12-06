import { z } from "zod";
import { CenterLocationSchema, type CenterLocation } from "@/lib/ksg/schemas";

export const SeedCenterSchema = CenterLocationSchema.extend({
  aliases: z.array(z.string().min(1)).optional(),
  landline: z.string().min(6).optional(),
  whatsapp: z.string().min(10).optional(),
  altPhone: z.string().min(10).optional(),
  counselingHours: z.string().min(1),
  upcomingBatchDate: z.string().min(1),
  medium: z.string().min(1),
  feeNotes: z.string().min(1),
});

export type SeedCenter = z.infer<typeof SeedCenterSchema>;

const RAW_SEED_CENTERS: SeedCenter[] = [
  {
    id: "delhi-orn",
    aliases: ["delhi-rajendra-nagar"],
    city: "New Delhi",
    region: "Delhi NCR",
    branchName: "Old Rajender Nagar (Flagship)",
    address: "20B, First Floor Old Rajender Nagar, Bada Bazaar Road, New Delhi 110060",
    phone: "9811293743",
    landline: "01145170303",
    whatsapp: "9654376543",
    timings: "Mon–Sat · 08:30 AM – 07:30 PM",
    counselingHours: "Mon–Sat · 09:30 AM – 06:30 PM (In-person & Phone)",
    upcomingBatchDate: "15 Jan 2027",
    medium: "English & Hindi (Bilingual Batches)",
    feeNotes:
      "GSFC Offline ₹1,57,000; 2-stage and 3-stage EMI installment plans available with scholarship test waivers up to 30%.",
    programsOffered: ["GS Foundation (GSFC)", "AFC", "PMP", "AWSDP+", "PTS & MTS"],
    isFlagship: true,
  },
  {
    id: "delhi-mukherjee",
    city: "New Delhi",
    region: "Delhi NCR",
    branchName: "Mukherjee Nagar (Hudson Lane)",
    address:
      "G-17, 3rd Floor, Hudson Lane, Vijay Nagar Chowk, Near GTB Nagar Metro Station, New Delhi 110009",
    phone: "9717380832",
    altPhone: "8860588805",
    landline: "01145552607",
    timings: "Mon–Sat · 09:00 AM – 07:00 PM",
    counselingHours: "Mon–Sat · 09:30 AM – 06:30 PM",
    upcomingBatchDate: "20 Jan 2027",
    medium: "Hindi & English Medium",
    feeNotes:
      "GSFC ₹1,57,000 offline / ₹1,00,000 online weekend; flexible 2-3 monthly installment options on registration.",
    programsOffered: ["GS Foundation (English & Hindi)", "NEEV NCERT", "AWSDP+", "Test Series"],
    isFlagship: true,
  },
  {
    id: "bhopal",
    city: "Bhopal",
    region: "North & Central",
    branchName: "MP Nagar Zone II",
    address: "Plot No. 48, 1st & 2nd Floor, Behind Sargam Talkies, Zone 2, M.P. Nagar, Bhopal 462011",
    phone: "7509975361",
    landline: "07554077441",
    timings: "Mon–Sat · 09:00 AM – 06:30 PM",
    counselingHours: "Mon–Sat · 10:00 AM – 06:00 PM",
    upcomingBatchDate: "25 Jan 2027",
    medium: "English & Hindi (Bilingual + MPPSC)",
    feeNotes:
      "UPSC GSFC & Prayas MPPSC batches support 2-part and 3-part fee installments; zero-cost academic counseling.",
    programsOffered: ["GS Foundation", "Prayas KSG MPPSC", "NEEV", "Test Series"],
    isFlagship: false,
  },
  {
    id: "indore",
    city: "Indore",
    region: "North & Central",
    branchName: "Vishnupuri AB Road",
    address: "Plot No. 162/2, 2nd Floor, AB Road, Opposite Vishnupuri iBus Stop, Indore 452001",
    phone: "9893772941",
    landline: "0731-3168095",
    timings: "Mon–Sat · 09:00 AM – 06:30 PM",
    counselingHours: "Mon–Sat · 10:00 AM – 06:00 PM",
    upcomingBatchDate: "28 Jan 2027",
    medium: "English & Hindi (Bilingual + MPPSC)",
    feeNotes:
      "Installment facility available across GS Foundation, AFC, and Prayas MPPSC programs upon seat confirmation.",
    programsOffered: ["GS Foundation", "AFC", "Prayas KSG MPPSC", "AWSDP+"],
    isFlagship: false,
  },
  {
    id: "jaipur",
    city: "Jaipur",
    region: "North & Central",
    branchName: "Tonk Road Campus",
    address: "Gopalpura Bypass, Tonk Road, Near Riddhi Siddhi Chauraha, Jaipur 302018",
    phone: "8290800441",
    timings: "Mon–Sat · 09:00 AM – 06:30 PM",
    counselingHours: "Mon–Sat · 10:00 AM – 06:00 PM",
    upcomingBatchDate: "02 Feb 2027",
    medium: "English & Hindi Medium",
    feeNotes:
      "Two-tranche and three-tranche installment schedules available for GS Foundation and RAS + UPSC integrated cohorts.",
    programsOffered: ["GS Foundation", "AFC", "RAS + UPSC Integrated", "AWSDP+"],
    isFlagship: false,
  },
  {
    id: "patna",
    city: "Patna",
    region: "East & South",
    branchName: "Boring Road Center",
    address: "West Boring Canal Road, Near Panchmukhi Mandir, Patna 800001",
    phone: "6122557890",
    timings: "Mon–Sat · 08:30 AM – 06:30 PM",
    counselingHours: "Mon–Sat · 09:30 AM – 06:00 PM",
    upcomingBatchDate: "04 Feb 2027",
    medium: "English & Hindi Medium",
    feeNotes:
      "Flexible semester-wise installment plans for Foundation and BPSC-aligned batches with merit-based fee concessions.",
    programsOffered: ["GS Foundation", "NEEV", "PTS & MTS Test Series"],
    isFlagship: false,
  },
  {
    id: "bengaluru",
    city: "Bengaluru",
    region: "East & South",
    branchName: "Vijayanagar Campus",
    address: "Chord Road, Near Vijayanagar Metro Station, Vijayanagar, Bengaluru 560040",
    phone: "8041234567",
    timings: "Mon–Sat · 09:00 AM – 06:30 PM",
    counselingHours: "Mon–Sat · 10:00 AM – 06:00 PM",
    upcomingBatchDate: "06 Feb 2027",
    medium: "English Medium (Weekend & Weekday)",
    feeNotes:
      "Weekend working-professional KOL hybrid and offline classroom plans include 2-3 monthly installment options.",
    programsOffered: ["GS Foundation", "AFC", "Weekend KOL Hub", "PMP"],
    isFlagship: false,
  },
  {
    id: "kolkata",
    city: "Kolkata",
    region: "East & South",
    branchName: "Salt Lake Sector V",
    address: "EP Block, Sector V, Bidhannagar, Near College More, Kolkata 700091",
    phone: "3340012345",
    timings: "Mon–Sat · 09:30 AM – 06:30 PM",
    counselingHours: "Mon–Sat · 10:00 AM – 06:00 PM",
    upcomingBatchDate: "08 Feb 2027",
    medium: "English Medium",
    feeNotes:
      "Structured installment plans and early-bird registration waivers available for GSFC, NEEV, and Test Series tracks.",
    programsOffered: ["GS Foundation", "NEEV", "PTS & MTS Test Series"],
    isFlagship: false,
  },
];

export const SEED_CENTERS: SeedCenter[] = z.array(SeedCenterSchema).parse(RAW_SEED_CENTERS);

export const SEED_CENTERS_LOCATIONS: CenterLocation[] = SEED_CENTERS;
