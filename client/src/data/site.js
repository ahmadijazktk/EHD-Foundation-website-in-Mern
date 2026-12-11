import { media, thumb } from './media.js';

// Central place for site-wide content.

export const LOGO = media('2025/06/Untitled-design.png');

export const IMG = {
  community: media('2026/11/DSC09791.JPG.jpeg'),
  students: media('2026/02/DSC_2481-scaled.jpg'),
  team: media('2026/02/Picture3-scaled.jpg'),
  ration: media('2026/02/12-2-scaled.jpg'),
  education: media('2026/02/P-476-scaled.jpg'),
  health: media('2026/02/KOD_2094-1-scaled.jpg'),
  water: media('2026/11/1-4-1536x1024-1.jpg'),
  donation: media('local/donation-box.jpg'),
  donationHero: media('local/donation-hero.png'),
  collaboration: media('local/collaboration-hands.png'),
  volunteer: media('local/volunteer-hands.png'),
  awards: media('local/awards-trophy.png'),
  chairman: media('2026/11/WhatsApp-Image-2026-11-23-at-2.07.25-PM.jpeg'),
};

export const contact = {
  phones: [
    { label: '+92-3459333318', tel: '+923459333318', whatsapp: '923459333318' },
    { label: '+92-3456999679', tel: '+923456999679', whatsapp: '923456999679' },
    { label: '051-2281708', tel: '+92512281708' },
  ],
  email: 'ehd.isb@gmail.com',
  address: 'F-3, Alflah Plaza, G-9 Markaz, Islamabad, Pakistan',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('F-3, Alflah Plaza, G-9 Markaz, Islamabad, Pakistan'),
};

export const bank = {
  name: 'Allied Bank Markaz G-9 Islamabad',
  title: 'Education Health / Development Foundation',
  account: '0010013652950013',
  iban: 'PK16ABPA0010013652950013',
  branch: 'ABPAPKKA 0681',
  email: 'ehd.isb@gmail.com',
};

export const socials = [
  { name: 'Facebook', icon: 'facebook', href: 'https://www.facebook.com/ehd.org.pk' },
  { name: 'X', icon: 'x', href: 'https://x.com/ehd_pk' },
  { name: 'Instagram', icon: 'instagram', href: 'https://www.instagram.com/ehd.pk' },
  { name: 'TikTok', icon: 'tiktok', href: 'https://www.tiktok.com/@ehd.foundation.pk' },
];

// Small thumbnails – shown at ~55px in the footer.
export const footerGallery = [
  '2026/11/DSC09791.JPG.jpeg', '2026/02/DSC_2481-scaled.jpg', '2026/02/Picture3-scaled.jpg', '2026/02/12-2-scaled.jpg',
  '2026/02/P-476-scaled.jpg', '2026/02/KOD_2094-1-scaled.jpg', '2026/11/1-4-1536x1024-1.jpg', '2026/02/11-2.jpg',
].map(thumb);

export const getInvolvedLinks = [
  { label: 'Collaboration', to: '/get-involved/collaboration' },
  { label: 'Volunteer', to: '/get-involved/volunteer' },
  { label: 'Donation', to: '/get-involved/donation' },
];

// Partner logos (home marquee, About grid, Collaboration aside).
export const PARTNER = (file) => media(`2026/02/${file}`);
