import type { Locale } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { About } from '@/modules/about';
import { AgentTeam, Connector } from '@/modules/ai';
import { Contact } from '@/modules/contact';
import { Experience } from '@/modules/experience';
import { Hero } from '@/modules/hero';
import {
  BeicosBeer,
  Concepts,
  FaltaUma,
  LigaProVo,
  PagaEu,
} from '@/modules/projects';
import { Nav, PanelController } from '@/modules/shell';

interface HomeProps {
  params: Promise<{ locale: string }>;
}

const Home = async ({ params }: HomeProps) => {
  const { locale } = await params;
  setRequestLocale(locale as Locale);

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Experience />
        <BeicosBeer />
        <PagaEu />
        <LigaProVo />
        <FaltaUma />
        <Concepts />
        <AgentTeam />
        <Connector />
        <About />
        <Contact />
      </main>
      <PanelController />
    </>
  );
};

export default Home;
