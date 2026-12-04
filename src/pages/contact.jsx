import PageHero from '../common/pageHero';
import ContactMap from '../components/contact/contactMap';
import ContactSection from '../components/contact/contactSection';
import { contactPageContent } from '../data/contactData';

export default function ContactPage() {
  return (
    <main className="w-full bg-white">
      <PageHero
        title={contactPageContent.heroTitle}
        headingId={contactPageContent.heroHeadingId}
      />
      <ContactMap />
      <ContactSection />
    </main>
  );
}
