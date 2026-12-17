import type { Html } from '@/types/cityPageWidgets';

/** What every widget of a live city page gets besides its own data */
export interface CityPageContext {
  /** The fixes every page body gets, for one widget's inside: links, photo sizes, the rating, the Nevada copy.
   *  `eager`: how many of its photos load at once */
  polish: (html: string, eager: number) => string;
  /** A rating figure in the site's own rating where the site shows one ("4.9" labelled "Google rating") */
  rating: (figure: Html, label: Html) => Html;
  /** The reviews slot under "Homeowners Love Building With IMKAT.", filled where the site fills it */
  reviews: (slot: string) => string;
  /** The page's own class attribute for a widget, where it differs from the components' */
  classOf: (id: string) => string | undefined;
}
