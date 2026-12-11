export type InkTheme = 'crimson' | 'maroon' | 'bronze';

export interface InvitationData {
  firstName: string;
  secondName: string;
  inkTheme: InkTheme;
  scene1Eyebrow: string;
  scene1Subtitle: string;
  scene1Closing: string;
  scene2Heading: string;
  firstParentsTitle: string;
  firstParentsAddress: string;
  firstRelation: string;
  secondParentsTitle: string;
  secondParentsAddress: string;
  secondRelation: string;
  scene2Footer: string;
  preWeddingDate: string;
  preWeddingSubtitle: string;
  haldiTitle: string;
  haldiTime: string;
  haldiDress: string;
  mehendiTitle: string;
  mehendiTime: string;
  sangeetTitle: string;
  sangeetTime: string;
  sangeetDress: string;
  preWeddingVenue: string;
  preWeddingCity: string;
  weddingTitle: string;
  weddingDate: string;
  weddingTime: string;
  weddingMuhurtham: string;
  weddingFeast: string;
  weddingVenue: string;
  weddingCity: string;
}

export interface RsvpEntry {
  id: string;
  guestName: string;
  guestsCount: number;
  attendingEvents: string;
  message: string;
  createdAt: string;
}

export interface SceneMeta {
  id: number;
  chapterLabel: string;
  title: string;
  description: string;
  durationMs: number;
  imageSrc: string;
  imageAlt: string;
  fallbackGradient: string;
  petalTone: 'marigold' | 'rose';
}

export const DEFAULT_INVITATION_DATA: InvitationData = {
  firstName: 'Abisjeet',
  secondName: 'Pooja',
  inkTheme: 'crimson',
  scene1Eyebrow: 'TOGETHER',
  scene1Subtitle: 'A BEAUTIFUL BEGINNING',
  scene1Closing: 'ARE GETTING MARRIED',
  scene2Heading: 'WITH THE BLESSINGS OF OUR BELOVED PARENTS',
  firstParentsTitle: 'Mrs. Kavita & Mr. Rajesh Sharma',
  firstParentsAddress: 'Jaipur · New Delhi',
  firstRelation: 'cordially invite you to celebrate the wedding of',
  secondParentsTitle: 'Mrs. Sunita & Mr. Gopakumar Nair',
  secondParentsAddress: 'Kochi · Thiruvananthapuram',
  secondRelation: 'with',
  scene2Footer: 'TOGETHER IN LOVE ALWAYS',
  preWeddingDate: 'December 2, 2026 (Wednesday)',
  preWeddingSubtitle: 'Join us for colours, music, and celebration',
  haldiTitle: 'Haldi & Jam Session',
  haldiTime: '11:00 AM onwards',
  haldiDress: 'Dress code: Yellow preferred',
  mehendiTitle: 'Mehendi',
  mehendiTime: '2:00 PM onwards',
  sangeetTitle: 'Sangeet & Ring Ceremony',
  sangeetTime: '6:00 PM onwards',
  sangeetDress: 'Dress code: Vibrant Festive',
  preWeddingVenue: 'The Courtyard Pavilion, Waterfront Resort',
  preWeddingCity: 'Kochi, Kerala',
  weddingTitle: 'Wedding',
  weddingDate: 'December 3, 2026 (Thursday)',
  weddingTime: '9:00 AM onwards',
  weddingMuhurtham: 'Muhurtham: 9:30 AM – 10:30 AM',
  weddingFeast: 'Followed by traditional Sadhya & Lunch',
  weddingVenue: 'Lotus Mandapam, Heritage Backwaters',
  weddingCity: 'Kumarakom, Kerala',
};

export const INK_THEMES: Record<
  InkTheme,
  { label: string; scriptHex: string; bodyHex: string; mutedHex: string }
> = {
  crimson: {
    label: 'Royal Crimson',
    scriptHex: '#7A1C1C',
    bodyHex: '#2C1814',
    mutedHex: '#5D4339',
  },
  maroon: {
    label: 'Deep Sindoor',
    scriptHex: '#5E131D',
    bodyHex: '#241417',
    mutedHex: '#5A3D43',
  },
  bronze: {
    label: 'Temple Bronze',
    scriptHex: '#6E4214',
    bodyHex: '#2B2013',
    mutedHex: '#5F4B35',
  },
};

export const SCENE_ASSETS: SceneMeta[] = [
  {
    id: 0,
    chapterLabel: 'Chapter 01',
    title: 'A Beautiful Beginning',
    description: 'Traditional silk attire, kolam motifs, and marigold petals welcoming guests.',
    durationMs: 10000,
    imageSrc: '/src/assets/images/scene_1_feet_beginning_1796996814978.jpg',
    imageAlt: 'Painted illustration of Indian bride and groom feet in traditional silk attire on sandstone kolam floor',
    fallbackGradient: 'linear-gradient(180deg, #F6E9D2 0%, #EFE0C4 60%, #E6CFA8 100%)',
    petalTone: 'marigold',
  },
  {
    id: 1,
    chapterLabel: 'Chapter 02',
    title: 'Blessings of Parents',
    description: 'Formal family invitation beside banana leaves, brass kalash, and oil lamp.',
    durationMs: 12500,
    imageSrc: '/src/assets/images/scene_2_blessings_kalash_1796996816481.jpg',
    imageAlt: 'Painted cream plaster backdrop with green banana leaves, brass kalash, nilavilakku lamp, and crimson kolam floor',
    fallbackGradient: 'linear-gradient(180deg, #F9F3E6 0%, #EFE5D1 85%, #7A1C1C 100%)',
    petalTone: 'marigold',
  },
  {
    id: 2,
    chapterLabel: 'Chapter 03',
    title: 'Haldi, Mehendi & Sangeet',
    description: 'Sunlit courtyard celebration with marigold arch, cushions, and acoustic music.',
    durationMs: 13500,
    imageSrc: '/src/assets/images/scene_3_haldi_sangeet_1796996818062.jpg',
    imageAlt: 'Painted golden courtyard with palm leaves, floral marigold arch, acoustic guitar, and colourful cushions',
    fallbackGradient: 'linear-gradient(180deg, #FAF0D8 0%, #F2DCAC 65%, #DFB97B 100%)',
    petalTone: 'marigold',
  },
  {
    id: 3,
    chapterLabel: 'Chapter 04',
    title: 'The Wedding Ceremony',
    description: 'Bride and groom walking toward the lotus-pond mandap at golden sunset.',
    durationMs: 12000,
    imageSrc: '/src/assets/images/scene_4_wedding_mandap_1796996818733.jpg',
    imageAlt: 'Painted sunset lakeside wedding mandap with bride and groom walking along a stone pathway over a lotus pond',
    fallbackGradient: 'linear-gradient(180deg, #F7B692 0%, #F39E7C 45%, #D97E67 100%)',
    petalTone: 'rose',
  },
];
