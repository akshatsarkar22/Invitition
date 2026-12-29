export interface PersonDetails {
  hindiHonorific: string;
  hindiName: string;
  englishName: string;
  grandparentLabel?: string;
  grandparentName?: string;
  parentLabel: string;
  parentName: string;
  locality?: string;
}

export interface CoupleInfo {
  id: string;
  titleHindi: string;
  titleEnglish: string;
  shortHindi: string;
  shortEnglish: string;
  illustration: string;
  illustrationAlt: string;
  lagnaDateHindi: string;
  groom: PersonDetails;
  bride: PersonDetails;
}

export const ASSETS = {
  heroDesktop: '/src/assets/images/hero_floral_arch_1798557543114.jpg',
  heroMobile: '/src/assets/images/hero_floral_arch_mobile_1798557542349.jpg',
  ganeshMotif: '/src/assets/images/ganesh_motif_1798557542695.jpg',
  coupleOne: '/src/assets/images/couple_chandan_tina_1798557543838.jpg',
  coupleTwo: '/src/assets/images/couple_jayesh_harshita_1798557544210.jpg',
  thankYouPavilion: '/src/assets/images/thankyou_pavilion_1798557543920.jpg',
} as const;

export const MUSIC_CONFIG = {
  /**
   * Place your chosen wedding music MP3 file at: /public/audio/wedding-shehnai.mp3
   * If no file is found there yet, the player gracefully switches to a gentle
   * synthesized tanpura & flute harmonic ambience so the control always works.
   */
  localAudioPath: '/audio/wedding-shehnai.mp3',
  trackTitle: 'मंगल शहनाई — Wedding Ambience',
} as const;

export const WEDDING_META = {
  eventTitleHindi: '॥ परिणयोत्सव ॥',
  eventTitlePlain: 'परिणयोत्सव',
  subEventHindi: '॥ स्नेह भोज ॥',
  invocationHindi: '॥ श्री गणेशाय नमः ॥',
  shlokaLines: [
    'प्रथम निमंत्रण आपको गौरी पुत्र गणेश।',
    'रिद्धि सिद्धि सहित पधारजो ब्रह्मा विष्णु महेश ॥',
  ],
  dateHindi: 'गुरुवार, 28 जनवरी 2027',
  dateShortHindi: '28 जनवरी 2027',
  dateEnglish: 'Thursday, 28 January 2027',
  // ISO target in IST (+05:30) matching Sneha Bhoj starting time on 28 Jan 2027
  countdownTargetISO: '2027-01-28T10:00:00+05:30',
  openingNoteEnglish: 'With the blessings of our families',
  celebrationSubtitleEnglish: 'A joyful family wedding celebration',
} as const;

export const INVITATION_COPY = {
  salutation: 'स्नेही स्वजन,',
  openingLine:
    'माँ कुलदेवीजी की असीम कृपा से हमारे परिवार में शुभ अवसर आया है, प्रसंग है, हमारे लाडले सुपुत्र..',
  closingRequest:
    'के परिणयोत्सव के शुभ अवसर पर आपकी गरिमामयी उपस्थिति सादर प्रार्थनीय है।',
  snehaBhojTitle: 'स्नेह भोज',
  snehaBhojDate: 'गुरुवार, 28 जनवरी 2027',
  snehaBhojTime: 'प्रातः 10 बजे से आपके आगमन तक',
  snehaBhojVenue: 'कुनबी पटेल धर्मशाला, बिखरौन, तह. धरमपुरी (धार)',
  // Exact family names verified from the uploaded printed wedding invitation card
  sendersTitle: 'प्रेषक',
  senders: [
    'स्व. श्री दिनेशजी रामकृष्णजी सरकार',
    'श्री राजेन्द्र रामकृष्णजी सरकार',
  ],
  sendersAddress: 'ग्राम बिखरौन, तह. धरमपुरी (जिला धार)',
  sendersPhone: '9977767391, 7724936570',
  establishmentsTitle: 'प्रतिष्ठान',
  establishments: [
    'किसान ड्रोन स्प्रे सर्विस, बिखरौन',
    'श्री नाथ डिजिटल साउण्ड, बिखरौन',
    'नर्मदा साड़ी सेन्टर & गारमेन्ट्स, बामंदी',
  ],
} as const;

export const COUPLES: CoupleInfo[] = [
  {
    id: 'chandan-tina',
    titleHindi: 'चंदन संग टीना',
    titleEnglish: 'Chandan & Tina',
    shortHindi: 'चंदन & टीना',
    shortEnglish: 'Chandan & Tina',
    illustration: ASSETS.coupleOne,
    illustrationAlt:
      'Watercolor illustration of Chandan and Tina in pastel pink and ivory wedding attire',
    lagnaDateHindi: 'शुक्रवार, 29 जनवरी 2027',
    groom: {
      hindiHonorific: 'आयुष्मान् चि.',
      hindiName: 'चंदन',
      englishName: 'Chandan Sarkar',
      grandparentLabel: 'सुपौत्र',
      grandparentName: 'स्व. श्री रामकृष्णजी सरकार',
      parentLabel: 'सुपुत्र',
      parentName: 'श्री राजेन्द्र सरकार',
      locality: 'बिखरौन',
    },
    bride: {
      hindiHonorific: 'आयुष्मति सौ. कां.',
      hindiName: 'टीना',
      englishName: 'Tina Patel',
      grandparentLabel: 'सुपुत्री',
      grandparentName: 'श्री भीलूजी पटेल',
      parentLabel: 'सुपुत्री',
      parentName: 'श्री राजेशजी पटेल',
      locality: 'धामनोद',
    },
  },
  {
    id: 'jayesh-harshita',
    titleHindi: 'जयेश संग हर्षिता',
    titleEnglish: 'Jayesh & Harshita',
    shortHindi: 'जयेश & हर्षिता',
    shortEnglish: 'Jayesh & Harshita',
    illustration: ASSETS.coupleTwo,
    illustrationAlt:
      'Watercolor illustration of Jayesh and Harshita in dusty rose, sage green, and ivory wedding attire',
    lagnaDateHindi: 'रविवार, 31 जनवरी 2027',
    groom: {
      hindiHonorific: 'आयुष्मान् चि.',
      hindiName: 'जयेश',
      englishName: 'Jayesh Sarkar',
      grandparentLabel: 'सुपौत्र',
      grandparentName: 'स्व. श्री रामकृष्णजी सरकार',
      parentLabel: 'सुपुत्र',
      parentName: 'स्व. श्री दिनेशजी सरकार',
      locality: 'बिखरौन',
    },
    bride: {
      hindiHonorific: 'आयुष्मति सौ. कां.',
      hindiName: 'हर्षिता',
      englishName: 'Harshita Patel',
      grandparentLabel: 'सुपुत्री',
      grandparentName: 'श्री हिरदारामजी पटेल',
      parentLabel: 'सुपुत्री',
      parentName: 'श्री अलकेशजी पटेल',
      locality: 'बामंदी',
    },
  },
];

export const VENUE_INFO = {
  headingHindi: 'सरकार परिवार आपका स्वागत करता है',
  headingEnglish: 'Venue & Location',
  nameHindi: 'कुनबी पटेल धर्मशाला',
  nameEnglish: 'Kunbi Patel Dharamshala',
  addressLineHindi: 'बिखरौन, तह. धरमपुरी (धार), मध्य प्रदेश',
  addressLineEnglish: 'Bikhron, Teh. Dharampuri (Dist. Dhar), Madhya Pradesh',
  dateHindi: 'गुरुवार, 28 जनवरी 2027',
  timeHindi: 'प्रातः 10 बजे से आपके आगमन तक',
  // Editable search query for Google Maps embed & directions link (no invented coordinates)
  mapQuery: 'Kunbi Patel Dharamshala Bikhron Dharampuri Dhar Madhya Pradesh',
} as const;

export const THANK_YOU_COPY = {
  quoteLine1: 'आपकी उपस्थिति ही हमारे लिए सबसे बड़ा उपहार है।',
  quoteLine2: 'इस शुभ अवसर पर अपना स्नेह और आशीर्वाद बनाए रखें।',
  loveLabel: 'With Love & Gratitude',
  closingWord: 'धन्यवाद',
  closingEnglish: 'Sarkar Family · Bikhron, Dharampuri (Dhar)',
} as const;

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'invitation', label: 'Invitation' },
  { id: 'sneha-bhoj', label: 'स्नेह भोज' },
  { id: 'couples', label: 'Couples' },
  { id: 'venue', label: 'Venue' },
  { id: 'thank-you', label: 'Thank You' },
] as const;
