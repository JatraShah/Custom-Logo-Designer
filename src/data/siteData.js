import logoImg from '../assets/images/logo.png';
import coverImg from '../assets/images/cover.png';

export const brandData = {
  logo: logoImg,
  logoAlt: 'Customlogodesigner.com',
  homeTo: '/#home',
  homeAriaLabel: 'Custom Logo Designer Home',
  taglineLines: ['Let\u2019s Discuss Your', 'Next Project'],
  copyright: 'Copyright \u00A9 2026 Custom Logo Design | Sitemap',
  credit: 'Design by D&C',
};

export const navItems = [
  { id: 'home', label: 'HOME', to: '/#home', sectionId: 'home' },
  { id: 'portfolio', label: 'PORTFOLIO', to: '/portfolio' },
  { id: 'pricing', label: 'PRICING', to: '/pricing' },
  { id: 'start-a-project', label: 'START A PROJECT', to: '/start-a-project' },
  { id: 'faqs', label: "FAQ'S", to: '/faqs' },
  { id: 'about-us', label: 'ABOUT US', to: '/about-us' },
  { id: 'contact-us', label: 'CONTACT US', to: '/contact-us' },
];

export const footerQuickLinks = [
  { id: 'home', label: 'HOME', to: '/#home', sectionId: 'home' },
  { id: 'work', label: 'WORK', to: '/portfolio' },
  { id: 'pricing', label: 'PRICING', to: '/pricing' },
  { id: 'start-a-project', label: 'START A PROJECT', to: '/start-a-project' },
  { id: 'faqs', label: "FAQ'S", to: '/faqs' },
  { id: 'studio', label: 'STUDIO', to: '/about-us' },
  { id: 'contact-us', label: 'CONTACT US', to: '/contact-us' },
];

export const footerSections = {
  quickLinksTitle: 'Quick Links',
  contactTitle: 'Contact Us',
};

export const contactInfo = {
  addressLines: [
    '201, Senate Square Tower B, Nr. Yash',
    'Complex, Gotri Road, Vadodara 390 021',
  ],
  phones: ['+91 8469332448', '+91 9925008938'],
  email: 'parul@dotscoms.com',
};

export const pageHeroData = {
  backgroundImage: coverImg,
  watermarkText: 'Design Agency',
  gridSvg:
    "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cpath d='M120 0H0V120' fill='none' stroke='rgba(255,255,255,0.09)' stroke-width='1' stroke-dasharray='5 5'/%3E%3C/svg%3E\")",
};
