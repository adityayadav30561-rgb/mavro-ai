import type { IconName } from '../components/Icon';
import { industries } from './home';
import { catalogue, entryBySlug, modulePage, type CatalogueEntry } from './modules/catalogue';
import type { ModuleSlug } from './modules/slugs';

/*
 * Explore the modules (/explore): a short questionnaire that ends with the visitor's process, from receiving the
 * order to final delivery and payment, and the MAVRO modules that run each step (user, 2026-12-05).
 *
 * Flow: industry -> three tick-box steps -> a short "working on it" moment -> the process -> Next -> the modules.
 * Live: printing and packaging (2026-12-05), agriculture and plantations (2026-12-05); the others show as coming
 * soon. A new industry is one more entry in `flows` (its own steps, stages, words and modules).
 *
 * Facts: each stage names only what its modules do on their own pages (data/modules/content); the process is the
 * usual order-to-payment run of a printer or packaging converter, as on the printing and packaging industry page.
 */

export type ExplorerIndustry = { slug: string; name: string; icon: IconName; who: string; live: boolean };

/** Every industry from the homepage list: those with a flow (which can be picked) first, the rest in list order. */
export const explorerIndustries = (): ExplorerIndustry[] => {
  const all = industries.list.map((i) => ({ slug: i.slug, name: i.name, icon: i.icon, who: i.who, live: i.slug in flows }));
  return [...all.filter((i) => i.live), ...all.filter((i) => !i.live)];
};

export interface Choice {
  id: string;
  label: string;
  note: string;
  icon: IconName;
}

export interface ChoiceStep {
  id: 'make' | 'sell' | 'fix';
  /** The question, as a heading. */
  title: string;
  /** One line under it. */
  hint: string;
  choices: Choice[];
  /** At least this many ticks before Next works. */
  min: number;
}

export interface Stage {
  id: string;
  title: string;
  /** Who does it. */
  team: string;
  /** What happens, in one or two short sentences; a `{word}` is filled from the flow's `words` ("What you make"). */
  text: string;
  modules: ModuleSlug[];
  /** "What to fix first" answers this stage solves. */
  fixes: string[];
  /** An extra line (and its modules) only when this "How you sell" answer is ticked. */
  extra?: { when: string; text: string; modules: ModuleSlug[] }[];
  /** The whole stage only when this "How you sell" answer is ticked (export paperwork, for instance). */
  when?: string;
}

export interface Flow {
  industry: string;
  /** "a print shop", inside sentences. */
  who: string;
  steps: ChoiceStep[];
  stages: Stage[];
  /** Modules under every stage: the books, the people, the reports. */
  underneath: ModuleSlug[];
  /**
   * Words that change with what is made: `{key}` in a stage's title or text becomes the phrases of every ticked
   * "What you make" answer, joined ("plates and dies", "lamination, die-cutting and slitting"). A placeholder at the
   * start of a text is capitalised.
   */
  words: Record<string, Record<string, string>>;
}

const printing: Flow = {
  industry: 'Printing and packaging',
  who: 'a print and packaging business',
  steps: [
    {
      id: 'make',
      title: 'What do you make?',
      hint: 'Tick all that apply.',
      min: 1,
      choices: [
        { id: 'commercial', label: 'Commercial print', note: 'Books, brochures, catalogues, stationery', icon: 'printer' },
        { id: 'cartons', label: 'Cartons and boxes', note: 'Folding cartons, rigid and corrugated boxes', icon: 'inventory' },
        { id: 'labels', label: 'Labels', note: 'Self-adhesive labels and sleeves', icon: 'claims' },
        { id: 'flexible', label: 'Flexible packaging', note: 'Printed films, laminates and pouches', icon: 'layers' },
      ],
    },
    {
      id: 'sell',
      title: 'How do your orders come in?',
      hint: 'Tick all that apply.',
      min: 1,
      choices: [
        { id: 'direct', label: 'Direct from customers', note: 'Brands, publishers and businesses order from you', icon: 'orders' },
        { id: 'channel', label: 'Through distributors or dealers', note: 'Partners place orders for their customers', icon: 'distribution' },
        { id: 'export', label: 'From customers abroad', note: 'Orders billed in other currencies', icon: 'route' },
      ],
    },
    {
      id: 'fix',
      title: 'What should MAVRO fix first?',
      hint: 'Pick what slows you down most. We will mark it in your process.',
      min: 1,
      choices: [
        { id: 'quotes', label: 'Quotes and job costing', note: 'Know the margin before and after each job', icon: 'receipt' },
        { id: 'schedule', label: 'Press and machine planning', note: 'Which job runs on which machine, and when', icon: 'calendar' },
        { id: 'stock', label: 'Paper, board and ink stock', note: 'Never find out on the day of the run', icon: 'warehouse' },
        { id: 'buying', label: 'Buying from suppliers', note: 'Orders, deliveries and bills that match', icon: 'procurement' },
        { id: 'dispatch', label: 'Dispatch and delivery', note: 'E-way bills, vehicles and proof of delivery', icon: 'transport' },
        { id: 'payments', label: 'Billing and collections', note: 'Invoices out on time, payments followed up', icon: 'finance' },
      ],
    },
  ],
  stages: [
    {
      id: 'enquiry',
      title: 'Enquiry and quote',
      team: 'Sales',
      text: 'The customer sends the size, material and quantity. You estimate the job and send a quotation.',
      modules: ['crm', 'order-to-cash'],
      fixes: ['quotes'],
    },
    {
      id: 'order',
      title: 'Order and artwork approval',
      team: 'Sales',
      text: 'The won quotation becomes a sales order, checked against the customer’s credit limit. Artwork goes out for approval, and one approved version is kept with the order.',
      modules: ['order-to-cash', 'document-management'],
      fixes: [],
      extra: [
        { when: 'channel', text: 'Distributors and dealers place orders on their own portal, checked for stock and credit before they reach you.', modules: ['distributor-portal', 'dealer-portal'] },
      ],
    },
    {
      id: 'plan',
      title: 'Job card and machine plan',
      team: 'Planning',
      text: 'The order becomes a job card with its materials and routing. Each job is slotted on a machine by shift, around what is already running.',
      modules: ['production-management', 'ppds'],
      fixes: ['schedule'],
    },
    {
      id: 'material',
      title: 'Paper, board and ink',
      team: 'Purchase and stores',
      text: 'Stock is checked by lot. What is short becomes a purchase order; the delivery is checked at the gate and the supplier’s bill is matched to the order and receipt before payment.',
      modules: ['inventory-management', 'procure-to-pay', 'gate-entry', 'vendor-invoice-management', 'vendor-portal'],
      fixes: ['stock', 'buying'],
    },
    {
      id: 'prepress',
      title: 'Prepress and {tooling}',
      team: 'Prepress',
      text: 'The approved artwork goes to prepress, and {tooling} are made or issued for the job.',
      modules: ['production-management', 'document-management'],
      fixes: [],
    },
    {
      id: 'print',
      title: 'Printing',
      team: 'Production',
      text: 'The job runs on its machine. Output, downtime and rework are recorded shift by shift, so the plan for the rest of the day stays true.',
      modules: ['shop-floor-control', 'production-management'],
      fixes: ['schedule'],
    },
    {
      id: 'finishing',
      title: 'Finishing',
      team: 'Production',
      text: '{finishing}, tracked against the same job card.',
      modules: ['production-management', 'shop-floor-control'],
      fixes: [],
    },
    {
      id: 'quality',
      title: 'Quality check and packing',
      team: 'Quality and stores',
      text: 'The job is checked and released before it is packed, and finished goods go into stock by job and lot.',
      modules: ['production-management', 'inventory-management'],
      fixes: [],
    },
    {
      id: 'dispatch',
      title: 'Dispatch',
      team: 'Stores and logistics',
      text: 'The goods leave with their e-way bill on a vehicle cleared at the gate, and the shipment is followed to the customer.',
      modules: ['transportation-management', 'gate-entry', 'inventory-management'],
      fixes: ['dispatch'],
    },
    {
      id: 'invoice',
      title: 'GST invoice',
      team: 'Accounts',
      text: 'The invoice is raised from what was dispatched, with GST worked out from the transaction.',
      modules: ['order-to-cash', 'accounting'],
      fixes: ['payments'],
      extra: [{ when: 'export', text: 'Export orders are invoiced in the customer’s currency.', modules: [] }],
    },
    {
      id: 'payment',
      title: 'Payment received',
      team: 'Accounts',
      text: 'Payment is matched to the invoice and overdue amounts are followed up. The job closes with its cost and margin in the books.',
      modules: ['order-to-cash', 'accounting'],
      fixes: ['payments', 'quotes'],
    },
  ],
  underneath: ['accounting', 'hrms-and-payroll', 'data-analytics'],
  words: {
    finishing: {
      commercial: 'Folding, binding and trimming',
      cartons: 'Lamination, die-cutting, folding and gluing',
      labels: 'Die-cutting, slitting and rewinding',
      flexible: 'Lamination, slitting and pouch making',
    },
    tooling: { commercial: 'plates', cartons: 'plates and dies', labels: 'plates and dies', flexible: 'cylinders' },
  },
};

/*
 * Agriculture and plantations (user, 2026-12-05): estates, agri-processors and forest-product exporters. Facts: the
 * FSC Portal's plot registry (GPS polygons checked against the deforestation cut-off), offline harvest logs, chain of
 * custody from plot to container and due-diligence packages per shipment; Roster Ledger's rest and overtime checks;
 * Contract Labour Purchase's attendance-reconciled contractor bills; HRMS attendance and payroll with PF and ESI.
 */
const agriculture: Flow = {
  industry: 'Agriculture and plantations',
  who: 'a plantation or agri business',
  steps: [
    {
      id: 'make',
      title: 'What do you grow or process?',
      hint: 'Tick all that apply.',
      min: 1,
      choices: [
        { id: 'estate', label: 'Tea, coffee or spices', note: 'Plantation estates and their factories', icon: 'leaf' },
        { id: 'forest', label: 'Rubber, timber or forest produce', note: 'Latex, wood and other forest products', icon: 'layers' },
        { id: 'fresh', label: 'Fruit, vegetables or flowers', note: 'Fresh produce, graded and packed', icon: 'cart' },
        { id: 'grains', label: 'Grains, pulses or oilseeds', note: 'Cleaned, milled or pressed', icon: 'warehouse' },
      ],
    },
    {
      id: 'sell',
      title: 'Who buys from you?',
      hint: 'Tick all that apply.',
      min: 1,
      choices: [
        { id: 'domestic', label: 'Processors, traders and brands in India', note: 'Contracts and orders billed in rupees', icon: 'orders' },
        { id: 'channel', label: 'Distributors or dealers', note: 'For your own packed products', icon: 'distribution' },
        { id: 'export', label: 'Buyers abroad', note: 'Billed in other currencies, with traceability asked for', icon: 'route' },
      ],
    },
    {
      id: 'fix',
      title: 'What should MAVRO fix first?',
      hint: 'Pick what slows you down most. We will mark it in your process.',
      min: 1,
      choices: [
        { id: 'trace', label: 'Plot records and traceability', note: 'From each plot to every lot and buyer', icon: 'pin' },
        { id: 'workers', label: 'Seasonal workers and wages', note: 'Rosters, attendance and pay on time', icon: 'people' },
        { id: 'inputs', label: 'Fertiliser, chemicals and other inputs', note: 'Bought on time, stock always known', icon: 'procurement' },
        { id: 'lots', label: 'Processing and lots', note: 'Output by lot, lots never mixed', icon: 'production' },
        { id: 'dispatch', label: 'Dispatch and delivery', note: 'E-way bills, vehicles and proof of delivery', icon: 'transport' },
        { id: 'payments', label: 'Billing and collections', note: 'Invoices out on time, payments followed up', icon: 'finance' },
      ],
    },
  ],
  stages: [
    {
      id: 'enquiry',
      title: 'Enquiry and contract',
      team: 'Sales',
      text: 'A buyer asks for a quantity, grade and delivery period. You send a quotation and agree the terms.',
      modules: ['crm', 'order-to-cash'],
      fixes: [],
    },
    {
      id: 'order',
      title: 'Sales order',
      team: 'Sales',
      text: 'The won quotation becomes a sales order, checked against the buyer’s credit limit.',
      modules: ['order-to-cash'],
      fixes: [],
      extra: [
        { when: 'channel', text: 'Distributors and dealers place orders for your packed products on their own portal, checked for stock and credit before they reach you.', modules: ['distributor-portal', 'dealer-portal'] },
      ],
    },
    {
      id: 'workers',
      title: 'Workers for the season',
      team: 'Estate office',
      text: 'Seasonal and contract workers are rostered by estate and shift, with weekly offs, rest gaps and overtime limits checked before the roster goes out. Contractors are billed only for the shifts worked, and wages are paid through payroll with PF and ESI worked out.',
      modules: ['roster-ledger', 'contract-labour-purchase', 'hrms-and-payroll'],
      fixes: ['workers'],
    },
    {
      id: 'inputs',
      title: 'Fertiliser, chemicals and packing',
      team: 'Purchase and stores',
      text: 'Inputs are checked against stock. What is short becomes a purchase order; the delivery is checked at the gate and the supplier’s bill is matched to the order and receipt before payment.',
      modules: ['inventory-management', 'procure-to-pay', 'gate-entry', 'vendor-invoice-management', 'vendor-portal'],
      fixes: ['inputs'],
    },
    {
      id: 'plots',
      title: 'Plots on the map',
      team: 'Field',
      text: 'Every plot is mapped as a GPS polygon in one registry and checked against the deforestation cut-off; a plot that fails is kept out of every lot.',
      modules: ['fsc-portal'],
      fixes: ['trace'],
    },
    {
      id: 'harvest',
      title: 'Harvest logged at the plot',
      team: 'Field',
      text: 'Field teams log each harvest on a phone at the plot, even without signal, and workers’ attendance is marked as the day runs.',
      modules: ['fsc-portal', 'hrms-and-payroll'],
      fixes: ['trace'],
    },
    {
      id: 'processing',
      title: 'Processing',
      team: 'Factory',
      text: '{processing}, with the output recorded against its harvest lot.',
      modules: ['production-management', 'inventory-management'],
      fixes: ['lots'],
    },
    {
      id: 'lots',
      title: 'Quality check and lots',
      team: 'Quality and stores',
      text: 'The product is checked and released, then stored by lot with the plots behind each lot on record, so lots are never mixed.',
      modules: ['production-management', 'inventory-management', 'fsc-portal'],
      fixes: ['lots'],
    },
    {
      id: 'diligence',
      title: 'Chain of custody and due diligence',
      team: 'Exports',
      text: 'For each export shipment, the chain from plot to harvest to lot to container is checked, and the due-diligence package (such as the EU’s deforestation rules ask for) is assembled from the records before the container ships.',
      modules: ['fsc-portal', 'document-management'],
      fixes: ['trace'],
      when: 'export',
    },
    {
      id: 'dispatch',
      title: 'Dispatch',
      team: 'Stores and logistics',
      text: 'The lot leaves with its e-way bill on a vehicle cleared at the gate, and the shipment is followed to the buyer.',
      modules: ['transportation-management', 'gate-entry', 'inventory-management'],
      fixes: ['dispatch'],
    },
    {
      id: 'invoice',
      title: 'GST invoice',
      team: 'Accounts',
      text: 'The invoice is raised from what was dispatched, with GST worked out from the transaction.',
      modules: ['order-to-cash', 'accounting'],
      fixes: ['payments'],
      extra: [{ when: 'export', text: 'Export orders are invoiced in the buyer’s currency.', modules: [] }],
    },
    {
      id: 'payment',
      title: 'Payment received',
      team: 'Accounts',
      text: 'Payment is matched to the invoice and overdue amounts are followed up, and the season’s sales and costs are in the books.',
      modules: ['order-to-cash', 'accounting'],
      fixes: ['payments'],
    },
  ],
  underneath: ['accounting', 'hrms-and-payroll', 'data-analytics'],
  words: {
    processing: {
      estate: 'Drying, sorting and grading',
      forest: 'Processing, drying and grading',
      fresh: 'Washing, sorting, grading and packing',
      grains: 'Cleaning, milling, pressing and packing',
    },
  },
};

export const flows: Record<string, Flow> = { 'printing-packaging': printing, 'agriculture-plantation': agriculture };

/** A catalogue entry's icon: a module's own; portals (which have none) by who uses them. */
export const entryIcon = (entry: CatalogueEntry): IconName =>
  entry.kind === 'module' ? entry.item.icon : entry.slug === 'vendor-portal' ? 'procurement' : 'distribution';

/* ---------- Answers -> result ---------- */

export type Answers = Record<ChoiceStep['id'], string[]>;

export interface ResultStage {
  id: string;
  number: number;
  title: string;
  team: string;
  text: string[];
  modules: CatalogueEntry[];
  /** Solves something the visitor ticked under "What to fix first". */
  priority: boolean;
}

export interface ResultModule {
  entry: CatalogueEntry;
  href: string;
  /** Stage titles it runs, in order. */
  stages: string[];
  priority: boolean;
  /** Why it is here when no stage names it: the books, the people, the reports. */
  underneath: boolean;
}

const list = (words: string[]) => (words.length < 2 ? words.join('') : `${words.slice(0, -1).join(', ')} and ${words[words.length - 1]}`);

/** Union of the phrases for what was ticked, in the order of the choices ("plates and dies" counted once). */
function phrase(map: Record<string, string>, picked: string[], order: string[]) {
  const parts = order.filter((id) => picked.includes(id)).flatMap((id) => map[id].split(/, | and /));
  const unique = [...new Set(parts.map((p) => p.toLowerCase()))];
  return list(unique);
}

export function resolve(flow: Flow, answers: Answers) {
  const makeOrder = flow.steps.find((s) => s.id === 'make')!.choices.map((c) => c.id);
  const made = answers.make.length ? answers.make : makeOrder;
  const words = Object.fromEntries(Object.entries(flow.words).map(([key, map]) => [key, phrase(map, made, makeOrder)]));
  const fill = (s: string) => {
    const filled = s.replace(/\{(\w+)\}/g, (_, key: string) => words[key] ?? key);
    return filled.charAt(0).toUpperCase() + filled.slice(1);
  };

  const shown = flow.stages.filter((stage) => !stage.when || answers.sell.includes(stage.when));
  const stages: ResultStage[] = shown.map((stage, i) => {
    const extras = (stage.extra ?? []).filter((e) => answers.sell.includes(e.when));
    const slugs = [...new Set([...stage.modules, ...extras.flatMap((e) => e.modules)])];
    return {
      id: stage.id,
      number: i + 1,
      title: fill(stage.title),
      team: stage.team,
      text: [fill(stage.text), ...extras.map((e) => e.text)],
      modules: slugs.map(entryBySlug),
      priority: stage.fixes.some((f) => answers.fix.includes(f)),
    };
  });

  const bySlug = new Map<ModuleSlug, ResultModule>();
  for (const stage of stages) {
    for (const entry of stage.modules) {
      const item = bySlug.get(entry.slug) ?? { entry, href: modulePage(entry), stages: [], priority: false, underneath: false };
      item.stages.push(stage.title);
      item.priority ||= stage.priority;
      bySlug.set(entry.slug, item);
    }
  }
  for (const slug of flow.underneath) {
    if (!bySlug.has(slug)) bySlug.set(slug, { entry: entryBySlug(slug), href: modulePage(entryBySlug(slug)), stages: [], priority: false, underneath: true });
  }
  // Catalogue order within each group keeps the list stable however the answers change.
  const order = new Map(catalogue.map((entry, i) => [entry.slug, i]));
  const modules = [...bySlug.values()].sort((a, b) => order.get(a.entry.slug)! - order.get(b.entry.slug)!);
  return { stages, modules };
}

/** Page copy. */
export const explorerPage = {
  seo: {
    title: 'Explore the modules for your business | MAVRO',
    description:
      'A few quick questions, then your process from order to payment and the MAVRO modules for each step. For printing and packaging, and agriculture and plantations.',
  },
  eyebrow: 'Explore the modules',
  intro: {
    title: 'Which industry are you in?',
    hint: 'A few quick questions, then your process from order to payment and the modules that run it.',
  },
  soon: 'Coming soon',
  /** Asked before "What should MAVRO fix first?"; the whole process skips that question (user, 2026-12-05). */
  scope: {
    title: 'Do you want MAVRO for your whole process, or a part of it?',
    hint: 'Either way, we will show you the whole process.',
    choices: [
      { id: 'whole', label: 'The whole process', note: 'From enquiry to payment, every step on one system', icon: 'workflow' as IconName },
      { id: 'part', label: 'A part of it', note: 'Start with what slows you down most, and add the rest later', icon: 'search' as IconName },
    ],
  },
  back: 'Back',
  next: 'Next',
  show: 'Show my process',
  working: ['Reading your answers', 'Mapping your process from order to payment', 'Matching the modules to each step'],
  process: {
    title: 'Your process, from order to payment',
    lead: (who: string) => `This is how an order usually runs in ${who}. Steps marked “Your priority” solve what you ticked.`,
    leadWhole: (who: string) => `This is how an order usually runs in ${who}, and MAVRO runs every step of it.`,
    next: 'Next: see the modules',
  },
  modules: {
    title: 'The modules that run it',
    lead: (count: number) => `${count} modules, one platform and one set of data. Open any module to see its screens.`,
    priority: 'Your priority',
    runs: 'Runs',
    underneath: 'Underneath every step',
    whole: 'Your whole process',
    demo: 'Get a demo of this setup',
    restart: 'Start again',
    processLink: 'Back to the process',
  },
};
