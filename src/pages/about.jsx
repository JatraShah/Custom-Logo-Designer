import PageHero from '../common/pageHero';
import AboutMantra from '../components/about/aboutMantra';
import WhatDefinesUs from '../components/about/whatDefinesUs';
import { aboutPageContent } from '../data/aboutData';

export default function AboutPage() {
  return (
    <main className="w-full bg-white">
      <PageHero
        title={aboutPageContent.heroTitle}
        headingId={aboutPageContent.heroHeadingId}
      />
      <AboutMantra />
      <WhatDefinesUs />
    </main>
  );
}
