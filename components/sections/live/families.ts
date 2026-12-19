// The section components of each family of live pages; `common`: those of several. Written by scripts/live-pages.py.
import type { ComponentType } from 'react';
import { SECTIONS as about } from './about';
import { SECTIONS as aduTypes } from './adu-types';
import { SECTIONS as career } from './career';
import { SECTIONS as catalogs } from './catalogs';
import { SECTIONS as cityLists } from './city-lists';
import { SECTIONS as common } from './common';
import { SECTIONS as customize } from './customize';
import { SECTIONS as eventsList } from './events-list';
import { SECTIONS as garageCost } from './garage-cost';
import { SECTIONS as interior } from './interior';
import { SECTIONS as legal } from './legal';
import { SECTIONS as metaLanding } from './meta-landing';
import { SECTIONS as modelLists } from './model-lists';
import { SECTIONS as plans } from './plans';
import { SECTIONS as process } from './process';
import { SECTIONS as questions } from './questions';
import { SECTIONS as refer } from './refer';
import { SECTIONS as serviceSteps } from './service-steps';
import { SECTIONS as thanks } from './thanks';

export const FAMILIES: Record<string, Record<string, ComponentType<never>>> = {
  about,
  'adu-types': aduTypes,
  career,
  catalogs,
  'city-lists': cityLists,
  common,
  customize,
  'events-list': eventsList,
  'garage-cost': garageCost,
  interior,
  legal,
  'meta-landing': metaLanding,
  'model-lists': modelLists,
  plans,
  process,
  questions,
  refer,
  'service-steps': serviceSteps,
  thanks,
};
