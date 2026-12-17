// The section components of each live city layout, by section name (the order is the layout's,
// content/city-pages/layouts/<layout>.json)
import type { ComponentType } from 'react';
import type { CityPageLayout } from '@/types/cityPage';
import type { CityPageContext } from './context';
import Hero29170 from './l29170/Hero';
import Trusted29170 from './l29170/Trusted';
import Regulations29170 from './l29170/Regulations';
import Types29170 from './l29170/Types';
import Cost29170 from './l29170/Cost';
import Projects29170 from './l29170/Projects';
import Process29170 from './l29170/Process';
import Reasons29170 from './l29170/Reasons';
import Estimate29170 from './l29170/Estimate';
import Hero7699 from './l7699/Hero';
import Trusted7699 from './l7699/Trusted';
import Stats7699 from './l7699/Stats';
import Models7699 from './l7699/Models';
import Calculator7699 from './l7699/Calculator';
import Slideshow7699 from './l7699/Slideshow';
import Reasons7699 from './l7699/Reasons';
import Types7699 from './l7699/Types';
import Walkthrough7699 from './l7699/Walkthrough';
import Regulations7699 from './l7699/Regulations';
import Projects7699 from './l7699/Projects';
import Process7699 from './l7699/Process';
import Compare7699 from './l7699/Compare';
import Marquee7699 from './l7699/Marquee';
import Financing7699 from './l7699/Financing';
import Reviews7699 from './l7699/Reviews';
import Dream7699 from './l7699/Dream';
import Faq7699 from './l7699/Faq';
import Hero29183 from './l29183/Hero';
import Coverage29183 from './l29183/Coverage';
import Directory29183 from './l29183/Directory';
import Why29183 from './l29183/Why';
import OneTeam29183 from './l29183/OneTeam';
import Estimate29183 from './l29183/Estimate';

/** A section component; its data type is the layout's (types/cityPage.ts) */
export type Section = ComponentType<{ s: never; c: CityPageContext }>;
export const SECTIONS: Record<CityPageLayout, Record<string, Section>> = {
  '29170': {
    hero: Hero29170,
    trusted: Trusted29170,
    regulations: Regulations29170,
    types: Types29170,
    cost: Cost29170,
    projects: Projects29170,
    process: Process29170,
    reasons: Reasons29170,
    estimate: Estimate29170,
  },
  '7699': {
    hero: Hero7699,
    trusted: Trusted7699,
    stats: Stats7699,
    models: Models7699,
    calculator: Calculator7699,
    slideshow: Slideshow7699,
    reasons: Reasons7699,
    types: Types7699,
    walkthrough: Walkthrough7699,
    regulations: Regulations7699,
    projects: Projects7699,
    process: Process7699,
    compare: Compare7699,
    marquee: Marquee7699,
    financing: Financing7699,
    reviews: Reviews7699,
    dream: Dream7699,
    faq: Faq7699,
  },
  '29183': {
    hero: Hero29183,
    coverage: Coverage29183,
    directory: Directory29183,
    why: Why29183,
    oneTeam: OneTeam29183,
    estimate: Estimate29183,
  },
};
