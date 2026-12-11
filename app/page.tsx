import Hero from '@/components/Hero';
import { Header, Motion } from '@/components/Shell';
import { Activities, Rooms, Why } from '@/components/Sections';
import { Contact, Footer, Founder, Gallery } from '@/components/More';

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Rooms />
        <Activities />
        <Why />
        <Founder />
        <Gallery />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
