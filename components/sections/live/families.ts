// The section components of each family of live pages; `common`: those of several. Written by scripts/live-pages.py.
import type { ComponentType } from 'react';
import { SECTIONS as about } from './about';
import { SECTIONS as aduTypes } from './adu-types';
import { SECTIONS as blog } from './blog';
import { SECTIONS as career } from './career';
import { SECTIONS as catalogs } from './catalogs';
import { SECTIONS as citiesByRegion } from './cities-by-region';
import { SECTIONS as cityLists } from './city-lists';
import { SECTIONS as common } from './common';
import { SECTIONS as customize } from './customize';
import { SECTIONS as eventsList } from './events-list';
import { SECTIONS as finance } from './finance';
import { SECTIONS as garageCost } from './garage-cost';
import { SECTIONS as home } from './home';
import { SECTIONS as imkHome } from './imk-home';
import { SECTIONS as interior } from './interior';
import { SECTIONS as investors } from './investors';
import { SECTIONS as landings } from './landings';
import { SECTIONS as legal } from './legal';
import { SECTIONS as metaLanding } from './meta-landing';
import { SECTIONS as modelLists } from './model-lists';
import { SECTIONS as openEvent } from './open-event';
import { SECTIONS as plans } from './plans';
import { SECTIONS as process } from './process';
import { SECTIONS as questions } from './questions';
import { SECTIONS as refer } from './refer';
import { SECTIONS as serviceSteps } from './service-steps';
import { SECTIONS as thanks } from './thanks';
import { SECTIONS as tinyHomes } from './tiny-homes';

export const FAMILIES: Record<string, Record<string, ComponentType<never>>> = {
  about,
  'adu-types': aduTypes,
  blog,
  career,
  catalogs,
  'cities-by-region': citiesByRegion,
  'city-lists': cityLists,
  common,
  customize,
  'events-list': eventsList,
  finance,
  'garage-cost': garageCost,
  home,
  'imk-home': imkHome,
  interior,
  investors,
  landings,
  legal,
  'meta-landing': metaLanding,
  'model-lists': modelLists,
  'open-event': openEvent,
  plans,
  process,
  questions,
  refer,
  'service-steps': serviceSteps,
  thanks,
  'tiny-homes': tinyHomes,
};
