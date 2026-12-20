export interface SchoolProgram {
  id: string;
  number: string;
  title: string;
  ageRange: string;
  schedule: string;
  summary: string;
  focusAreas: string[];
}

export interface DailyScheduleItem {
  time: string;
  activity: string;
  note: string;
}

export interface AnnouncementItem {
  id: string;
  title: string;
  category: 'Admissions' | 'Events' | 'Holiday' | 'General';
  date: string;
  summary: string;
  details: string;
  audience: string;
  pinned?: boolean;
}

export const SCHOOL_INFO = {
  name: 'Suvignya Montessori',
  subtitle: 'House of Children',
  kannadaName: 'ಸುವಿಜ್ಞಾ ಮಾಂಟೆಸ್ಸರಿ',
  trustName: 'Unit of Suvignya Education Trust (Recognised by Govt. of Karnataka)',
  establishedYear: '2013',
  phoneDisplay: '+91 94483 57869',
  phoneHref: 'tel:+919448357869',
  whatsappHref: 'https://wa.me/919448357869',
  email: 'ushasy1978@gmail.com',
  emailHref: 'mailto:ushasy1978@gmail.com',
  mapsUrl: 'https://share.google/jt8znE6HqrD4g0gIi',
  addressLine1: "No. 269, 5th Main Road, 'D' Group Layout",
  addressLine2: 'Srigandhadakaval, Annapoorneswari Nagar',
  cityLine: 'Nagarabhavi, Bengaluru, Karnataka – 560091',
  hoursWeekday: 'Monday – Friday · 9:00 AM to 5:00 PM',
  hoursWeekend: 'Saturday & Sunday · Closed',
  images: {
    assembly: '/assets/aistudio/image_a4fe24c2.png',
    storefront: '/assets/aistudio/image_220c2ff3.png',
    festival: '/assets/aistudio/image_43efc500.png',
  },
};

export const PROGRAMS: SchoolProgram[] = [
  {
    id: 'pre-nursery',
    number: '01',
    title: 'Pre-Nursery & Playgroup',
    ageRange: '1.5 – 2.5 Years',
    schedule: '9:30 AM – 12:30 PM',
    summary:
      'A gentle first step away from home built around music, movement, storytelling, and warm caregiver bonding.',
    focusAreas: ['Sensory play', 'Social comfort', 'Early speech & rhymes'],
  },
  {
    id: 'nursery',
    number: '02',
    title: 'Nursery',
    ageRange: '2.5 – 3.5 Years',
    schedule: '9:00 AM – 1:00 PM',
    summary:
      'Hands-on Montessori materials encourage self-care, motor coordination, curiosity, and joyful communication.',
    focusAreas: ['Practical life skills', 'Fine motor control', 'Vocabulary building'],
  },
  {
    id: 'montessori-kg',
    number: '03',
    title: 'LKG & UKG (House of Children)',
    ageRange: '3.5 – 6 Years',
    schedule: '9:00 AM – 1:00 PM',
    summary:
      'Structured Montessori learning in phonics, numeracy, cultural studies, and art to prepare children for primary school.',
    focusAreas: ['Phonics & reading', 'Foundational math', 'Independent thinking'],
  },
  {
    id: 'daycare',
    number: '04',
    title: 'Flexible Daycare',
    ageRange: '2 – 6 Years',
    schedule: 'Up to 5:00 PM',
    summary:
      'Safe, supervised afternoon care with full-time, half-time, and hourly options designed for working parents in Nagarabhavi.',
    focusAreas: ['Guided rest & meals', 'Crafts & painting', 'CCTV-monitored space'],
  },
];

export const DAILY_RHYTHM: DailyScheduleItem[] = [
  {
    time: '09:00 AM',
    activity: 'Warm Welcome & Circle Time',
    note: 'Morning prayers, Kannada & English rhymes, and group conversation.',
  },
  {
    time: '09:45 AM',
    activity: 'Montessori Work Cycle',
    note: 'Guided exploration with tactile sensory, language, and number materials.',
  },
  {
    time: '11:00 AM',
    activity: 'Snack & Practical Life',
    note: 'Healthy break encouraging tidy habits, sharing, and independence.',
  },
  {
    time: '11:30 AM',
    activity: 'Art, Storytelling & Outdoor Play',
    note: 'Drawing, painting, clay work, and supervised play in our fresh-air courtyard.',
  },
  {
    time: '01:00 PM',
    activity: 'Preschool Dispersal / Daycare Begins',
    note: 'Safe parent hand-over; daycare children continue with lunch, rest, and activities until 5:00 PM.',
  },
];

export const CAMPUS_HIGHLIGHTS: { title: string; detail: string }[] = [
  {
    title: 'CCTV-Monitored Campus',
    detail: 'Continuous monitoring across classrooms and entry points for peace of mind.',
  },
  {
    title: 'Well-Ventilated Spaces',
    detail: 'Naturally lit rooms and an airy green courtyard under shady neighbourhood trees.',
  },
  {
    title: 'Indoor & Outdoor Play',
    detail: 'Age-appropriate toys, cycles, and sensory activity corners for active learning.',
  },
];

export const ANNOUNCEMENTS: AnnouncementItem[] = [
  {
    id: 'ann-admissions-2026',
    title: 'Admissions Open for Academic Year 2026–27',
    category: 'Admissions',
    date: '15 Dec 2026',
    audience: 'Prospective Parents',
    pinned: true,
    summary:
      'Enrolment is now open for Pre-Nursery, Nursery, LKG, UKG, and Daycare batches. Reach out to our office for details.',
    details:
      'Parents interested in Pre-Nursery, Nursery, LKG, UKG, or Daycare admissions may contact the school office by phone or email Monday to Friday during school hours for batch availability, timings, and document requirements.',
  },
  {
    id: 'ann-winter-break',
    title: 'Year-End Holiday Schedule & Reopening Date',
    category: 'Holiday',
    date: '18 Dec 2026',
    audience: 'All Parents',
    summary:
      'School will remain closed for Christmas and year-end holidays from 24 December 2026 and reopen on Monday, 4 January 2027.',
    details:
      'Regular preschool timings (9:00 AM – 1:00 PM) and daycare services will resume on 4 January 2027. Kindly ensure children arrive by 9:00 AM for morning circle time. For urgent daycare queries during the break, please reach us on +91 94483 57869.',
  },
  {
    id: 'ann-sankranti',
    title: 'Makar Sankranti Celebration & Ethnic Day',
    category: 'Events',
    date: '12 Jan 2027',
    audience: 'All Students',
    summary:
      'Children may come dressed in traditional attire on Wednesday, 13 January 2027 for our campus harvest celebration.',
    details:
      'We will celebrate Makar Sankranti with storytelling, simple craft activities, and traditional songs during morning hours. Please send your child’s regular water bottle and a light snack box. No school bags are required on celebration day.',
  },
  {
    id: 'ann-ptm-term2',
    title: 'Term 2 Parent-Teacher Interaction',
    category: 'General',
    date: '05 Feb 2027',
    audience: 'Enrolled Families',
    summary:
      'Individual 15-minute review slots with class teachers will be held on Saturday, 6 February 2027 from 9:30 AM to 12:30 PM.',
    details:
      'This mid-term conversation covers your child’s social comfort, fine motor progress, language readiness, and areas of interest. Time slots will be shared individually via the parent communication group a week in advance.',
  },
  {
    id: 'ann-janmashtami-recap',
    title: 'Krishna Janmashtami Festival Highlights',
    category: 'Events',
    date: '08 Sep 2026',
    audience: 'School Community',
    summary:
      'A joyful morning of traditional attire, music, and pot-breaking games celebrated by students, teachers, and parents.',
    details:
      'Thank you to every parent who enthusiastically dressed our little ones as Krishna and Radha and supported the campus celebration. Photographs from the morning gathering are featured on our Campus Moments gallery above.',
  },
];
