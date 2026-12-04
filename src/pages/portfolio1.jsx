import PageHero from '../common/pageHero';
import PortfolioGrid from '../components/portfolio/portfolioGrid';
import { portfolioPageContent } from '../data/portfolioData';

export default function Portfolio1() {
  return (
    <main className="w-full bg-white">
      <PageHero
        title={portfolioPageContent.heroTitle}
        headingId={portfolioPageContent.heroHeadingId}
      />
      <PortfolioGrid />
    </main>
  );
}
