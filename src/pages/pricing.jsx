import PageHero from '../common/pageHero';
import Price from '../components/home/price';
import { pricingPageContent } from '../data/homeData';

export default function PricingPage() {
  return (
    <main className="w-full bg-white">
      <PageHero
        title={pricingPageContent.heroTitle}
        headingId={pricingPageContent.heroHeadingId}
      />
      <Price />
    </main>
  );
}
