import { IMG } from './site.js';
import { media, thumb } from './media.js';

// An entry may be [path, objectPosition] to set the crop focus of that photo in the Moments grid.
const photos = (paths) => paths.map((e) => {
  const [p, pos] = Array.isArray(e) ? e : [e];
  return { src: media(p), thumb: thumb(p), pos };
});

// Projects shown in the nav dropdown, /projects and /projects/:slug.
// Every project follows its WordPress project page (text, main photo, Moments photos).
// `moments`: with 6 photos they are listed column by column (3 interlocking columns);
// with fewer, the first photo is the large feature tile (see ProjectDetail.jsx).
export const projects = [
  {
    slug: 'education',
    title: 'Education Project',
    short: 'Free education and model schools for poor and underprivileged children, since 2002.',
    image: IMG.education,
    description: [
      'To provide free education and model educational institutions to poor and underprivileged children, EHD Foundation established 33 schools. Our first school was inaugurated in the year 2002. Now, over 5,000 children are benefitting from our schools. Books, uniform, school bag, sweater, scarf, shoes, stationery and all other required items are provided by EHD. Our schools impart quality education free of cost.',
    ],
    stats: [
      { label: 'No. of beneficiaries', value: '5,000 students' },
      { label: 'Established schools', value: '33 schools' },
    ],
    moments: photos([
      '2026/02/12-2-scaled.jpg', '2026/02/11-2.jpg',
      '2026/02/9-4-scaled.jpg', '2026/02/DSC08654.jpg',
      '2026/02/KOD_2918-scaled.jpg', '2026/02/10-2-scaled.jpg',
    ]),
  },
  {
    slug: 'health',
    title: 'Health Project',
    short: 'Primary health care for the poor and needy through free medical camps.',
    image: media('2026/02/4-3-scaled.jpg'),
    description: [
      'EHD Foundation is active in primary health care services for poor and needy people. The Foundation regularly organizes free medical camps in slum areas, AJK, Sindh and Balochistan, and patients are also provided with free medicines. EHD has arranged 50 medical camps, which have benefited 20,000 lives.',
    ],
    stats: [
      { label: 'No. of beneficiaries', value: '20,000 lives' },
      { label: 'Medical camps', value: '50 camps' },
    ],
    moments: photos([
      '2026/02/5-1-scaled.jpg', '2026/02/DSC05121.jpg',
      '2026/02/4-3-scaled.jpg', '2026/02/3-1.jpg',
      '2026/02/2-2.jpg', '2026/02/1-3-scaled.jpg',
    ]),
  },
  {
    slug: 'clean-water',
    title: 'Clean Water Project',
    short: '510 hand pumps bringing clean drinking water to 200,000 people.',
    image: media('2026/02/1-4-scaled.jpg'),
    description: [
      'EHD Foundation provides clean drinking water to communities that do not have access to clean water facilities. EHD Foundation has installed 510 hand pumps in slum areas of Islamabad, AJK, KPK, Sindh, Balochistan and Punjab to provide clean drinking water for the poorest of poor communities.',
    ],
    stats: [
      { label: 'No. of beneficiaries', value: '200,000 lives' },
      { label: 'Established hand pumps', value: '510 pumps' },
    ],
    moments: photos([
      '2026/02/1-4-scaled.jpg', '2026/02/3-5-scaled.jpg',
      '2026/02/4-5-scaled.jpg', '2026/02/1-5-scaled.jpg',
      '2026/02/DSC_7406-scaled.jpg', '2026/02/2-scaled.jpg',
    ]),
  },
  {
    slug: 'winter',
    title: 'Winter Project',
    short: 'Bedding for widows and families in need, to keep them warm through harsh winters.',
    image: media('2026/02/3-6-scaled.jpg'),
    description: [
      'During the winter season, EHD Foundation implements its Winter Project, distributing bedding to widows, impoverished individuals, and those in need. This initiative aims to shield them from the harsh elements of winter, ensuring their warmth and comfort during the colder months.',
      'Through meticulous planning and coordination, the Foundation endeavors to reach as many vulnerable individuals as possible, providing essential resources to alleviate the hardships brought about by the inclement weather. Beyond the immediate provision of bedding, the Winter Project embodies the Foundation’s commitment to compassion and solidarity, exemplifying its dedication to serving humanity with care and empathy.',
    ],
    stats: [{ label: 'No. of beneficiaries', value: 'Hundreds of lives every winter' }],
    moments: photos([
      '2026/02/3-6-scaled.jpg',
      '2026/02/7-6.jpg', '2026/02/5-3-scaled.jpg',
      '2026/02/4-6-scaled.jpg', '2026/02/2-3-scaled.jpg',
    ]),
  },
  {
    slug: 'iftar-program',
    title: 'Iftar Program Project',
    short: 'Iftar for more than 3,000 poor and needy people every Ramadan.',
    image: media('2026/02/1.jpg'),
    description: [
      'In the holy month of Ramadan, EHD Foundation organizes an Iftar Program for the poor and needy at different locations in the slum areas of Islamabad, Rawalpindi, Tharparkar and Balochistan. More than 3,000 people benefit from this program every year.',
    ],
    stats: [{ label: 'No. of beneficiaries', value: '3,000 people / Ramadan' }],
    moments: photos([
      '2026/02/8.jpg',
      '2026/02/0a2f88db-f9d0-469e-95f9-69eceee2e446.jpg', '2026/02/21-1.jpg',
      '2026/02/4-scaled.jpg', '2026/02/1234.jpg',
    ]),
  },
  {
    slug: 'sustainable-livelihood',
    title: 'Sustainable Livelihood Project',
    short: 'Goats for widows: a self-sustaining project that has helped 300 widows.',
    image: media('2026/02/7.jpg'),
    description: [
      'EHD Foundation initiated a Sustainable Livelihood Project aimed at empowering widows by providing them with goats. To date, this project has benefitted 300 widows, and it is regarded as one of the Foundation’s successful endeavors.',
      'These widows actively care for the goats, leading to their increased numbers over time. After four years, the Foundation implements a sustainable model wherein one kid goat from each generation is given to other widows, further extending the impact of the project.',
    ],
    stats: [{ label: 'No. of beneficiaries', value: '300 widows' }],
    moments: photos([
      '2026/02/8-4.jpg',
      '2026/02/10-1-scaled.jpg',
      '2026/02/7.jpg', '2026/02/4-2.jpg',
    ]),
  },
  {
    slug: 'qurbani',
    title: 'Qurbani Project',
    short: 'Qurbani meat for more than 3,000 people every year across Pakistan.',
    image: media('2026/02/9.jpg'),
    description: [
      'Every year, EHD Foundation launches its Qurbani Project, reaching over 3,000 recipients in slum areas across Islamabad, Rawalpindi, AJK, KPK, Tharparkar in Sindh, and Balochistan. This initiative not only provides essential sustenance but also fosters a sense of solidarity within marginalized communities.',
      'Behind the scenes, meticulous planning ensures efficiency, while the distribution day serves as a catalyst for community engagement and social cohesion. The project’s impact extends beyond the provision of meat, inspiring a culture of giving and compassion that reverberates throughout society, embodying the Foundation’s commitment to serving humanity with unwavering dedication.',
    ],
    stats: [{ label: 'No. of beneficiaries', value: '3,000 lives / year' }],
    moments: photos([
      '2026/02/DSC_1806-scaled.jpg', '2026/02/11-1.jpg',
      '2026/02/9.jpg', '2026/02/WhatsApp-Image-2026-02-21-at-11.34.41-AM-9.jpeg',
      '2026/02/12-1.jpg', '2026/02/1-1.jpg',
    ]),
  },
  {
    slug: 'rashan',
    title: 'Rashan Project',
    short: 'Rashan packages that have supported 7,000 deserving families.',
    image: media('2026/02/3-2.jpg'),
    description: [
      'At EHD Foundation, we believe that no family should have to face the pain of hunger. Through our Rashan Project, we provide essential food packages to vulnerable and deserving families, helping them meet their basic nutritional needs with dignity, compassion, and care. Every rashan package is more than just food. It is a message of hope, solidarity, and humanity.',
      'Having supported 7,000 families, EHD Foundation continues its commitment to feeding families, restoring dignity, and building hope. Together, we can turn a helping hand into a ray of hope and work toward a future where no family goes hungry.',
    ],
    stats: [{ label: 'No. of families', value: '7,000' }],
    moments: photos([
      '2026/02/4-1-scaled.jpg', '2026/02/6-2.jpg',
      '2026/02/7-1-scaled.jpg', '2026/02/8-1-scaled.jpg',
      '2026/02/9-3-scaled.jpg', '2026/02/10-1-scaled.jpg',
    ]),
  },
  {
    slug: 'qalam-quran',
    title: 'Qalam Quran Project',
    short: 'Qalam Quran pens that make reading and reciting the Holy Quran easier for everyone.',
    image: media('2026/11/Quran-and-Reciter-Pen-on-Rehal.png'),
    tagline: 'Qalam Quran Project — Spreading the Light of Holy Quran Through Technology',
    description: [
      'The Qalam Quran Project by EHD Foundation aims to make Quranic learning, reading, and recitation easier and more accessible for everyone. Through innovative Qalam Quran pens, users can simply touch the pen to the Quranic text and listen to the verses being recited aloud.',
      'This initiative is especially helpful for children, beginners, and those seeking support with pronunciation and recitation. By combining technology with Quranic education, EHD Foundation is helping spread the light of the Holy Quran, promote spiritual growth, and make learning the Holy Quran a simple, engaging, and meaningful experience.',
    ],
    moments: photos([
      '2026/11/WhatsApp-Image-2026-11-03-at-4.09.16-PM.jpeg',
      '2026/11/ChatGPT-Image-Nov-3-2026-06_04_59-PM.jpg',
    ]),
  },
  // Content coming later: shown in the Projects menu with a "coming soon" page,
  // and left out of the photo grids until `image` and `description` are added
  // (then delete `comingSoon`).
  {
    slug: 'climate-change',
    title: 'Climate Change and Sustainable Development Project',
    short: 'Raising climate awareness and promoting sustainable, eco-friendly practices among communities, particularly youth.',
    image: media('local/climate-students-planting.jpg'),
    description: [
      'The Climate Change and Sustainable Development Project by EHD Foundation aims to raise awareness about environmental challenges and promote sustainable practices among communities, particularly youth. The project focuses on climate change awareness, environmental protection, tree plantation, waste management, water conservation, and renewable energy. Through educational activities, community engagement, and youth participation, EHD Foundation encourages individuals to adopt eco-friendly lifestyles and contribute towards a cleaner, greener, and more sustainable future.',
    ],
    closing: 'Together, we can build a climate-resilient and sustainable future.',
    moments: photos([
      'local/climate-students-group.jpg',
      ['local/climate-students-planting.jpg', 'center 28%'],
      'local/climate-elders-planting.jpg',
      'local/climate-teacher-planting.jpg',
    ]),
  },
  {
    slug: 'project-uraan',
    title: 'Project Uraan – Empowering Persons with Disabilities',
    short: 'Equal opportunities, inclusion, accessibility and independence for persons with disabilities.',
    image: media('local/uraan-eid-gifts.jpg'),
    description: [
      'Project Uraan by EHD Foundation aims to empower persons with disabilities by promoting equal opportunities, social inclusion, accessibility, and independence. The project focuses on providing support, creating awareness, encouraging skill development, and improving access to education, employment, and community participation. Through inclusive initiatives and community engagement, EHD Foundation strives to remove social barriers, promote equal rights, and ensure that persons with disabilities can participate actively and confidently in society.',
    ],
    closing: 'Uraan – Every individual deserves equal opportunities to rise, grow, and achieve their dreams.',
    moments: photos([
      ['local/uraan-wheelchair.jpg', 'center 32%'],
      'local/uraan-eid-gifts.jpg',
      ['local/uraan-cheque-1.jpg', 'center 30%'],
      ['local/uraan-cheque-2.jpg', 'center 30%'],
      'local/uraan-ceremony.jpg',
    ]),
  },
];

/** Projects with content – used for the photo grids (/projects, "More Projects"). */
export const featuredProjects = projects.filter((p) => !p.comingSoon);

export const getProject = (slug) => projects.find((p) => p.slug === slug);
