// Image data for the About, Team, Collaboration and partner sections
// (kept in plain JS so the build-media script can read it).
import { media, thumb } from './media.js';
import { PARTNER } from './site.js';

export const ABOUT_PHOTOS = {
  hero: media('2026/02/DSC_9191-scaled.jpg'),
  c1: media('2026/02/3-4.jpg'),
  c2: media('local/hand-pump-2023.jpg'),
  c3: media('local/school-children-uniform.jpg'),
  storyFirst: media('local/first-school.jpg'),
  storyNow: media('local/recent-classroom.jpg'),
  hope: media('local/uniform-eid-gifts.jpg'),
};

// Awards page
export const AWARDS = [
  {
    img: media('local/award-nvm-shaukat-aziz.jpg'),
    alt: 'Mr. Shaukat Aziz, Former Prime Minister of Pakistan, presenting the NVM recognition shield to EHD Foundation',
    kicker: 'National Volunteer Movement',
    title: 'A Moment of Pride and Recognition for EHD Foundation!',
    paras: [
      'EHD Foundation takes immense pride in receiving a prestigious recognition award from the <b>National Volunteer Movement (NVM), Prime Minister\'s Secretariat (Public), Government of Pakistan</b>, in acknowledgment of its outstanding and meritorious volunteer services in earthquake-affected areas.',
      'This distinguished shield was presented to EHD Foundation by <b>Mr. Shaukat Aziz, Former Prime Minister of the Islamic Republic of Pakistan</b>, in recognition of the Foundation\'s dedicated humanitarian efforts, commitment to community service, and invaluable contribution towards supporting affected communities.',
      'This recognition reflects EHD Foundation\'s enduring spirit of volunteerism, compassion, and dedication to serving humanity.',
    ],
    quote: 'Our commitment remains stronger than ever: Serving Humanity, Creating Impact, and Inspiring Change.',
  },
  {
    img: media('local/award-un-balochistan-floods.jpg'),
    alt: 'EHD Foundation volunteers using a cart to evacuate people through floodwaters in Balochistan',
    kicker: 'United Nations Agency',
    title: 'A Proud Achievement for EHD Foundation',
    paras: [
      'EHD Foundation was recognized by a <b>United Nations (UN) agency</b> for its innovative and dedicated humanitarian efforts during the floods in Balochistan. The unique vehicle-based approach used to rescue and evacuate people from floodwaters demonstrated the spirit of innovation, volunteerism, and commitment to saving lives.',
    ],
    quote: 'This recognition celebrates EHD Foundation\'s efforts in bringing practical solutions to communities during emergencies.',
  },
];

export const ABOUT_PARTNERS = [
  ['ist.png', 'IST'], ['imperial.png', 'Imperial'], ['IIU.png', 'International Islamic University'],
  ['icrc.png', 'ICRC'], ['HHRDLogo.png', 'HHRD'], ['Help-In-Need-Logo-Final-1-01-1024x241-1.png', 'Help in Need'],
  ['ems-1.webp', 'EMS'], ['cust.png', 'CUST'], ['apa.jpg', 'APA'], ['alkhidmat.svg', 'Alkhidmat'],
].map(([file, alt]) => ({ src: PARTNER(file), alt }));

// Home page partner marquee rows
export const HOME_PARTNERS_A = ['alkhidmat.svg', 'apa.jpg', 'cust.png', 'diya-pakistan.png', 'ems.webp', 'Help-In-Need-Logo-Final-1-01-1024x241-1.png', 'HHRDLogo.png'].map(PARTNER);
export const HOME_PARTNERS_B = ['icrc.png', 'IIU.png', 'imperial.png', 'ist.png', 'namf.svg', 'mwl.jpg'].map(PARTNER);

export const COLLAB_LOGOS = ['icrc.png', 'IIU.png', 'HHRDLogo.png', 'alkhidmat.svg', 'cust.png', 'ist.png'].map(PARTNER);

export const TEAM_HERO = media('2026/11/WhatsApp-Image-2026-11-25-at-1.10.46-PM.jpeg');

export const TEAM = [
  { name: 'Raja Muhammad Fazil Khan', role: 'Chairman EHD', img: '2026/11/WhatsApp-Image-2026-11-23-at-2.07.25-PM.jpeg' },
  { name: 'Mr. Jamel Ahmed', role: 'Secretary General', img: '2026/02/jamil-ahmed.jpg' },
  { name: 'Muhammad Imtiaz Abbasi', role: 'Vice Chairman', img: '2026/02/Imtiaz-Abbasi-.jpg' },
  { name: 'Prof Fakhar-U-Din', role: 'Member Board of Trustees', img: '2026/11/WhatsApp-Image-2026-11-25-at-12.36.21-PM-1.jpeg' },
  { name: 'Prof. Asma Maqbool Niazi', role: 'Vice Chairperson', img: '2026/11/65581.png' },
  { name: 'Dr. Faryal Umbreen', role: 'Director Women Wing', img: '2026/02/dr.-faryaal.jpg' },
  { name: 'Raja Umair Mir', role: 'Director Foreign Affairs', img: '2026/02/Raja-Umair-Mir-1.jpg' },
  { name: 'Shabbir Ahmed', role: 'Secretary Finance', img: '2026/11/WhatsApp-Image-2026-11-23-at-2.07.37-PM.jpeg' },
  { name: 'Muner Ahmed', role: 'Incharge Project Implementation', img: '2026/02/Munir-Ahmed-.jpg' },
  { name: 'Malik Abdul Rahim Tabassum', role: 'Director EHD Schools', img: '2026/02/Abdul-Rahim-tabbassum-.jpg' },
].map((m) => ({ ...m, img: thumb(m.img) })); // portraits are shown at card size, so the 640px version is plenty
