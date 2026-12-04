import PageHero from '../common/pageHero';
import ProjectForm from '../components/start-project/projectForm';
import { startProjectPageContent } from '../data/startProjectData';

export default function StartProject() {
  return (
    <main className="relative w-full overflow-hidden bg-white">
      <PageHero
        title={startProjectPageContent.heroTitle}
        headingId={startProjectPageContent.heroHeadingId}
      />
      <ProjectForm />
    </main>
  );
}
