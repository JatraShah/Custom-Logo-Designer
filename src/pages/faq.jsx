import PageHero from '../common/pageHero';
import Faq from '../components/home/faq';
import { faqPageContent } from '../data/homeData';

export default function FaqPage() {
  return (
    <main className="w-full bg-white">
      <PageHero
        title={faqPageContent.heroTitle}
        headingId={faqPageContent.heroHeadingId}
      />
      <Faq showOffer={false} showSidebar={false} />
    </main>
  );
}
