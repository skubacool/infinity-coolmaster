import { ReactElement, useEffect } from 'react';
import { useLocation } from 'react-router-dom';

import { useVmScreenFront } from '../../../stores/vm-screen-front';
import Nav from '../../_commons/nav';
import Footer from '../../_commons/footer';
import SectionHero from './sections/section-hero';
import SectionTerms from './sections/section-terms';
import SectionFirstProject from './sections/section-first-project';
import SectionProjects from './sections/section-projects';
import SectionGuarantee from './sections/section-guarantee';
import SectionCompare from './sections/section-compare';
import SectionProcess from './sections/section-process';
import SectionSectors from './sections/section-sectors';
import SectionRoles from './sections/section-roles';
import SectionCompany from './sections/section-company';
import SectionImpact from './sections/section-impact';
import SectionActivities from './sections/section-activities';
import SectionFaq from './sections/section-faq';
import SectionContact from './sections/section-contact';
import SectionPartners from '../../sections/section-partners';

const ScreenFront = (): ReactElement => {
  const { hash } = useLocation();

  const vmScreenFront = useVmScreenFront();
  const { loading, partners = [], projects = [] } = vmScreenFront;

  useEffect(() => {
    if (!vmScreenFront.bind) return;
    vmScreenFront.bind();
  }, [vmScreenFront]);

  useEffect(() => {
    if (loading) return;
    if (!hash) {
      window.scrollTo({ top: 0 });
      return;
    }
    const element = document.getElementById(hash.substring(1));
    if (!element) return;
    const headerOffset = 96;
    const elementPosition = element.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
    window.scrollTo({ top: offsetPosition });
  }, [hash, loading]);

  return (
    <div className="flex flex-col justify-start items-stretch">
      <Nav />
      <SectionHero />
      <SectionTerms />
      {loading || (
        <>
          {/* Case studies replace the first-project panel once they exist. */}
          {projects.length ? <SectionProjects /> : <SectionFirstProject />}
          <SectionGuarantee />
          <SectionCompare />
          <SectionProcess />
          <SectionSectors />
          <SectionRoles />
          <SectionCompany />
          <SectionPartners partners={partners} />
          <SectionImpact />
          <SectionFaq />
          <SectionActivities />
          <SectionContact />
          <Footer />
        </>
      )}
    </div>
  );
};

export default ScreenFront;
