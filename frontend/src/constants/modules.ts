import {
  BookOpen, Building2, BriefcaseBusiness, Coins, DoorOpen, GraduationCap, HeartHandshake,
  Home, Landmark, Radio, Users, type LucideIcon,
} from 'lucide-react';

export type ModuleInfo = {
  slug: string;
  title: string;
  description: string;
  endpoint?: string;
  icon: LucideIcon;
  group: string;
};

export const schoolNames = [
  'Visionary School', 'High School', 'University', 'Missionary School', 'Chancellor School',
  'Shepherd School', 'Master School', 'Doctor School', 'Professor School', 'Witness School',
];

export const estateNames = [
  'Matthew', 'Mark', 'Luke', 'John', 'Acts', 'Romans', '1 Corinthians', '2 Corinthians',
  'Galatians', 'Ephesians', 'Philippians', 'Colossians', '1 Thessalonians', '2 Thessalonians',
  '1 Timothy', '2 Timothy', 'Titus', 'Philemon', 'Hebrews', 'James', '1 Peter', '2 Peter',
  '1 John', '2 John', '3 John', 'Jude',
];

export const modules: ModuleInfo[] = [
  { slug: 'visitor-class', title: 'Visitor Class', description: 'Lessons, teaching notes and your learning pathway.', endpoint: '/lessons', icon: BookOpen, group: 'Learn' },
  { slug: 'city-gate', title: 'Mount Zion Gate', description: 'Explore City Gate pathways and applications.', endpoint: '/applications', icon: DoorOpen, group: 'Learn' },
  { slug: 'white-house', title: 'White House Class', description: 'Published White House teaching and updates.', endpoint: '/white-house', icon: Building2, group: 'Learn' },
  { slug: 'estates', title: '26 Estates', description: 'Explore the New Testament estates.', endpoint: '/estates', icon: Building2, group: 'Learn' },
  { slug: 'schools', title: 'Schools', description: 'Learning levels from Visionary to Witness.', endpoint: '/courses', icon: GraduationCap, group: 'Learn' },
  { slug: 'examinations', title: 'Examinations', description: 'Exams and results published by the teaching team.', icon: BookOpen, group: 'Learn' },
  { slug: 'coins', title: 'King Revelation’s Coins', description: 'Balances and activity provided by the city.', endpoint: '/coins', icon: Coins, group: 'City services' },
  { slug: 'housing', title: 'City Housing', description: 'Housing records and available listings.', endpoint: '/housing', icon: Home, group: 'City services' },
  { slug: 'bank', title: 'City Bank', description: 'Account information and city financial records.', endpoint: '/bank', icon: Landmark, group: 'City services' },
  { slug: 'business', title: 'Business World', description: 'Business profiles, listings and announcements.', endpoint: '/businesses', icon: BriefcaseBusiness, group: 'City services' },
  { slug: 'broadcast', title: 'Broadcast Centre', description: 'Teaching and broadcasts published by the city.', endpoint: '/broadcasts', icon: Radio, group: 'Connect' },
  { slug: 'community', title: 'Community', description: 'Member posts and community updates.', endpoint: '/community', icon: Users, group: 'Connect' },
  { slug: 'support', title: 'Support', description: 'Support information and contribution enquiries.', endpoint: '/support', icon: HeartHandshake, group: 'City services' },
];

export const knownEndpoints = modules
  .filter((module) => module.endpoint)
  .map((module) => module.endpoint as string);
