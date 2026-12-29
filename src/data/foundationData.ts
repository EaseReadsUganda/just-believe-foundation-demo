export const FOUNDATION = {
  name: 'Just Believe Foundation',
  shortName: 'Just Believe',
  location: 'Bwaise-Kawempe, Kampala, Uganda',
  shortLocation: 'Bwaise-Kawempe, Kampala',
  founder: 'Joshua Baraka',
  flagshipEvent: 'Just Believe Day',
  impactFigure: '1,000+',
  impactLabel: 'Families Supported',
  partners: ['Pearl Bank', 'MARU Credit'],
  inquiries: {
    display: '+256 760 040 822',
    tel: 'tel:+256760040822',
    whatsappBase: 'https://wa.me/256760040822',
  },
  donations: {
    display: '+256 752 226 806',
    tel: 'tel:+256752226806',
    whatsappBase: 'https://wa.me/256752226806',
  },
  footerCredit: 'Demo concept by Logicstac Studio',
} as const;

export function buildWhatsAppUrl(base: string, message?: string): string {
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export interface HeroSlide {
  id: string;
  image: string;
  alt: string;
  location: string;
  caption: string;
}

export interface PartnerCardItem {
  id: string;
  title: string;
  description: string;
  bgColor: string;
  offsetClass: string;
  iconType: 'bank' | 'credit' | 'community';
  detailHeading: string;
  detailText: string;
}

export interface SupportActionCard {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  alt: string;
  href: string;
  channelNote: string;
}

export type ProgramCategory = 'Relief' | 'Outreach' | 'Community';

export interface ReliefProgram {
  id: string;
  title: string;
  category: ProgramCategory;
  area: string;
  summary: string;
  image: string;
  alt: string;
  badgeBg: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface HighlightFrame {
  id: string;
  title: string;
  image: string;
  note: string;
}

export const IMAGES = {
  heroVolunteer: '/src/assets/images/hero_donation_volunteer_1798548340115.jpg',
  storyMeal: '/src/assets/images/story_community_meal_1798548341978.jpg',
  helpSupply: '/src/assets/images/help_supply_drive_1798548341290.jpg',
  helpExpert: '/src/assets/images/help_field_expert_1798548341592.jpg',
  helpEvent: '/src/assets/images/help_community_event_1798548342091.jpg',
  causeWell: '/src/assets/images/cause_village_well_1798548343018.jpg',
} as const;

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-1',
    image: IMAGES.heroVolunteer,
    alt: 'Volunteer carrying a packed donation box of household supplies for community relief',
    location: 'Bwaise-Kawempe, Kampala',
    caption: 'Community relief boxes prepared for households in Bwaise-Kawempe.',
  },
  {
    id: 'slide-2',
    image: IMAGES.causeWell,
    alt: 'Children and families smiling together during a community gathering',
    location: 'Just Believe Day',
    caption: 'Standing alongside 1,000+ families through Just Believe Day outreach.',
  },
  {
    id: 'slide-3',
    image: IMAGES.helpExpert,
    alt: 'Community volunteer coordinator smiling at a local distribution center',
    location: 'Local Volunteer Network',
    caption: 'Coordinated directly with neighborhood volunteers in Kawempe.',
  },
  {
    id: 'slide-4',
    image: IMAGES.helpEvent,
    alt: 'Volunteers sorting folded clothes into donation bins for family distribution',
    location: 'Relief Packing Day',
    caption: 'Sorting essential items and family packages with local supporters.',
  },
];

export const PARTNER_CARDS: PartnerCardItem[] = [
  {
    id: 'pearl-bank',
    title: 'Pearl Bank',
    description:
      'Partnering with Just Believe Foundation to support practical community relief across Bwaise-Kawempe, Kampala.',
    bgColor: '#C5ECDB',
    offsetClass: 'lg:ml-14',
    iconType: 'bank',
    detailHeading: 'Institutional Partner & Sponsor',
    detailText:
      'Pearl Bank stands alongside Just Believe Foundation in backing community outreach efforts for local households.',
  },
  {
    id: 'maru-credit',
    title: 'MARU Credit',
    description:
      'Backing grassroots outreach and relief packages that help families in Bwaise-Kawempe during Just Believe Day and beyond.',
    bgColor: '#E0F284',
    offsetClass: 'lg:mr-14',
    iconType: 'credit',
    detailHeading: 'Community Relief Sponsor',
    detailText:
      'MARU Credit collaborates with our local relief efforts to strengthen direct family support in Kampala.',
  },
  {
    id: 'community-led',
    title: 'Founded in Bwaise-Kawempe',
    description:
      'Founded by Joshua Baraka, our work is rooted in Kawempe and carried forward by neighbors, volunteers, and partners.',
    bgColor: '#F6CFC5',
    offsetClass: 'lg:ml-14',
    iconType: 'community',
    detailHeading: 'Direct Community Stewardship',
    detailText:
      'Every relief package is organized with local hands in Bwaise-Kawempe to reach families directly and respectfully.',
  },
];

export const SUPPORT_ACTIONS: SupportActionCard[] = [
  {
    id: 'donate-relief',
    title: 'Donate relief items',
    subtitle: 'Send support directly through our Donations WhatsApp desk.',
    image: IMAGES.helpSupply,
    alt: 'Volunteer carrying stacked relief supply boxes for community families',
    href: buildWhatsAppUrl(
      FOUNDATION.donations.whatsappBase,
      'Hello Just Believe Foundation, I would like to contribute toward your community relief packages.'
    ),
    channelNote: 'Donations · +256 752 226 806',
  },
  {
    id: 'volunteer-kampala',
    title: 'Volunteer with us',
    subtitle: 'Join hands with our outreach volunteers in Bwaise-Kawempe.',
    image: IMAGES.helpExpert,
    alt: 'Smiling volunteer coordinator standing in a community outreach center',
    href: buildWhatsAppUrl(
      FOUNDATION.inquiries.whatsappBase,
      'Hello Just Believe Foundation, I would like to volunteer with your team in Bwaise-Kawempe.'
    ),
    channelNote: 'Inquiries · +256 760 040 822',
  },
  {
    id: 'partner-inquire',
    title: 'Partner or inquire',
    subtitle: 'Sponsor an upcoming Just Believe Day or connect with our team.',
    image: IMAGES.helpEvent,
    alt: 'Two volunteers packing folded clothes into a donation bin during a community drive',
    href: buildWhatsAppUrl(
      FOUNDATION.inquiries.whatsappBase,
      'Hello Just Believe Foundation, I would like to inquire about partnering with your organization.'
    ),
    channelNote: 'Inquiries · +256 760 040 822',
  },
];

export const RELIEF_PROGRAMS: ReliefProgram[] = [
  {
    id: 'just-believe-day',
    title: 'Just Believe Day Outreach',
    category: 'Outreach',
    area: 'Bwaise-Kawempe, Kampala',
    summary:
      'Our flagship community relief day that has supported 1,000+ families with direct household essentials and neighborhood solidarity.',
    image: IMAGES.causeWell,
    alt: 'Community families and children smiling together during local outreach',
    badgeBg: '#F59E0B',
    ctaLabel: 'Support on WhatsApp',
    ctaHref: buildWhatsAppUrl(
      FOUNDATION.donations.whatsappBase,
      'Hello Just Believe Foundation, I would like to support Just Believe Day outreach.'
    ),
  },
  {
    id: 'food-relief-packages',
    title: 'Household Food Relief Packages',
    category: 'Relief',
    area: 'Bwaise-Kawempe, Kampala',
    summary:
      'Practical staple food baskets and everyday pantry essentials assembled for direct distribution to vulnerable households.',
    image: IMAGES.storyMeal,
    alt: 'Volunteers sharing fresh food baskets and household supplies across a community table',
    badgeBg: '#7C3AED',
    ctaLabel: 'Donate via WhatsApp',
    ctaHref: buildWhatsAppUrl(
      FOUNDATION.donations.whatsappBase,
      'Hello Just Believe Foundation, I would like to donate toward Household Food Relief Packages.'
    ),
  },
  {
    id: 'family-essentials',
    title: 'Family Care & Clothing Packs',
    category: 'Relief',
    area: 'Kawempe Division',
    summary:
      'Carefully sorted clothing, daily hygiene necessities, and practical household items prepared directly for local families.',
    image: IMAGES.heroVolunteer,
    alt: 'Volunteer carrying a packed donation box filled with folded family clothing and supplies',
    badgeBg: '#00A600',
    ctaLabel: 'Donate via WhatsApp',
    ctaHref: buildWhatsAppUrl(
      FOUNDATION.donations.whatsappBase,
      'Hello Just Believe Foundation, I would like to contribute toward Family Care & Clothing Packs.'
    ),
  },
  {
    id: 'community-drives',
    title: 'Neighborhood Volunteer Drives',
    category: 'Community',
    area: 'Kampala, Uganda',
    summary:
      'Community packing days and local mobilization bringing Kampala volunteers and corporate partners together for direct care.',
    image: IMAGES.helpEvent,
    alt: 'Volunteers organizing donated garments during a community packing session',
    badgeBg: '#E11D48',
    ctaLabel: 'Join on WhatsApp',
    ctaHref: buildWhatsAppUrl(
      FOUNDATION.inquiries.whatsappBase,
      'Hello Just Believe Foundation, I would like to join an upcoming community volunteer drive.'
    ),
  },
];

export const HIGHLIGHT_FRAMES: HighlightFrame[] = [
  {
    id: 'frame-1',
    title: '01. Just Believe Day in Bwaise-Kawempe',
    image: IMAGES.causeWell,
    note: 'Just Believe Day has supported 1,000+ families across Bwaise-Kawempe, Kampala with practical community relief.',
  },
  {
    id: 'frame-2',
    title: '02. Direct Relief Package Distribution',
    image: IMAGES.heroVolunteer,
    note: 'Essential household items and care packages prepared by local volunteers and delivered straight to families.',
  },
  {
    id: 'frame-3',
    title: '03. Community & Partner Solidarity',
    image: IMAGES.storyMeal,
    note: 'Founded by Joshua Baraka and supported by partners including Pearl Bank and MARU Credit.',
  },
];
