export type AttendanceStatus = 'hadir' | 'berhalangan';

export interface PersonProfile {
  shortName: string;
  fullName: string;
  childOrder: string;
  fatherName: string;
  motherName?: string;
  instagram?: string;
  photoSrc?: string;
  photoAlt?: string;
  photoPosition?: string;
}

export interface EventDetail {
  id: string;
  title: string;
  javaneseSubtitle: string;
  dateText: string;
  timeText: string;
  venueName: string;
  address: string;
  mapUrl: string;
  dressCode?: string;
  calendarStartISO: string;
  calendarEndISO: string;
}

export interface LoveStoryItem {
  id: string;
  period: string;
  title: string;
  description: string;
}

export interface PreweddPhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
  objectPosition?: string;
}

export interface GiftAccount {
  id: string;
  bankName: string;
  accountNumber: string;
  accountHolder: string;
}

export interface WishEntry {
  id: string;
  guestName: string;
  status: AttendanceStatus;
  guestCount: number;
  message: string;
  createdAt: string; // ISO 8601 timestamp
}

export interface JavaneseWordItem {
  id: string;
  title: string;
  javanese: string;
  translation: string;
}

export interface WeddingConfig {
  openingLabel: string;
  displayDate: string;
  weddingDateISO: string;
  backgroundImage: string;
  quote: {
    javanese: string;
    translation: string;
    source: string;
  };
  wordsList: JavaneseWordItem[];
  thankYou: {
    eyebrow: string;
    title: string;
    javaneseGreeting: string;
    message: string;
    familyNote: string;
  };
  audio: {
    src: string;
    title: string;
    artist?: string;
  };
  couple: {
    groom: PersonProfile;
    bride: PersonProfile;
  };
  events: EventDetail[];
  loveStory?: LoveStoryItem[];
  gallery: PreweddPhoto[];
  gifts?: GiftAccount[];
  initialWishes: WishEntry[];
}
