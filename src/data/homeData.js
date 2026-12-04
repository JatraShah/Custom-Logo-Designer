import coverImg from '../assets/images/cover.png';

import aboutBg from '../assets/images/about-bg.png';
import aboutPen from '../assets/images/about-pen.png';
import iconIdea from '../assets/images/about-icon-1.png';
import iconPurpose from '../assets/images/about-icon-2.png';
import iconCore from '../assets/images/about-icon-3.png';
import iconBrands from '../assets/images/about-icon-4.png';

import step1Img from '../assets/images/Rectangle 22.png';
import step2Img from '../assets/images/Rectangle 25.png';
import step3Img from '../assets/images/Rectangle 26.png';
import step4Img from '../assets/images/Rectangle 27.png';

import portfolioCard1 from '../assets/images/portfolio-1.png';
import portfolioCard2 from '../assets/images/portfolio-2.png';
import portfolioCard3 from '../assets/images/portfolio-3.png';
import portfolioCard4 from '../assets/images/portfolio-4.png';
import portfolioCard5 from '../assets/images/portfolio-5.png';

import priceCardBg from '../assets/images/price-card-bg.png';
import penWatermark from '../assets/images/price-pen-bg.png';
import iconBasic from '../assets/images/price-icon-basic.png';
import iconStandard from '../assets/images/price-icon-standard.png';
import iconPremium from '../assets/images/price-icon-premium.png';

import offerBg from '../assets/images/faq-offer-bg.png';
import presenterImg from '../assets/images/faq-presenter.png';
import laptopImg from '../assets/images/faq-laptop.png';
import faqBg from '../assets/images/faq-bg.png';
import studioImg from '../assets/images/faq-studio.jpg';
import questionCardBg from '../assets/images/faq-card-bg.png';

export const coverData = {
  sectionId: 'home',
  headingId: 'cover-heading',
  backgroundImage: coverImg,
  gridSvg:
    "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cpath d='M120 0H0V120' fill='none' stroke='rgba(255,255,255,0.09)' stroke-width='1' stroke-dasharray='5 5'/%3E%3C/svg%3E\")",
  watermarkText: 'Design Agency',
  titleLines: ['Human-Crafted', 'Custom Logo Designs'],
  subtitle:
    'Every design is crafted by our talented team of designers and tailored to your exact needs. Choose, refine, and customize your logo until it\u2019s perfect',
  ctaButtons: [
    { id: 'contact', label: 'Contact Us', href: '#contact-us', variant: 'primary' },
    { id: 'plans', label: 'View Plans', href: '#pricing', variant: 'secondary' },
  ],
};

export const aboutData = {
  sectionId: 'about-us',
  headingId: 'about-heading',
  backgroundImage: aboutBg,
  eyebrow: 'ABOUT US',
  heading: {
    prefix: 'Designed by ',
    highlight: 'Minds',
    suffix: ', Not Machines',
  },
  description:
    'Our logos are designed by experienced graphic designers who focus on understanding your business, industry, and vision before creating any concept. We do not use AI-generated tools or pre-made templates. Every logo is manually crafted to ensure uniqueness, quality, and relevance to your brand.',
  illustration: {
    src: aboutPen,
    alt: 'Fountain pen nib and bezier curve illustration',
    width: 669,
    height: 362,
  },
  features: [
    {
      id: 'unique-idea',
      icon: iconIdea,
      iconAlt: 'Geometric triangle mark',
      prefix: 'Born from a ',
      highlight: 'Unique Idea',
      description:
        'Every business deserves a professional logo without complicated processes or high upfront costs.',
    },
    {
      id: 'purpose',
      icon: iconPurpose,
      iconAlt: 'Geometric concentric circles mark',
      prefix: 'Design with ',
      highlight: 'Purpose',
      description:
        'Our work goes beyond visuals. Each logo is crafted to represent the story, values, and direction of the brand.',
    },
    {
      id: 'collaboration',
      icon: iconCore,
      iconAlt: 'Geometric interlocked frame mark',
      prefix: 'Collaboration at the ',
      highlight: 'Core',
      description:
        'We see our clients as partners. From the first brief to final approval, input shapes every stage of the design.',
    },
    {
      id: 'growing-brands',
      icon: iconBrands,
      iconAlt: 'Geometric diamond mark',
      prefix: 'Built for ',
      highlight: 'Growing Brands',
      description:
        'From new startups to established businesses, we help brands create identities that grow with them over time.',
    },
  ],
};

export const processData = {
  sectionId: 'process',
  headingId: 'process-heading',
  eyebrow: 'PROCESS',
  heading: {
    prefix: 'From Idea to Brand \u2014 ',
    highlight: 'Made Simple',
  },
  steps: [
    {
      number: 1,
      image: step1Img,
      imageAlt: 'Credit cards representing the $10 advance payment',
      imageSide: 'right',
      bulletColor: 'bg-[#f59e1d]',
      titleLines: [
        [{ text: 'Start with a', highlight: false }],
        [
          { text: '$10', highlight: true },
          { text: ' Advance Payment', highlight: false },
        ],
      ],
      bullets: [
        'Place your order with a small upfront payment',
        'Begin your order by paying a small advance amount of $10. This allows us to gather your requirements and initiate the logo design process.',
      ],
    },
    {
      number: 2,
      image: step2Img,
      imageAlt: 'Designer sketching a custom bird logo concept on a tablet',
      imageSide: 'left',
      bulletColor: 'bg-[#d4d4d4]',
      titleLines: [
        [{ text: 'Receive Multiple Custom', highlight: false }],
        [{ text: 'Logo Concepts', highlight: true }],
      ],
      bullets: [
        'You will receive a minimum of six professionally designed logo concepts, each created uniquely based on your brand identity and design preferences.',
      ],
    },
    {
      number: 3,
      image: step3Img,
      imageAlt: 'Digital color wheel picker for refining logo colors',
      imageSide: 'right',
      bulletColor: 'bg-[#d4d4d4]',
      titleLines: [
        [{ text: 'Review, Revise &', highlight: false }],
        [{ text: 'Approve', highlight: true }],
      ],
      bullets: [
        'Carefully review the shared concepts and provide feedback. Our team will refine the selected design until you are completely satisfied.',
      ],
    },
    {
      number: 4,
      image: step4Img,
      imageAlt: 'Smartphone displaying payment successful confirmation',
      imageSide: 'left',
      bulletColor: 'bg-[#d4d4d4]',
      titleLines: [
        [
          { text: 'Pay the Remaining ', highlight: false },
          { text: '$89', highlight: true },
          { text: ' &', highlight: false },
        ],
        [{ text: 'Get Full Ownership', highlight: false }],
      ],
      bullets: [
        'Once approved, complete the balance payment of $89 and receive all final logo files along with complete ownership and usage rights.',
      ],
    },
  ],
};

const homePortfolioItems = [
  { id: 'natural', image: portfolioCard1, alt: 'Natural Logo Mockup' },
  { id: 'madison', image: portfolioCard2, alt: 'Madison Interior Design Logo Mockup' },
  { id: 'gold', image: portfolioCard3, alt: 'Gold Smart Objects Logo Mockup' },
  { id: 'fabric', image: portfolioCard4, alt: 'Premium Quality Fabric Logo Mockup' },
  { id: 'welson', image: portfolioCard5, alt: 'Welson Boutique Logo Mockup' },
];

export const homePortfolioData = {
  sectionId: 'portfolio',
  headingId: 'portfolio-heading',
  eyebrow: 'PORTFOLIO',
  heading: 'Showcasing Creativity in Every Detail',
  ctaLabel: 'View All',
  ctaTo: '/portfolio',
  items: homePortfolioItems,
  carouselSlides: [
    ...homePortfolioItems.map((item) => ({ ...item, key: `${item.id}-a` })),
    ...homePortfolioItems.map((item) => ({ ...item, key: `${item.id}-b` })),
  ],
};

export const pricingPageContent = {
  heroTitle: 'PRICING',
  heroHeadingId: 'pricing-page-heading',
};

export const pricingData = {
  sectionId: 'pricing',
  headingId: 'pricing-heading',
  eyebrow: 'PRICING PLANS',
  headingLines: [
    [{ text: 'Simple, Transparent pricing', highlight: false }],
    [
      { text: 'with no ', highlight: false },
      { text: 'Hidden Costs.', highlight: true },
    ],
  ],
  watermarkImage: penWatermark,
  cardBackgroundImage: priceCardBg,
  ctaLabel: 'Buy this Plan',
  ctaHref: '/start-a-project',
  plans: [
    {
      id: 'basic',
      price: '$99',
      name: 'Basic',
      icon: iconBasic,
      iconAlt: 'Basic plan geometric icon',
      features: [
        'Maximum 6 custom logo concepts',
        '2 revision rounds',
        'High-resolution logo files (PNG, JPG, PDF)',
        'Source AI file',
        'Full ownership rights',
      ],
    },
    {
      id: 'standard',
      price: '$149',
      name: 'Standard',
      icon: iconStandard,
      iconAlt: 'Standard plan geometric icon',
      features: [
        'Maximum 8 custom logo concepts',
        '5 revision rounds',
        'High-resolution & vector files (PNG, JPG, PDF)',
        'Color and typography variations',
        'Source AI file',
        'Full ownership rights',
      ],
    },
    {
      id: 'premium',
      price: '$199',
      name: 'Premium',
      icon: iconPremium,
      iconAlt: 'Premium plan geometric icon',
      features: [
        'Maximum 10 custom logo concepts',
        'Unlimited revisions',
        'Complete file package (AI, EPS, SVG, PNG, JPG, PDF)',
        'Brand color & font guidance',
        'Priority support',
        'Full ownership',
        'Source AI file',
      ],
    },
  ],
};

export const faqPageContent = {
  heroTitle: "FAQ'S",
  heroHeadingId: 'faq-page-heading',
};

export const faqData = {
  stationeryOffer: {
    backgroundImage: offerBg,
    presenterImage: presenterImg,
    presenterAlt: 'Designer pointing to the $69 Stationery Offer',
    laptopImage: laptopImg,
    laptopAlt:
      'Stationery Offer $69: Full Stationery Design Included, Custom Stationery With Matching Logo, Business Card, Letterhead - Order Now',
    href: '#start-a-project',
    ariaLabel: 'Order Stationery Offer for $69',
  },
  sectionId: 'faqs',
  headingId: 'faq-heading',
  backgroundImage: faqBg,
  studioImage: {
    src: studioImg,
    alt: 'Graphic designer sketching a custom brand mark in the studio',
    width: 1024,
    height: 634,
  },
  questionCard: {
    backgroundImage: questionCardBg,
    title: 'Still Have a Question?',
    description:
      'If you didn\u2019t find what you are looking for, Kindly reach out to us.',
    ctaLabel: 'Contact Now',
    ctaHref: '#contact-us',
  },
  eyebrow: "FAQ'S",
  heading: 'Answers to Your Questions',
  items: [
    {
      id: 1,
      question: '1. Who Owns the logo design after we deliver it ?',
      answer:
        'Our logos are fully custom, not templates. You get full ownership, including the source files, and can make changes anytime.',
    },
    {
      id: 2,
      question: '2. What size & Format are the logo files available in ?',
      answer:
        'You receive high-resolution raster files (PNG, JPG) sized for web and print, along with scalable vector source files (AI, EPS, SVG, PDF) depending on your plan.',
    },
    {
      id: 3,
      question: '3. Why do I need a logo?',
      answer:
        'A custom logo builds instant brand recognition, communicates professionalism and trust, and gives your business a consistent visual identity everywhere it appears.',
    },
    {
      id: 4,
      question: '4. Is it AI Generated?',
      answer:
        'No. Every logo is 100% human-crafted from scratch by our graphic designers based on your brief\u2014never generated with AI tools or pre-made templates.',
    },
    {
      id: 5,
      question: '5. What is the main difference between vector and bitmap formats ?',
      answer:
        'Vector formats (AI, EPS, SVG) scale infinitely to any size without losing crispness, whereas bitmap formats (PNG, JPG) are pixel-based for digital and screen use.',
    },
    {
      id: 6,
      question: '6. I am unable to pay using Paypal, Can I pay without signing up?',
      answer:
        'Yes. You can pay directly using a credit or debit card during checkout without creating or signing in to a PayPal account.',
    },
    {
      id: 7,
      question: '7. Can we copyright the logo?',
      answer:
        'Yes. Once the final balance is completed, full ownership and commercial rights transfer to you so you can register or copyright your logo.',
    },
  ],
};
