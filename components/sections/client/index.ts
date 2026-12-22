// The sections of the client's own design, by the names the page data uses (scripts/livepages/client.py gives them)
import type { ComponentType } from 'react';
import * as home from './home';
import * as pages from './pages';
import * as places from './places';
import * as svc from './svc';

export const CLIENT: Record<string, ComponentType<never>> = {
  svcHero: svc.SvcHero,
  svcCta: svc.SvcCta,
  split: svc.Split,
  photoGrid: svc.PhotoGrid,
  photoList: svc.PhotoList,
  steps: svc.Steps,
  projectRow: svc.ProjectRow,
  modelRow: svc.ModelRow,
  stats: svc.Stats,
  compare: svc.Compare,
  cases: svc.Cases,
  regions: svc.Regions,
  care: svc.Care,
  officeMap: places.OfficeMap,
  officeList: places.OfficeList,
  coverage: places.Coverage,
  cityAreas: places.CityAreas,
  estimateCard: places.EstimateCard,
  contact: places.Contact,
  intro: home.Intro,
  openHouse: home.OpenHouse,
  interior: home.Interior,
  financing: home.Financing,
  journey: home.Journey,
  legalHero: pages.LegalHero,
  legalText: pages.LegalText,
  thankYou: pages.ThankYou,
  thankYouProjects: svc.ThankYouProjects,
};
