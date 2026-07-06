export type Development = {
  id: string;
  name: string;
  developer: string;
  tagline: string;
  startingPrice: number;
  paymentPlan: string;
  unitSize: string;
  bedrooms: string;
  image: string;
  accent: string;
};

export const developments: Development[] = [
  {
    id: 'danube-elyzium',
    name: 'Elyzium by Danube',
    developer: 'Danube Properties',
    tagline: 'Mediterranean-inspired luxury in Dubai Islands',
    startingPrice: 1850000,
    paymentPlan: '50/50',
    unitSize: '1,420 – 3,800 sq ft',
    bedrooms: '1 – 4 BR',
    image:
      'https://images.pexels.com/photos/3225531/pexels-photo-3225531.jpeg?auto=compress&cs=tinysrgb&w=1600',
    accent: 'gold',
  },
  {
    id: 'damac-altus',
    name: 'Altus by DAMAC',
    developer: 'DAMAC Properties',
    tagline: 'Sky residences above the golf course',
    startingPrice: 2450000,
    paymentPlan: '70/30',
    unitSize: '1,650 – 4,200 sq ft',
    bedrooms: '2 – 5 BR',
    image:
      'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=1600',
    accent: 'emerald',
  },
  {
    id: 'binghatti-aurora',
    name: 'Aurora by Binghatti',
    developer: 'Binghatti Developers',
    tagline: 'Architectural icon in Business Bay',
    startingPrice: 1290000,
    paymentPlan: 'Post-Handover',
    unitSize: '720 – 2,100 sq ft',
    bedrooms: 'Studio – 3 BR',
    image:
      'https://images.pexels.com/photos/302769/pexels-photo-302769.jpeg?auto=compress&cs=tinysrgb&w=1600',
    accent: 'gold',
  },
  {
    id: 'emaar-grand',
    name: 'Grand Residences by Emaar',
    developer: 'Emaar Properties',
    tagline: 'Waterfront living in Dubai Creek Harbour',
    startingPrice: 3200000,
    paymentPlan: '60/40',
    unitSize: '2,100 – 5,600 sq ft',
    bedrooms: '3 – 6 BR',
    image:
      'https://images.pexels.com/photos/7587911/pexels-photo-7587911.jpeg?auto=compress&cs=tinysrgb&w=1600',
    accent: 'emerald',
  },
];

export type InvestStat = {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  label: string;
  description: string;
};

export const investStats: InvestStat[] = [
  {
    value: 0,
    suffix: '%',
    label: 'Property Tax',
    description: 'Dubai imposes zero property tax and zero income tax on rental yields — your returns stay yours.',
  },
  {
    value: 8.5,
    suffix: '%',
    decimals: 1,
    label: 'Average Rental ROI',
    description: 'Among the highest rental yields of any major global city, consistently outperforming London, New York, and Singapore.',
  },
  {
    value: 1,
    prefix: 'No. ',
    label: 'Safest City Globally',
    description: 'Dubai ranks as the number one safest city in the world for night walking, per Numbeo’s global safety index.',
  },
  {
    value: 100,
    suffix: '%',
    label: 'Foreign Ownership',
    description: 'Freehold areas allow 100% foreign ownership with full residency visa eligibility for property owners.',
  },
];

export const contactInfo = {
  company: 'Dream Lane Properties LLC',
  tagline: 'Live the Dream. Own Dubai.',
  address: '101-05, CDB Building, 1st Floor, Al Mankhool, Bur Dubai, Dubai, UAE',
  phone: '+971 50 174 3523',
  phoneDisplay: '+971 50 174 3523',
  whatsapp: '971501743523',
  email: 'info@dreamlane.ae',
  contactPerson: 'Faisal Khan',
  role: 'Founder & Lead Property Advisor',
  mapQuery: 'CDB Building Al Mankhool Bur Dubai Dubai UAE',
};
