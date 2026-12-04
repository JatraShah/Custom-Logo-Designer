import Cover from '../components/home/cover';
import About from '../components/home/about';
import Process from '../components/home/process';
import Portfolio from '../components/home/portfolio';
import Price from '../components/home/price';
import Faq from '../components/home/faq';

export default function Home() {
  return (
    <main>
      <Cover />
      <About />
      <Process />
      <Portfolio />
      <Price />
      <Faq />
    </main>
  );
}
