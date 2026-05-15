import Hero from '@/components/sections/Hero';
import Form from '@/components/form/Form';
import BanInfo from '@/components/sections/BanInfo';
import Intrenship from '@/components/sections/Intrenship';
import Logos from '@/components/sections/Logos';
import Built from '@/components/sections/Built';
import Legacy from '@/components/sections/Legacy';
import Outcomes from '@/components/sections/Outcomes';
import Specialisations from '@/components/sections/Specialisations';
import Learn from '@/components/sections/Learn';
import Scholarship from '@/components/sections/Scholarship';
import Campus from '@/components/sections/Campus';
import Business from '@/components/sections/Business';
import Drawn from '@/components/sections/Drawn';
import Story from '@/components/sections/Story';
import SpiritSection from '@/components/sections/Spirit';
import HeroGroupSection from '@/components/sections/HeroGroup';

import '@/styles/responsive.css';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Form />
      <BanInfo />
      <Intrenship />
      <Logos />
      <Built />
      <Legacy />
      <Outcomes />
      <Specialisations />
      <Learn />
      <Scholarship />
      <Campus />
      <Business />
      <Drawn />
      <Story />
      <SpiritSection />
      <HeroGroupSection />
    </>
  );
}