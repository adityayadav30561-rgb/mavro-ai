import { Connect } from '../sections/Connect';
import { CustomerProof } from '../sections/CustomerProof';
import { DemoPanel } from '../blocks/DemoPanel';
import { Explore } from '../sections/Explore';
import { Faq } from '../sections/Faq';
import { Hero } from '../sections/Hero';
import { Implementation } from '../sections/Implementation';
import { Industries } from '../sections/Industries';
import { Showcase } from '../sections/Showcase';
import { Workflow } from '../sections/Workflow';

/*
 * The homepage (route '/'), in the order the story is told. Reorder freely; each section is self-contained.
 * The header, footer and <main> come from Layout.tsx. Since the 2026-12-07 redesign (DES-19) the page has ten
 * sections: Platform intro and Why MAVRO were cut (they repeated Explore, Showcase, Connect and the FAQ).
 *
 *   What it is      Hero            the factory site, what MAVRO is, client logos               #top
 *   What it looks   Showcase        the real interface, as five teams see it                    #product
 *   How it fits     Connect         ERP Connect: works alongside SAP, Oracle, Tally (night)      #connect
 *   What it covers  Explore         Base, Portals, Premium as tabs; featured modules in full    #explore
 *                                   (#modules, #portals and #premium land here and pick the tab)
 *   How it connects Workflow        one order to cash, across seven modules                     #workflow
 *   Who it is for   Industries      shared ends, a middle configured per industry               #industries
 *   How you get it  Implementation  live in 25 to 30 days: the plan and the phases              #implementation
 *   Proof           CustomerProof   customer stories from the deck's slide 23, anonymised (night) #stories
 *                   Faq             questions buyers search for, with FAQPage structured data      #faq
 *                   Demo            the close: demo request form                                #demo
 *
 * Backgrounds follow chapters (user's pick, 2026-12-07): sections that belong together share one background,
 * which changes only when the topic does. Hero white · Showcase paper · Connect night · Explore + Workflow white ·
 * Industries + Implementation paper · Stories night · FAQ + Demo white · footer navy. The second section of a
 * chapter carries `section--cont` (half the top gap). Moving a section means checking its chapter.
 *
 * Module names and packages come from the product deck (data/modules/catalogue.ts); ERP Connect from the connectivity deck.
 */
export function Page() {
  return (
    <>
      <Hero />
      <Showcase />
      <Connect />
      <Explore />
      <Workflow />
      <Industries />
      <Implementation />
      <CustomerProof />
      <Faq />
      <DemoPanel />
    </>
  );
}
