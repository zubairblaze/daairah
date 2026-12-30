import { u } from '../lib/url';
export const site = {
  name: 'Daairah',
  tagline: 'Where creative communication goes full circle.',
  email: 'info@daairah.com',
  /** All WhatsApp enquiries go to the UAE number. */
  whatsapp: { phone: '+971 50 903 1129', wa: '971509031129' },
  address: 'Office 16, 1st Floor, Leaders Building, Sheikh Zayed Road, Dubai',
  offices: [
    { label: 'UAE', phone: '+971 50 903 1129', tel: '+971509031129' },
    { label: 'USA', phone: '+1 202 9911 898', tel: '+12029911898' },
    { label: 'Pakistan', phone: '+92 332 885 4445', tel: '+923328854445' },
  ],
  social: [
    { label: 'Instagram', href: 'https://www.instagram.com/Daairah/' },
    { label: 'Facebook', href: 'https://www.facebook.com/DaairahCreative' },
  ],
  nav: [
    { label: 'About', href: u('/about/') },
    { label: 'Work', href: u('/work/') },
    { label: 'Services', href: u('/services/'), mega: true },
    { label: 'Contact', href: u('/contact/') },
  ],
};

/** Figures as published on the current site. Confirm before launch. */
export const stats = [
  { n: 200, suffix: '+', label: 'Projects completed' },
  { n: 100, suffix: '+', label: 'Clients' },
  { n: 15, suffix: '', label: 'Years in visual communication' },
];

export const clients = [
  'Torque Motorsports', 'UnionPay', 'USAID', 'Corio', 'Zephyr', 'Murano', 'Cafe Zouk', 'Kalamkaar',
  'Pepe’s Piri Piri', 'Fiery Chicken', 'Chaska', 'Aghaaz', 'Coco Cubano', 'Gun Smoke', 'Gardenia',
];

export const quotes = [
  { text: 'We were referred by a friend to try Daairah’s performance marketing services, and since the day we got on board, our journey has been upwards.', by: 'Corio', role: 'Performance marketing' },
  { text: 'A very creative and competent team focused on enhancing our brand’s awareness through BTL and ATL campaigns in the Middle East.', by: 'UnionPay', role: 'Campaigns' },
  { text: 'Our first outsourced marketing and advertising team, and it has been adding value to our business.', by: 'Cafe Zouk', role: 'Marketing' },
  { text: 'They have been managing our digital marketing campaigns proactively, with effective results.', by: 'Kalamkaar', role: 'Digital marketing' },
  { text: 'A very creative team that understands our requirements and executes within the given timelines. Keep it up, Team Daairah!', by: 'Pepe’s Piri Piri', role: 'Creative' },
];

export const process = [
  { title: 'The brief', text: 'It starts with a clear brief. The final work depends on it, so we ask until it is right.' },
  { title: 'Brainstorm', text: 'The team works the ideas against the brief and comes back with questions to lock the idea.' },
  { title: 'Create', text: 'We make it and share options, so you choose with the real thing in front of you.' },
  { title: 'Launch', text: 'The finished work is delivered to the brief, on time, and we stay on for what comes next.' },
];

export const team = [
  ['Ahmad Hasnain', 'CEO & Founder'], ['Ali Khwaja', 'COO'], ['Asad Bokhary', 'General Manager'],
  ['Sunniya Ahmad', 'Head of Quality Assurance'], ['Shelly Amjad', 'Head of Content'],
  ['Tasneem Juzer', 'Director Business Development'], ['Khet Kumar', 'Head of Business Development'],
  ['Ahsan Butt', 'Head of Performance Marketing'], ['Anum Suhail', 'Head of Animation'],
  ['Faisal Fazal', 'Art Director'], ['Arqam Burki', 'Manager Client Servicing'], ['Rehan Zahid', 'Head of Production'],
  ['Muhammad Zubair', 'Manager IT'], ['Mohsin Manzoor', 'Visual Communication Designer'], ['Arooba Abid', 'Creative Strategist'],
  ['Faizan Saeed', 'Visual Communication Designer'], ['Daniyal Amin', 'Production Associate'],
  ['Asif William', 'Business Development Executive'], ['Ikhlaq Riaz', 'Admin Coordinator'],
].map(([name, role]) => ({ name, role }));

export const needs = ['A new brand', 'Packaging', 'A campaign', 'Social media', 'Film or animation', 'A website', 'Performance marketing'];
