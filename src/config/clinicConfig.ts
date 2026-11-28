export interface PhoneContact {
  label: string;
  display: string;
  href: string;
  isPrimary?: boolean;
}

export interface ClinicHoursRow {
  days: string;
  hours: string;
  note: string;
}

export const CLINIC_CONFIG = {
  clinicName: 'Dr. Kumar Clinic',
  shortTagline: "Men's Sexual & Reproductive Health",
  doctor: {
    name: 'Dr. Dinesh Kumar',
    qualification: 'MBBS – Jiwaji University (2005)',
    registrationNumber: '8336',
    registrationCouncil: 'Madhya Pradesh Medical Council',
    introduction:
      'Dr. Dinesh Kumar is a qualified medical practitioner (MBBS, Jiwaji University, 2005) registered with the Madhya Pradesh Medical Council (Reg. No. 8336). At Dr. Kumar Clinic in Gwalior, he provides confidential, respectful, and structured medical consultations focused on men’s sexual health, reproductive concerns, and patient counselling.',
    approachPoints: [
      'Private, one-on-one medical consultations in a calm clinical setting',
      'Clear, evidence-informed discussion of symptoms, lifestyle factors, and clinical pathways',
      'Respectful, non-judgmental communication tailored to each patient’s comfort',
      'Strict respect for patient dignity, privacy, and medical confidentiality',
    ],
  },
  address: {
    line1: 'G-3, Abhiyank Estate',
    landmark: 'Near Silver Estate and Taste of Punjab, University Road',
    locality: 'Govindpuri, City Centre',
    city: 'Gwalior',
    state: 'Madhya Pradesh',
    postalCode: '474011',
    country: 'India',
    full: 'G-3, Abhiyank Estate, Near Silver Estate and Taste of Punjab, University Road, Govindpuri, City Centre, Gwalior, Madhya Pradesh – 474011, India',
  },
  phones: [
    {
      label: 'Primary Phone & WhatsApp',
      display: '+91 8815221373',
      href: 'tel:+918815221373',
      isPrimary: true,
    },
    {
      label: 'Alternative Contact 1',
      display: '+91 9090848460',
      href: 'tel:+919090848460',
    },
    {
      label: 'Alternative Contact 2',
      display: '+91 8128268794',
      href: 'tel:+918128268794',
    },
  ] as PhoneContact[],
  whatsapp: {
    digits: '918815221373',
    display: '+91 8815221373',
  },
  maps: {
    query:
      'Dr. Kumar Clinic, G-3, Abhiyank Estate, Near Silver Estate and Taste of Punjab, University Road, Govindpuri, City Centre, Gwalior, Madhya Pradesh 474011, India',
    embedUrl:
      'https://maps.google.com/maps?q=Abhiyank%20Estate%2C%20University%20Road%2C%20Govindpuri%2C%20City%20Centre%2C%20Gwalior%2C%20Madhya%20Pradesh%20474011&t=&z=15&ie=UTF8&iwloc=&output=embed',
    directionsUrl:
      'https://www.google.com/maps/search/?api=1&query=G-3+Abhiyank+Estate+University+Road+Govindpuri+City+Centre+Gwalior+Madhya+Pradesh+474011+India',
  },
  openingHoursNotice:
    'Clinic timings are indicative and subject to confirmation by the clinic prior to your visit. Please call or message on WhatsApp before travelling.',
  openingHours: [
    {
      days: 'Monday – Saturday',
      hours: 'Morning & Evening Slots (Subject to confirmation)',
      note: 'Prior appointment recommended for privacy',
    },
    {
      days: 'Sunday',
      hours: 'By Prior Confirmation Only',
      note: 'Please call +91 8815221373 to confirm availability',
    },
  ] as ClinicHoursRow[],
  images: {
    heroSuite: '/src/assets/images/consultation_privacy_suite_1795877213913.jpg',
    wellnessEditorial: '/src/assets/images/mens_wellness_editorial_1795877213317.jpg',
  },
} as const;

export function buildWhatsAppUrl(customMessage?: string): string {
  const defaultMsg =
    'Hello Dr. Kumar Clinic, I would like to inquire about a confidential consultation.';
  const text = encodeURIComponent(customMessage || defaultMsg);
  return `https://wa.me/${CLINIC_CONFIG.whatsapp.digits}?text=${text}`;
}
