export interface EventPhoto {
  src: string;
  fullSrc?: string;
  title: string;
  meta: string;
  year: string;
  alt: string;
  category: 'google' | 'community' | 'aws' | 'industry';
}

export const eventPhotos: EventPhoto[] = [
  {
    src: '/images/events/devfest-2026.webp',
    fullSrc: '/images/events/devfest.png',
    title: 'DevFest Brooklyn 2026',
    meta: 'Brooklyn Law School · New York · October 30, 2026',
    year: '2026',
    alt: 'Hastimal Jangid speaking at DevFest Brooklyn 2026 at Brooklyn Law School, New York',
    category: 'google',
  },
  {
    src: '/images/events/gdg-houston-2025.webp',
    title: 'GDG Houston 2025',
    meta: 'Google Developer Group · Houston · 2025',
    year: '2025',
    alt: 'Hastimal Jangid at Google Developer Group (GDG) Houston 2025',
    category: 'google',
  },
  {
    src: '/images/events/aaif-houston-2026.webp',
    title: 'AAIF Houston 2026',
    meta: 'AAIF Houston Chapter · 2026',
    year: '2026',
    alt: 'Hastimal Jangid at AAIF Houston Chapter event in 2026',
    category: 'community',
  },
  {
    src: '/images/events/cloud-native-houston-2025.webp',
    title: 'Cloud Native Houston 2025',
    meta: 'CNCF Community · Houston · 2025',
    year: '2025',
    alt: 'Hastimal Jangid at Cloud Native Houston community event in 2025',
    category: 'community',
  },
  {
    src: '/images/events/aws-user-group-austin-2026.webp',
    title: 'AWS User Group Austin 2026',
    meta: 'AWS Community · Austin · 2026',
    year: '2026',
    alt: 'Hastimal Jangid at AWS User Group Austin community event in 2026',
    category: 'aws',
  },
  {
    src: '/images/events/aws-reinvent-2025.webp',
    title: 'AWS re:Invent 2025',
    meta: 'AWS Global Conference · 2025',
    year: '2025',
    alt: 'Hastimal Jangid at AWS re:Invent 2025',
    category: 'aws',
  },
  {
    src: '/images/events/global-jnv-organizer-2024.webp',
    title: 'Global JNV Community Event 2024',
    meta: 'Community Organizer · 2024',
    year: '2024',
    alt: 'Hastimal Jangid organizing a Global JNV community event in 2024',
    category: 'community',
  },
  {
    src: '/images/events/tech-event-chicago-2020.webp',
    title: 'Technology Event · Chicago 2020',
    meta: 'Industry Event · Chicago · 2020',
    year: '2020',
    alt: 'Hastimal Jangid at a technology event in Chicago in 2020',
    category: 'industry',
  },
];
