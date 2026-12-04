import mantraImg from '../assets/images/about us/Rectangle 84.png';
import studioOverheadImg from '../assets/images/about us/Rectangle 86.png';
import swatchesImg from '../assets/images/about us/Rectangle 89.png';
import priceCardBg from '../assets/images/price-card-bg.png';

export const aboutPageContent = {
  heroTitle: 'ABOUT US',
  heroHeadingId: 'about-page-heading',
};

export const aboutMantraData = {
  headingId: 'about-mantra-heading',
  image: {
    src: mantraImg,
    alt: 'Designer desk with logo grid displayed on monitor and graphics tablet',
  },
  headingLines: [
    [{ text: 'Professional & Impressive', highlight: false }],
    [{ text: 'Design At A Lower Cost', highlight: false }],
    [
      { text: 'Is ', highlight: false },
      { text: 'Our Mantra', highlight: true },
    ],
  ],
  paragraphs: [
    'Customlogodesigner.com is a unique Logo design company with its development studio in India & technical sales & marketing teams in US, UK, Australia & New Zealand.',
    'However being in India not only adds to our advantage of competitive pricing but it gives us the flexibility of lower turnaround with the time difference.',
    'Vast exposure to businesses around the world adds new ideas & colors to all our designs. Our technical representative in your country would guide our designers on the local trends & business requirements. So you are assured of an impressive logo & its internationally acceptable design.',
  ],
};

export const whatDefinesUsData = {
  headingId: 'what-defines-us-heading',
  cardBackgroundImage: priceCardBg,
  headingLines: [
    [{ text: 'What', highlight: false }],
    [
      { text: 'Defines ', highlight: false },
      { text: 'Us', highlight: true },
    ],
  ],
  cards: {
    boldCreativity: {
      id: 'bold-creativity',
      title: 'Bold Creativity',
      description: 'We Challenge Limits and Design with Fearless Imagination',
    },
    purposefulDesign: {
      id: 'purposeful-design',
      title: 'Purposeful Design',
      description: 'Every Concept is Crafted with Strategy, not Just Aesthetics',
    },
    collaborationFirst: {
      id: 'collaboration-first',
      title: 'Collaboration First',
      description: 'Great Ideas Come from Teamwork, Trust, Open Minds',
    },
    innovativeAlways: {
      id: 'innovative-always',
      title: 'Innovative Always',
      description: 'We Embrace Change, Experiment Boldly & Evolve',
    },
  },
  photos: {
    swatches: {
      id: 'color-swatches',
      src: swatchesImg,
      alt: 'Hands holding color swatch palettes in the studio',
    },
    sketching: {
      id: 'studio-sketching',
      src: studioOverheadImg,
      alt: 'Overhead desk view of a designer sketching logo ideas',
    },
  },
};
