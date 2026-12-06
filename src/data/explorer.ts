import type { IconName } from '../components/Icon';
import { industries } from './home';
import { catalogue, entryBySlug, modulePage, type CatalogueEntry } from './modules/catalogue';
import type { ModuleSlug } from './modules/slugs';

/*
 * Explore the modules (/explore): a short questionnaire that ends with the visitor's process, from receiving the
 * order to final delivery and payment, and the MAVRO modules that run each step (user, 2026-12-05).
 *
 * Flow: industry -> three tick-box steps -> a short "working on it" moment -> the process -> Next -> the modules.
 * Live: every industry. Printing and packaging, agriculture and plantations, copper and metals (2026-12-05); the other
 * ten (2026-12-06). A new industry is one more entry in `flows` (its own steps, stages, words and modules).
 *
 * Facts: each stage names only what its modules do on their own pages (data/modules/content); the process is the
 * usual order-to-payment run of a printer or packaging converter, as on the printing and packaging industry page.
 */

export type ExplorerIndustry = { slug: string; name: string; icon: IconName; who: string; live: boolean };

/** Industries only the explorer offers (not on the homepage list, which has no page for them yet). */
const explorerOnly: Omit<ExplorerIndustry, 'live'>[] = [
  { slug: 'copper-metals', name: 'Copper and metals', icon: 'production', who: 'Copper alloy, rod and component makers' },
];

/** Every industry from the homepage list plus the explorer's own: those with a flow (which can be picked) first. */
export const explorerIndustries = (): ExplorerIndustry[] => {
  const all = [...industries.list, ...explorerOnly].map((i) => ({ slug: i.slug, name: i.name, icon: i.icon, who: i.who, live: i.slug in flows }));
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
  /**
   * The whole stage only when this answer (or one of these) is ticked under "How you sell" or "What you make": export
   * paperwork, for instance. Answer ids are unique across the two questions of a flow.
   */
  when?: string | string[];
  /** What this step needs that MAVRO does not do yet: shown as "Coming soon", never as a module (user, 2026-12-05). */
  soon?: Soon[];
}

/** A capability on the way: a name and one line on what it will do. */
export interface Soon {
  name: string;
  text: string;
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
        { id: 'sugarcane', label: 'Sugarcane', note: 'Grown, harvested and sent for crushing', icon: 'leaf' },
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
      sugarcane: 'Cane weighing, crushing and processing',
    },
  },
};

/*
 * Copper and metals (user, 2026-12-05): cathode in; copper alloys, rods, machined parts, contacts, short-circuit rings
 * and end bars out, for switchgear, motor and power equipment makers (the user's notes on the demo client's products).
 * "We will show them that we have these modules, and if there are some that we don't have, we will mark them coming
 * soon": each stage names what its modules do on their own pages (gate weighbridge checks, price-variance blocks, QC
 * release queue, shift schedules with changeovers, scrap and downtime by work order, credit checks, GST e-invoice on
 * dispatch); what copper needs beyond that (metal-linked pricing, heats, mill test certificates, metal balance, die
 * life, customer metal) is `soon`. No client is named on the page.
 */
const copper: Flow = {
  industry: 'Copper and metals',
  who: 'a copper alloy and components maker',
  steps: [
    {
      id: 'make',
      title: 'What do you make?',
      hint: 'Tick all that apply.',
      min: 1,
      choices: [
        { id: 'alloys', label: 'Copper and copper-alloy rods and bars', note: 'Such as CuCr, CuCrZr, CuNi2Si, CuNi and silver-bearing copper', icon: 'flask' },
        { id: 'machined', label: 'Precision-machined components', note: 'Made to the customer’s drawing', icon: 'wrench' },
        { id: 'contacts', label: 'Contacts and contact assemblies', note: 'For switchgear and breakers', icon: 'link' },
        { id: 'motor', label: 'Short-circuit rings and end bars', note: 'For industrial motors', icon: 'production' },
      ],
    },
    {
      id: 'sell',
      title: 'Who buys from you?',
      hint: 'Tick all that apply.',
      min: 1,
      choices: [
        { id: 'direct', label: 'Switchgear, motor and power equipment makers', note: 'Orders and contracts billed in rupees', icon: 'orders' },
        { id: 'sectors', label: 'Railways, automotive, defence or aerospace', note: 'Parts made to their drawings and specifications', icon: 'route' },
        { id: 'channel', label: 'Distributors or dealers', note: 'Stock sold on through your channel', icon: 'distribution' },
        { id: 'export', label: 'Buyers abroad', note: 'Billed in other currencies', icon: 'transport' },
      ],
    },
    {
      id: 'fix',
      title: 'What should MAVRO fix first?',
      hint: 'Pick what slows you down most. We will mark it in your process.',
      min: 1,
      choices: [
        { id: 'quotes', label: 'Quotes and orders', note: 'Quoted fast, credit checked before you commit', icon: 'sales' },
        { id: 'buying', label: 'Buying cathode and materials', note: 'Agreed prices, bills matched before payment', icon: 'procurement' },
        { id: 'weight', label: 'Weight at the gate', note: 'Every truck weighed and matched to its papers', icon: 'gate' },
        { id: 'plant', label: 'Planning and the shop floor', note: 'Shifts, output, scrap and downtime', icon: 'production' },
        { id: 'quality', label: 'Testing and release', note: 'No lot leaves without its checks', icon: 'quality' },
        { id: 'scrap', label: 'Scrap and stock by lot', note: 'Where every lot and its scrap went', icon: 'inventory' },
        { id: 'dispatch', label: 'Dispatch and e-way bills', note: 'Vehicles cleared and followed to the buyer', icon: 'transport' },
        { id: 'payments', label: 'Billing and collections', note: 'E-invoices on dispatch, overdue followed up', icon: 'finance' },
      ],
    },
  ],
  stages: [
    {
      id: 'enquiry',
      title: 'Enquiry and quote',
      team: 'Sales',
      text: 'A buyer asks for a size, grade, quantity and delivery date. You send a quotation and follow it to an order.',
      modules: ['crm', 'order-to-cash'],
      fixes: ['quotes'],
      soon: [{ name: 'Metal-linked pricing', text: 'Quotes priced on the LME or MCX copper rate plus your premium and conversion charge.' }],
    },
    {
      id: 'order',
      title: 'Sales order',
      team: 'Sales',
      text: 'The won quotation becomes a sales order, checked against the buyer’s credit limit.',
      modules: ['order-to-cash'],
      fixes: ['quotes'],
      extra: [
        { when: 'channel', text: 'Distributors and dealers place orders on their own portal, checked for stock and credit before they reach you.', modules: ['distributor-portal', 'dealer-portal'] },
      ],
    },
    {
      id: 'plan',
      title: 'Production plan',
      team: 'Planning',
      text: 'Orders become work orders with their bill of materials and routing, scheduled by shift on each line with changeovers planned.',
      modules: ['production-management', 'ppds'],
      fixes: ['plant'],
    },
    {
      id: 'materials',
      title: 'Cathode and other materials',
      team: 'Purchase',
      text: 'Cathode, alloying metals and consumables are bought on rate contracts or quotes compared on landed cost. A supplier bill above the agreed price is blocked from payment.',
      modules: ['procure-to-pay', 'vendor-invoice-management', 'vendor-portal'],
      fixes: ['buying'],
      soon: [
        { name: 'Metal-linked purchase pricing', text: 'Cathode bought at the exchange rate of the day, with the supplier’s premium kept apart.' },
        { name: 'Customer-owned metal', text: 'Metal sent by customers for conversion, tracked apart from your own and billed as job work.' },
      ],
    },
    {
      id: 'gate',
      title: 'Weighed at the gate',
      team: 'Security and stores',
      text: 'Each truck is weighed, and the invoice, e-way bill and weighbridge must agree before unloading; a shortfall goes to the buyer to decide. The material is received into stock by lot.',
      modules: ['gate-entry', 'inventory-management'],
      fixes: ['weight'],
    },
    {
      id: 'melting',
      title: 'Melting and casting',
      team: 'Plant',
      text: 'Output, yield, scrap and downtime are recorded against the work order shift by shift. A breakdown is raised as a maintenance order.',
      modules: ['production-management', 'shop-floor-control', 'asset-management'],
      fixes: ['plant'],
      soon: [{ name: 'Heat records', text: 'A heat number for every melt, with its furnace charge, carried to every coil and bundle made from it.' }],
    },
    {
      id: 'forming',
      title: 'Forming and machining',
      team: 'Plant',
      text: '{forming}: each operation is signed off in sequence, with output, scrap and rework recorded as the shift runs.',
      modules: ['shop-floor-control', 'production-management'],
      fixes: ['plant'],
      soon: [{ name: 'Die and tooling life', text: 'Each die’s use counted against its life, so it is changed before it spoils a run.' }],
    },
    {
      id: 'testing',
      title: 'Testing and release',
      team: 'Quality',
      text: 'Every lot waits for its checks. An out-of-spec result blocks it until QA decides, and no lot reaches finished goods without its certificate.',
      modules: ['production-management', 'inventory-management'],
      fixes: ['quality'],
      soon: [{ name: 'Mill test certificates', text: 'The test certificate for each lot printed for the buyer and sent with the dispatch.' }],
    },
    {
      id: 'scrap',
      title: 'Scrap and stock by lot',
      team: 'Stores',
      text: 'Scrap and rework are recorded by work order, and stock is held by lot as raw material, work in progress and finished goods.',
      modules: ['inventory-management', 'production-management'],
      fixes: ['scrap'],
      soon: [
        { name: 'Metal balance', text: 'Copper in against copper out, scrap and loss, by heat and by order.' },
        { name: 'Scrap remelting and sales', text: 'Scrap sent back to the furnace or sold, with its weight and value on record.' },
      ],
    },
    {
      id: 'dispatch',
      title: 'Packing and dispatch',
      team: 'Stores and logistics',
      text: 'Stock is allocated to the order by batch, and the vehicle is cleared at the gate and leaves with its e-way bill.',
      modules: ['order-to-cash', 'gate-entry', 'transportation-management'],
      fixes: ['dispatch'],
    },
    {
      id: 'invoice',
      title: 'GST invoice',
      team: 'Accounts',
      text: 'The GST e-invoice is raised on dispatch.',
      modules: ['order-to-cash', 'accounting'],
      fixes: ['payments'],
      extra: [{ when: 'export', text: 'Export orders are invoiced in the buyer’s currency.', modules: [] }],
      soon: [{ name: 'Final price settlement', text: 'A provisional invoice on dispatch, settled when the metal price is fixed.' }],
    },
    {
      id: 'payment',
      title: 'Payment received',
      team: 'Accounts',
      text: 'Payment is matched to the invoice, and overdue amounts are followed up by how late they are.',
      modules: ['order-to-cash', 'accounting'],
      fixes: ['payments'],
      soon: [{ name: 'Margin per kilo', text: 'Each order’s margin split into metal cost and conversion cost, per kilo.' }],
    },
  ],
  underneath: ['accounting', 'hrms-and-payroll', 'asset-management', 'data-analytics'],
  words: {
    forming: {
      alloys: 'Extrusion, drawing and heat treatment',
      machined: 'Cutting, machining and finishing',
      contacts: 'Machining, brazing and assembly',
      motor: 'Forming, machining and brazing',
    },
  },
};

/*
 * Manufacturing (user, 2026-12-06: "continue adding other industries, one by one"): OEM suppliers and multi-line
 * plants. Facts from the module pages: BOM and routing, operations signed off in sequence, the QC release queue for
 * incoming, in-process and final lots (Production Management); the line Gantt with changeovers and the MRP run that
 * turns shortages into purchase proposals (PPDS); the live work-centre board, downtime and rework approved before the
 * shift closes (Shop Floor Control); breakdowns turned into maintenance orders, preventive maintenance and calibration
 * (Asset Management); weighbridge and documents matched at the gate (Gate Entry); price-variance blocks (P2P).
 */
const manufacturing: Flow = {
  industry: 'Manufacturing',
  who: 'a manufacturing plant',
  steps: [
    {
      id: 'make',
      title: 'What do you make?',
      hint: 'Tick all that apply.',
      min: 1,
      choices: [
        { id: 'parts', label: 'Machined and fabricated parts', note: 'Made to drawing for OEMs', icon: 'wrench' },
        { id: 'assemblies', label: 'Assemblies and equipment', note: 'Built from many parts and sub-assemblies', icon: 'bom' },
        { id: 'castings', label: 'Castings, forgings or moulded parts', note: 'Made in batches from raw material', icon: 'production' },
        { id: 'products', label: 'Products made to stock', note: 'Sold under your own brand', icon: 'layers' },
      ],
    },
    {
      id: 'sell',
      title: 'Who buys from you?',
      hint: 'Tick all that apply.',
      min: 1,
      choices: [
        { id: 'oem', label: 'OEMs and industrial buyers', note: 'Orders and schedules billed in rupees', icon: 'orders' },
        { id: 'channel', label: 'Distributors or dealers', note: 'Stock sold on through your channel', icon: 'distribution' },
        { id: 'export', label: 'Buyers abroad', note: 'Billed in other currencies', icon: 'transport' },
      ],
    },
    {
      id: 'fix',
      title: 'What should MAVRO fix first?',
      hint: 'Pick what slows you down most. We will mark it in your process.',
      min: 1,
      choices: [
        { id: 'quotes', label: 'Quotes and orders', note: 'Quoted fast, credit checked before you commit', icon: 'sales' },
        { id: 'planning', label: 'Planning and scheduling', note: 'Lines, changeovers and material in one plan', icon: 'calendar' },
        { id: 'buying', label: 'Buying and suppliers', note: 'Agreed prices, bills matched before payment', icon: 'procurement' },
        { id: 'floor', label: 'The shop floor', note: 'Output, downtime and rework by shift', icon: 'production' },
        { id: 'machines', label: 'Machines and maintenance', note: 'Breakdowns fixed, servicing on time', icon: 'wrench' },
        { id: 'quality', label: 'Quality and release', note: 'No lot moves on without its checks', icon: 'quality' },
        { id: 'dispatch', label: 'Dispatch and e-way bills', note: 'Vehicles cleared and followed to the buyer', icon: 'transport' },
        { id: 'payments', label: 'Billing and collections', note: 'Invoices out on time, overdue followed up', icon: 'finance' },
      ],
    },
  ],
  stages: [
    {
      id: 'enquiry',
      title: 'Enquiry and quote',
      team: 'Sales',
      text: 'A buyer sends a drawing or a part number with quantities and dates. You send a quotation and follow it to an order.',
      modules: ['crm', 'order-to-cash'],
      fixes: ['quotes'],
    },
    {
      id: 'order',
      title: 'Sales order',
      team: 'Sales',
      text: 'The won quotation becomes a sales order, checked against the buyer’s credit limit.',
      modules: ['order-to-cash'],
      fixes: ['quotes'],
      extra: [
        { when: 'channel', text: 'Distributors and dealers place orders on their own portal, checked for stock and credit before they reach you.', modules: ['distributor-portal', 'dealer-portal'] },
      ],
    },
    {
      id: 'plan',
      title: 'Production plan',
      team: 'Planning',
      text: 'Orders become work orders with their bill of materials and routing, sequenced on each line with changeovers taken into account. The material run turns shortages into purchase proposals.',
      modules: ['production-management', 'ppds'],
      fixes: ['planning'],
    },
    {
      id: 'buying',
      title: 'Materials and suppliers',
      team: 'Purchase',
      text: 'Quotes for {bought} are compared on landed cost and delivery, and the purchase order goes out. A supplier bill above the agreed price is blocked from payment; suppliers keep their documents and see their orders on their own portal.',
      modules: ['procure-to-pay', 'vendor-invoice-management', 'vendor-portal'],
      fixes: ['buying'],
    },
    {
      id: 'gate',
      title: 'Received and inspected',
      team: 'Stores and quality',
      text: 'The truck is weighed and its invoice and e-way bill checked against the order at the gate. Each incoming lot waits for its quality check before it goes into stock.',
      modules: ['gate-entry', 'inventory-management', 'production-management'],
      fixes: ['buying'],
    },
    {
      id: 'floor',
      title: 'Production on the shop floor',
      team: 'Shop floor',
      text: '{process} run on a live work-centre board: operations are signed off in sequence, and output, downtime and rework are recorded and approved before the shift is closed.',
      modules: ['shop-floor-control', 'production-management'],
      fixes: ['floor'],
    },
    {
      id: 'machines',
      title: 'Machines and maintenance',
      team: 'Maintenance',
      text: 'A breakdown becomes a maintenance order, and preventive maintenance and calibration are planned, so a machine that is due cannot be used.',
      modules: ['asset-management', 'shop-floor-control'],
      fixes: ['machines'],
    },
    {
      id: 'quality',
      title: 'Quality check and release',
      team: 'Quality',
      text: 'In-process and final lots wait in the release queue. An out-of-spec result blocks the lot until QA decides, and nothing reaches finished goods without its certificate.',
      modules: ['production-management', 'inventory-management'],
      fixes: ['quality'],
    },
    {
      id: 'stock',
      title: 'Finished goods',
      team: 'Stores',
      text: 'Finished goods are held by batch, lot or serial in each store, with cycle counts and every adjustment approved.',
      modules: ['inventory-management'],
      fixes: [],
    },
    {
      id: 'dispatch',
      title: 'Dispatch',
      team: 'Stores and logistics',
      text: 'Stock is allocated to the order by batch, loads are built, and the vehicle is cleared at the gate with its e-way bill and followed to delivery.',
      modules: ['order-to-cash', 'gate-entry', 'transportation-management'],
      fixes: ['dispatch'],
    },
    {
      id: 'invoice',
      title: 'GST invoice',
      team: 'Accounts',
      text: 'The GST invoice is raised from what was dispatched.',
      modules: ['order-to-cash', 'accounting'],
      fixes: ['payments'],
      extra: [{ when: 'export', text: 'Export orders are invoiced in the buyer’s currency.', modules: [] }],
    },
    {
      id: 'payment',
      title: 'Payment received',
      team: 'Accounts',
      text: 'Payment is matched to the invoice, and overdue amounts are followed up by how late they are.',
      modules: ['order-to-cash', 'accounting'],
      fixes: ['payments'],
    },
  ],
  underneath: ['accounting', 'hrms-and-payroll', 'data-analytics'],
  words: {
    bought: {
      parts: 'Raw material and tooling',
      assemblies: 'Bought-out parts',
      castings: 'Raw material',
      products: 'Raw material and packing',
    },
    process: {
      parts: 'Machining and fabrication',
      assemblies: 'Assembly and testing',
      castings: 'Casting, forging and moulding',
      products: 'Production and packing',
    },
  },
};

/*
 * Distribution (2026-12-06): dealer, distributor and retail networks. Facts from the module pages: territory
 * assignment of qualified leads (CRM); beat plans, call reporting with location and orders taken in the market (Sales
 * Force Automation); schemes applied at order entry and claims checked against the bills (Scheme and Rebate); the
 * distributor order builder, the dealer replenishment planner and the retailer app (portals); one feed for online
 * orders (E-commerce Integration); scan-confirmed inbound, putaway and pick waves (Warehouse Management); multi-drop
 * loads, e-way bills and proof of delivery (Transportation Management); vehicle running costs (Fleet Management).
 */
const distribution: Flow = {
  industry: 'Distribution',
  who: 'a distribution business',
  steps: [
    {
      id: 'make',
      title: 'What do you distribute?',
      hint: 'Tick all that apply.',
      min: 1,
      choices: [
        { id: 'fmcg', label: 'FMCG and consumer goods', note: 'Fast-moving, many outlets, batches and expiry', icon: 'cart' },
        { id: 'durables', label: 'Electricals, hardware or building products', note: 'Through dealers and counters', icon: 'building' },
        { id: 'industrial', label: 'Industrial supplies and spares', note: 'To plants, contractors and institutions', icon: 'wrench' },
        { id: 'brand', label: 'Your own brand', note: 'You make it and run the channel', icon: 'layers' },
      ],
    },
    {
      id: 'sell',
      title: 'Who buys from you?',
      hint: 'Tick all that apply.',
      min: 1,
      choices: [
        { id: 'distributors', label: 'Distributors and stockists', note: 'Primary orders by depot', icon: 'distribution' },
        { id: 'dealers', label: 'Dealers and retailers', note: 'Secondary and counter sales', icon: 'cart' },
        { id: 'institutions', label: 'Institutions and projects', note: 'Direct orders on credit', icon: 'orders' },
        { id: 'online', label: 'Marketplaces and your online store', note: 'Orders from online channels', icon: 'link' },
      ],
    },
    {
      id: 'fix',
      title: 'What should MAVRO fix first?',
      hint: 'Pick what slows you down most. We will mark it in your process.',
      min: 1,
      choices: [
        { id: 'field', label: 'Field sales and beat plans', note: 'Every outlet covered, every call on record', icon: 'pin' },
        { id: 'orders', label: 'Channel orders', note: 'Off phone and email, checked before they come in', icon: 'orders' },
        { id: 'schemes', label: 'Schemes and claims', note: 'Applied on the order, claims checked before paying', icon: 'scheme' },
        { id: 'stock', label: 'Stock and warehouses', note: 'Right stock, every bin and batch known', icon: 'warehouse' },
        { id: 'delivery', label: 'Picking and delivery', note: 'Loads planned, every drop proved', icon: 'transport' },
        { id: 'payments', label: 'Credit and collections', note: 'Exposure checked, overdue followed up', icon: 'finance' },
      ],
    },
  ],
  stages: [
    {
      id: 'leads',
      title: 'New outlets and leads',
      team: 'Sales',
      text: 'New dealers, retailers and institutional leads are de-duplicated, qualified on credit and GST signals, and assigned by territory.',
      modules: ['crm'],
      fixes: ['field'],
    },
    {
      id: 'beat',
      title: 'Beat plans and market orders',
      team: 'Field sales',
      text: 'Reps follow beat plans built from each outlet’s potential, report calls with their location, and take orders in the market for approval.',
      modules: ['sales-force-automation'],
      fixes: ['field'],
    },
    {
      id: 'channel',
      title: 'Channel orders',
      team: 'Channel partners',
      text: 'Orders come in from your channel, checked before they reach you.',
      modules: [],
      fixes: ['orders'],
      when: ['distributors', 'dealers', 'online'],
      extra: [
        { when: 'distributors', text: 'Distributors order on their portal, with schemes, stock, credit and shelf life checked.', modules: ['distributor-portal'] },
        { when: 'dealers', text: 'Dealers get suggested orders from their offtake; retailers order on an app.', modules: ['dealer-portal', 'retailer-portal'] },
        { when: 'online', text: 'Online orders arrive in one feed and go to the nearest warehouse with stock.', modules: ['ecommerce-integration'] },
      ],
    },
    {
      id: 'order',
      title: 'Sales order and schemes',
      team: 'Sales office',
      text: 'Each order is priced and its schemes applied as it is entered, and the buyer’s credit exposure is checked.',
      modules: ['order-to-cash', 'scheme-and-rebate'],
      fixes: ['orders', 'schemes'],
    },
    {
      id: 'buying',
      title: 'Buying stock',
      team: 'Purchase',
      text: 'What is running short becomes a purchase order. The supplier’s bill is matched to the order and the receipt, and a price above the agreed rate is blocked from payment.',
      modules: ['procure-to-pay', 'vendor-invoice-management'],
      fixes: ['stock'],
    },
    {
      id: 'inbound',
      title: 'Received at the warehouse',
      team: 'Warehouse',
      text: 'The vehicle is checked at the gate, and the goods are guided from the dock through sampling to a suggested bin, every move confirmed by scan.',
      modules: ['gate-entry', 'warehouse-management'],
      fixes: ['stock'],
    },
    {
      id: 'stock',
      title: 'Stock by batch and bin',
      team: 'Warehouse',
      text: 'Stock is held by batch and bin in every warehouse, with reorder and expiry signals, cycle counts, and every write-off approved.',
      modules: ['inventory-management', 'warehouse-management'],
      fixes: ['stock'],
    },
    {
      id: 'pick',
      title: 'Allocation, picking and packing',
      team: 'Warehouse',
      text: 'Orders are allocated by batch and shelf life, then picked in waves, packed and staged for dispatch.',
      modules: ['order-to-cash', 'warehouse-management'],
      fixes: ['delivery'],
    },
    {
      id: 'delivery',
      title: 'Delivery',
      team: 'Logistics',
      text: 'Orders are combined into multi-drop loads, each vehicle leaves with its e-way bill, and the trip is tracked to proof of delivery. Your own vehicles’ fuel, tolls and repairs add up to their running cost.',
      modules: ['transportation-management', 'fleet-management', 'gate-entry'],
      fixes: ['delivery'],
    },
    {
      id: 'invoice',
      title: 'GST invoice',
      team: 'Accounts',
      text: 'The GST invoice is raised from what was dispatched.',
      modules: ['order-to-cash', 'accounting'],
      fixes: ['payments'],
    },
    {
      id: 'collections',
      title: 'Collections',
      team: 'Accounts',
      text: 'Payments are matched to invoices, and overdue amounts are followed up by how late they are.',
      modules: ['order-to-cash', 'accounting'],
      fixes: ['payments'],
    },
    {
      id: 'claims',
      title: 'Scheme claims settled',
      team: 'Trade marketing and accounts',
      text: 'Scheme, expiry, damage and rate-difference claims are checked against the scheme and the bills behind them before a credit note is issued.',
      modules: ['scheme-and-rebate'],
      fixes: ['schemes'],
      extra: [
        { when: 'distributors', text: 'Distributors raise their claims on their portal.', modules: ['distributor-portal'] },
        { when: 'dealers', text: 'Dealer claims for retailer schemes are checked against the retailer bills.', modules: ['dealer-portal'] },
      ],
    },
  ],
  underneath: ['accounting', 'hrms-and-payroll', 'data-analytics'],
  words: {},
};

/*
 * Pharma and healthcare (2026-12-06): GMP-regulated, multi-plant manufacturing. Facts from the module pages: batch
 * records with stage sign-offs and yields, QC release with CoA, assay and dissolution (Production Management);
 * operators checked against their training (Shop Floor Control, Learning Management); vendor audits whose findings
 * become CAPAs and e-signed quality agreements (MVLens); receipt QC sampling, quarantine, FEFO and cold-room control
 * (Warehouse Management); FEFO and shelf-life rules at allocation (Order to Cash); one effective version of each SOP
 * (Document Management); complaints tied to the batch record and adverse events to pharmacovigilance (Customer
 * Service); audits with CAPAs closed on verified effectiveness (Audit Management).
 */
const pharma: Flow = {
  industry: 'Pharma and healthcare',
  who: 'a pharma or healthcare manufacturer',
  steps: [
    {
      id: 'make',
      title: 'What do you make?',
      hint: 'Tick all that apply.',
      min: 1,
      choices: [
        { id: 'formulations', label: 'Tablets, capsules, liquids or injectables', note: 'Finished formulations', icon: 'flask' },
        { id: 'api', label: 'APIs and bulk drugs', note: 'Made in batches for formulators', icon: 'layers' },
        { id: 'devices', label: 'Medical devices and consumables', note: 'Moulded, assembled and sterilised', icon: 'shield' },
        { id: 'nutra', label: 'Nutraceuticals and OTC products', note: 'Blended, filled and packed', icon: 'leaf' },
      ],
    },
    {
      id: 'sell',
      title: 'Who buys from you?',
      hint: 'Tick all that apply.',
      min: 1,
      choices: [
        { id: 'distributors', label: 'Distributors and stockists', note: 'C&F agents, stockists and chemists', icon: 'distribution' },
        { id: 'institutions', label: 'Hospitals and institutions', note: 'Tenders and rate contracts', icon: 'building' },
        { id: 'brands', label: 'Brand owners', note: 'You make for them under contract', icon: 'orders' },
        { id: 'export', label: 'Buyers abroad', note: 'Billed in other currencies', icon: 'transport' },
      ],
    },
    {
      id: 'fix',
      title: 'What should MAVRO fix first?',
      hint: 'Pick what slows you down most. We will mark it in your process.',
      min: 1,
      choices: [
        { id: 'batch', label: 'Batch records', note: 'Every stage signed off, yields on record', icon: 'production' },
        { id: 'qc', label: 'QC and release', note: 'Nothing moves on before QC releases it', icon: 'quality' },
        { id: 'suppliers', label: 'Supplier approval and audits', note: 'Qualified vendors, findings closed', icon: 'procurement' },
        { id: 'training', label: 'SOPs and training', note: 'One effective version, every operator trained', icon: 'people' },
        { id: 'expiry', label: 'Expiry and FEFO', note: 'Short-dated stock caught before it ships', icon: 'warehouse' },
        { id: 'complaints', label: 'Complaints and inspections', note: 'Traced to the batch, CAPAs closed', icon: 'shield' },
        { id: 'payments', label: 'Billing and collections', note: 'Invoices out on time, overdue followed up', icon: 'finance' },
      ],
    },
  ],
  stages: [
    {
      id: 'order',
      title: 'Sales order',
      team: 'Sales',
      text: 'Orders are checked against the buyer’s credit limit as they are entered.',
      modules: ['order-to-cash'],
      fixes: ['payments'],
      extra: [
        { when: 'distributors', text: 'Distributors order on their portal, with stock, credit and shelf life checked before they submit.', modules: ['distributor-portal'] },
      ],
    },
    {
      id: 'plan',
      title: 'Batch plan',
      team: 'Planning',
      text: 'Orders become batches on each line with changeovers planned, and the material run turns shortages into purchase proposals.',
      modules: ['ppds', 'production-management'],
      fixes: ['batch'],
    },
    {
      id: 'vendors',
      title: 'Approved suppliers',
      team: 'Quality and purchase',
      text: 'Suppliers register and are verified on their portal. They are audited against a checklist, findings become CAPAs the supplier answers, and quality agreements are e-signed.',
      modules: ['vendor-portal', 'mvlens-vendor-audit'],
      fixes: ['suppliers'],
    },
    {
      id: 'buying',
      title: 'Materials bought',
      team: 'Purchase',
      text: 'Purchase orders go to approved suppliers, and a bill above the agreed price is blocked from payment.',
      modules: ['procure-to-pay', 'vendor-invoice-management'],
      fixes: ['suppliers'],
    },
    {
      id: 'receipt',
      title: 'Received and quarantined',
      team: 'Stores and QC',
      text: 'The delivery is checked at the gate, counted and sampled, and each lot waits in quarantine until QC releases it.',
      modules: ['gate-entry', 'warehouse-management', 'production-management'],
      fixes: ['qc'],
    },
    {
      id: 'batch',
      title: 'Batch manufacturing',
      team: 'Production',
      text: '{process} are recorded in the batch record, each stage signed off with its yield. Operators are checked against their training before they are put on a line.',
      modules: ['production-management', 'shop-floor-control', 'learning-management'],
      fixes: ['batch', 'training'],
    },
    {
      id: 'qc',
      title: 'QC release',
      team: 'Quality',
      text: 'Each batch is released with its CoA, assay and dissolution results. An out-of-spec result blocks it until QA decides.',
      modules: ['production-management'],
      fixes: ['qc'],
    },
    {
      id: 'sops',
      title: 'SOPs and training records',
      team: 'Quality',
      text: 'Each SOP and specification has one effective version. Training is set by role, with the evidence an inspection expects.',
      modules: ['document-management', 'learning-management'],
      fixes: ['training'],
    },
    {
      id: 'warehouse',
      title: 'Warehouse and expiry',
      team: 'Warehouse',
      text: 'Stock is held by batch and bin with an expiry watch, quarantine and cold-room control, and issued first-expiry-first-out.',
      modules: ['warehouse-management', 'inventory-management'],
      fixes: ['expiry'],
    },
    {
      id: 'dispatch',
      title: 'Dispatch',
      team: 'Warehouse and logistics',
      text: 'Order lines are allocated under FEFO and shelf-life rules, so short-dated stock is caught before it ships; the vehicle leaves with its e-way bill.',
      modules: ['order-to-cash', 'transportation-management', 'gate-entry'],
      fixes: ['expiry'],
    },
    {
      id: 'invoice',
      title: 'Invoice and payment',
      team: 'Accounts',
      text: 'The GST invoice is raised from what was dispatched; payment is matched to it and overdue amounts are followed up.',
      modules: ['order-to-cash', 'accounting'],
      fixes: ['payments'],
      extra: [{ when: 'export', text: 'Export orders are invoiced in the buyer’s currency.', modules: [] }],
    },
    {
      id: 'complaints',
      title: 'Complaints and audits',
      team: 'Quality',
      text: 'A complaint is traced to its batch record and QC evidence, adverse events go to pharmacovigilance in time, and audit findings become CAPAs closed only when they work.',
      modules: ['customer-service', 'audit-management'],
      fixes: ['complaints'],
    },
  ],
  underneath: ['accounting', 'hrms-and-payroll', 'data-analytics'],
  words: {
    process: {
      formulations: 'Dispensing, granulation, compression, filling and packing',
      api: 'Reactions, isolation and drying',
      devices: 'Moulding, assembly and sterilisation',
      nutra: 'Blending, filling and packing',
    },
  },
};

/*
 * IT and professional services (2026-12-06): software, IT services and consulting firms. Facts from the module pages:
 * lead qualification and territory assignment (CRM); contracts with one effective version and expiry alerts (Document
 * Management); milestone plans against a baseline, slippage with its cause and owner, change requests with their cost
 * and time impact routed by delegation (Project Management); onboarding from offer to day one and payroll with PF,
 * ESI, PT and TDS (HRMS); training by role (Learning Management); trips checked against entitlements and claims
 * settled in payroll (Travel and Expense); renewals priced from plan, tier and usage, and dunning for failed payments
 * (Subscription Management); budgets, reforecasts and variance alerts (Cost Forecasting).
 */
const itServices: Flow = {
  industry: 'IT and professional services',
  who: 'an IT or professional services firm',
  steps: [
    {
      id: 'make',
      title: 'What do you deliver?',
      hint: 'Tick all that apply.',
      min: 1,
      choices: [
        { id: 'projects', label: 'Software projects', note: 'Built and delivered to a plan', icon: 'workflow' },
        { id: 'managed', label: 'Managed services and support', note: 'Run for clients month after month', icon: 'headset' },
        { id: 'saas', label: 'A software product or SaaS', note: 'Sold on plans and renewals', icon: 'rocket' },
        { id: 'consulting', label: 'Consulting and advisory', note: 'Engagements billed by the work done', icon: 'people' },
      ],
    },
    {
      id: 'sell',
      title: 'Where are your clients?',
      hint: 'Tick all that apply.',
      min: 1,
      choices: [
        { id: 'india', label: 'In India', note: 'Billed in rupees with GST', icon: 'pin' },
        { id: 'abroad', label: 'Abroad', note: 'Billed in other currencies', icon: 'route' },
      ],
    },
    {
      id: 'fix',
      title: 'What should MAVRO fix first?',
      hint: 'Pick what slows you down most. We will mark it in your process.',
      min: 1,
      choices: [
        { id: 'pipeline', label: 'Leads and proposals', note: 'Every lead followed, every contract on file', icon: 'sales' },
        { id: 'delivery', label: 'Projects on time and budget', note: 'Slippage and changes seen early', icon: 'workflow' },
        { id: 'people', label: 'Hiring, attendance and payroll', note: 'Onboarded fast, paid right', icon: 'people' },
        { id: 'expenses', label: 'Travel and expenses', note: 'Within policy, settled on time', icon: 'travel' },
        { id: 'billing', label: 'Billing and renewals', note: 'Invoices and renewals out on time', icon: 'receipt' },
        { id: 'cash', label: 'Collections', note: 'Overdue followed up', icon: 'finance' },
        { id: 'budget', label: 'Costs and budgets', note: 'Spend against plan, every month', icon: 'calendar' },
      ],
    },
  ],
  stages: [
    {
      id: 'leads',
      title: 'Leads and pipeline',
      team: 'Sales',
      text: 'Leads are de-duplicated, qualified and assigned to an owner, with a first-response deadline.',
      modules: ['crm'],
      fixes: ['pipeline'],
    },
    {
      id: 'contract',
      title: 'Proposal and contract',
      team: 'Sales and legal',
      text: 'The signed contract and its statement of work are kept with one effective version, and the owner is alerted before it expires.',
      modules: ['crm', 'document-management'],
      fixes: ['pipeline'],
    },
    {
      id: 'setup',
      title: 'Project set up',
      team: 'Delivery',
      text: 'The engagement gets a milestone plan with owners, dependencies and a budget, approved as the baseline.',
      modules: ['project-management'],
      fixes: ['delivery'],
    },
    {
      id: 'team',
      title: 'Team and onboarding',
      team: 'HR',
      text: 'New joiners are onboarded from offer to day one, and their training follows a plan for their role.',
      modules: ['hrms-and-payroll', 'learning-management'],
      fixes: ['people'],
    },
    {
      id: 'delivery',
      title: 'Delivery',
      team: 'Delivery',
      text: 'Each milestone shows its forecast beside the baseline, and slippage is shown in days with the dependency that caused it and its owner.',
      modules: ['project-management'],
      fixes: ['delivery'],
    },
    {
      id: 'changes',
      title: 'Change requests',
      team: 'Delivery and finance',
      text: 'A change request states its cost and time impact and goes to whoever can approve it, up to the steering committee.',
      modules: ['project-management'],
      fixes: ['delivery'],
    },
    {
      id: 'travel',
      title: 'Travel and expenses',
      team: 'Everyone',
      text: 'Trips are checked against grade entitlements before anyone books, and receipt-backed claims are flagged against policy.',
      modules: ['travel-and-expense'],
      fixes: ['expenses'],
    },
    {
      id: 'renewals',
      title: 'Plans and renewals',
      team: 'Accounts',
      text: 'Renewals are priced from the plan, tier and usage, discounts outside the contract are flagged, and failed payments are chased before an account is suspended.',
      modules: ['subscription-management'],
      fixes: ['billing'],
      when: ['saas', 'managed'],
    },
    {
      id: 'invoice',
      title: 'Invoicing',
      team: 'Accounts',
      text: 'Invoices are raised with GST worked out from the transaction.',
      modules: ['order-to-cash', 'accounting'],
      fixes: ['billing'],
      extra: [{ when: 'abroad', text: 'Clients abroad are invoiced in their currency.', modules: [] }],
    },
    {
      id: 'collections',
      title: 'Collections',
      team: 'Accounts',
      text: 'Payments are matched to invoices, and overdue amounts are followed up by how late they are.',
      modules: ['order-to-cash', 'accounting'],
      fixes: ['cash'],
    },
    {
      id: 'payroll',
      title: 'Payroll',
      team: 'HR and accounts',
      text: 'Payroll runs from attendance with PF, ESI, professional tax and TDS worked out, and approved expense claims are paid in the same run.',
      modules: ['hrms-and-payroll', 'travel-and-expense'],
      fixes: ['people', 'expenses'],
    },
    {
      id: 'budget',
      title: 'Costs and budgets',
      team: 'Finance',
      text: 'Budgets by cost centre are compared with actuals and commitments, reforecast as things change, and a variance opens a review with its owner.',
      modules: ['cost-forecasting', 'accounting'],
      fixes: ['budget'],
    },
  ],
  underneath: ['accounting', 'data-analytics'],
  words: {},
};

/*
 * Retail and ecommerce (2026-12-06): brands and sellers on marketplaces, their own online store, quick commerce,
 * retailers and their own stores. Facts from the module pages: one feed for every online channel, routing to the
 * nearest fulfilment centre with stock, stock pushed to each channel under its own buffer rule, daily settlement
 * reconciliation and return-to-origin tracking (E-commerce Integration); ASNs, receipt counts, putaway, wave picking by
 * scan, SSCC labels, returns and quarantine (Warehouse Management); store stock and days of cover, disposition before
 * write-off (Inventory Management); the retailer ordering app (Retailer Portal); tickets from every channel with SLA
 * health (Customer Service); e-invoice on dispatch posted to the ledger and the GST returns (Order to Cash).
 */
const retail: Flow = {
  industry: 'Retail and ecommerce',
  who: 'a retail or ecommerce business',
  steps: [
    {
      id: 'make',
      title: 'What do you sell?',
      hint: 'Tick all that apply.',
      min: 1,
      choices: [
        { id: 'fashion', label: 'Fashion and lifestyle', note: 'Sizes, colours and seasons', icon: 'shirt' },
        { id: 'electronics', label: 'Electronics and appliances', note: 'Serial numbers and warranties', icon: 'phone' },
        { id: 'personal', label: 'Beauty, home and personal care', note: 'Batches and expiry', icon: 'cart' },
        { id: 'food', label: 'Food and groceries', note: 'Short shelf life, fast turns', icon: 'cup' },
      ],
    },
    {
      id: 'sell',
      title: 'Where do you sell?',
      hint: 'Tick all that apply.',
      min: 1,
      choices: [
        { id: 'marketplaces', label: 'Marketplaces and quick commerce', note: 'Orders from online platforms', icon: 'link' },
        { id: 'd2c', label: 'Your own online store', note: 'Direct to the customer', icon: 'cart' },
        { id: 'retailers', label: 'Retailers and dealers', note: 'Trade orders on credit', icon: 'distribution' },
        { id: 'stores', label: 'Your own stores', note: 'Stock sent from your warehouse', icon: 'building' },
      ],
    },
    {
      id: 'fix',
      title: 'What should MAVRO fix first?',
      hint: 'Pick what slows you down most. We will mark it in your process.',
      min: 1,
      choices: [
        { id: 'orders', label: 'Orders from every channel', note: 'One feed instead of many logins', icon: 'orders' },
        { id: 'stock', label: 'Stock on every channel', note: 'No overselling, no dead stock', icon: 'inventory' },
        { id: 'warehouse', label: 'Picking and packing', note: 'Every pick and pack scanned', icon: 'warehouse' },
        { id: 'returns', label: 'Returns and complaints', note: 'Every return checked, every ticket answered', icon: 'headset' },
        { id: 'settlements', label: 'Marketplace settlements', note: 'Every payout matched to its orders', icon: 'finance' },
        { id: 'buying', label: 'Buying and suppliers', note: 'Agreed prices, bills matched before payment', icon: 'procurement' },
      ],
    },
  ],
  stages: [
    {
      id: 'online',
      title: 'Online orders',
      team: 'Ecommerce',
      text: 'Orders from marketplaces, quick commerce and your online store arrive in one feed and go to the nearest warehouse with stock.',
      modules: ['ecommerce-integration'],
      fixes: ['orders'],
      when: ['marketplaces', 'd2c'],
    },
    {
      id: 'trade',
      title: 'Retailer orders',
      team: 'Sales',
      text: 'Retailers order on an app that applies the best live offer and suggests a substitute for what is out of stock; each order is checked against their credit.',
      modules: ['retailer-portal', 'order-to-cash'],
      fixes: ['orders'],
      when: 'retailers',
    },
    {
      id: 'stores',
      title: 'Store replenishment',
      team: 'Stores and warehouse',
      text: 'Each store’s stock and days of cover are in view, and what falls below its reorder level is sent from the warehouse.',
      modules: ['inventory-management', 'warehouse-management'],
      fixes: ['stock'],
      when: 'stores',
    },
    {
      id: 'stock',
      title: 'Stock on every channel',
      team: 'Ecommerce',
      text: 'Stock is held by batch, lot or serial in every warehouse and pushed to each online channel under its own buffer rule.',
      modules: ['inventory-management', 'ecommerce-integration'],
      fixes: ['stock'],
    },
    {
      id: 'buying',
      title: 'Buying from suppliers',
      team: 'Purchase',
      text: 'What is running short becomes a purchase order. The supplier’s bill is matched to the order and the receipt, and a price above the agreed rate is blocked from payment.',
      modules: ['procure-to-pay', 'vendor-invoice-management', 'vendor-portal'],
      fixes: ['buying'],
    },
    {
      id: 'inbound',
      title: 'Received at the warehouse',
      team: 'Warehouse',
      text: 'Deliveries are booked into dock slots, counted and sampled on receipt, and put away to a suggested bin, every move confirmed by scan.',
      modules: ['gate-entry', 'warehouse-management'],
      fixes: ['warehouse'],
    },
    {
      id: 'pick',
      title: 'Picking and packing',
      team: 'Warehouse',
      text: 'Orders are picked in waves by scan, packed with shipping labels and staged in drop order.',
      modules: ['warehouse-management'],
      fixes: ['warehouse'],
    },
    {
      id: 'ship',
      title: 'Shipping',
      team: 'Logistics',
      text: 'Shipments are built into loads, cleared at the gate with their e-way bills and tracked to proof of delivery.',
      modules: ['transportation-management', 'gate-entry'],
      fixes: ['warehouse'],
    },
    {
      id: 'invoice',
      title: 'Invoice and books',
      team: 'Accounts',
      text: 'The invoice is raised on dispatch with its e-invoice reference and posted to the ledger and the GST returns.',
      modules: ['order-to-cash', 'accounting'],
      fixes: [],
    },
    {
      id: 'returns',
      title: 'Returns',
      team: 'Warehouse and quality',
      text: 'Returned and damaged stock waits for a quality decision before it goes back to stock or is written off.',
      modules: ['warehouse-management', 'inventory-management'],
      fixes: ['returns'],
      extra: [{ when: 'marketplaces', text: 'Return-to-origin parcels from online channels are tracked until they are back.', modules: ['ecommerce-integration'] }],
    },
    {
      id: 'service',
      title: 'Customer complaints',
      team: 'Customer service',
      text: 'Complaints from the helpline, email and portals land in one queue with a deadline for each.',
      modules: ['customer-service'],
      fixes: ['returns'],
    },
    {
      id: 'settlements',
      title: 'Settlements and collections',
      team: 'Accounts',
      text: 'Payments are matched to invoices, and overdue amounts are followed up by how late they are.',
      modules: ['order-to-cash', 'accounting'],
      fixes: ['settlements'],
      extra: [{ when: 'marketplaces', text: 'Marketplace payouts are reconciled against their orders every day.', modules: ['ecommerce-integration'] }],
    },
  ],
  underneath: ['accounting', 'hrms-and-payroll', 'data-analytics'],
  words: {},
};

/*
 * Logistics (2026-12-06): transporters, 3PLs and warehousing companies. Facts from the module pages: costed
 * multi-drop loads, allocation against lane rate contracts, the LR and e-way bill linked to the e-invoice, live
 * tracking by GPS, FASTag and the driver app with recalculated ETAs and the consignee told, proof of delivery with
 * photo, signature and line-level short or damage, detention from gate timestamps, freight bills matched to the rate
 * contract, LR and ePOD, TDS under 194C (Transportation Management); vehicle register with documents, workshop bays,
 * reefer telemetry, cost per km from fuel, tolls, driver costs and job cards (Fleet Management); won quotations
 * become sales orders (CRM).
 */
const logistics: Flow = {
  industry: 'Logistics',
  who: 'a logistics business',
  steps: [
    {
      id: 'make',
      title: 'What do you run?',
      hint: 'Tick all that apply.',
      min: 1,
      choices: [
        { id: 'trucking', label: 'Full and part truckloads', note: 'Goods moved between cities', icon: 'transport' },
        { id: 'lastmile', label: 'Distribution and last mile', note: 'Many drops on each trip', icon: 'route' },
        { id: 'coldchain', label: 'Cold-chain transport', note: 'Temperature kept on every trip', icon: 'shield' },
        { id: 'warehousing', label: 'Warehousing and 3PL', note: 'Clients’ goods stored and shipped', icon: 'warehouse' },
      ],
    },
    {
      id: 'sell',
      title: 'Whose vehicles run your trips?',
      hint: 'Tick all that apply.',
      min: 1,
      choices: [
        { id: 'own', label: 'Your own fleet', note: 'Drivers, fuel and upkeep are yours', icon: 'dispatch' },
        { id: 'hired', label: 'Hired and market vehicles', note: 'Paid by the trip or on contract', icon: 'link' },
      ],
    },
    {
      id: 'fix',
      title: 'What should MAVRO fix first?',
      hint: 'Pick what slows you down most. We will mark it in your process.',
      min: 1,
      choices: [
        { id: 'bookings', label: 'Enquiries and bookings', note: 'Every enquiry quoted and followed', icon: 'sales' },
        { id: 'planning', label: 'Load planning', note: 'Fuller trucks, fewer trips', icon: 'layers' },
        { id: 'tracking', label: 'Tracking and delivery proof', note: 'Delays seen before the customer calls', icon: 'pin' },
        { id: 'compliance', label: 'E-way bills and documents', note: 'No trip on a lapsed document', icon: 'receipt' },
        { id: 'fleet', label: 'Vehicle upkeep and cost', note: 'Cost per km for every vehicle', icon: 'wrench' },
        { id: 'billing', label: 'Freight billing and collections', note: 'Billed on delivery, paid on time', icon: 'finance' },
      ],
    },
  ],
  stages: [
    {
      id: 'enquiry',
      title: 'Enquiries and quotes',
      team: 'Sales',
      text: 'Enquiries from shippers are followed up and quoted, and a won quotation becomes a booking.',
      modules: ['crm'],
      fixes: ['bookings'],
    },
    {
      id: 'booking',
      title: 'Bookings',
      team: 'Operations',
      text: 'Each booking is entered as an order for the customer, and their credit is checked before it moves.',
      modules: ['order-to-cash'],
      fixes: ['bookings'],
    },
    {
      id: 'load',
      title: 'Load planning',
      team: 'Transport planning',
      text: 'Bookings are grouped into costed loads, with several drops on a truck where the route allows.',
      modules: ['transportation-management'],
      fixes: ['planning'],
    },
    {
      id: 'vehicle',
      title: 'Vehicle allocation',
      team: 'Transport planning',
      text: 'Each load gets a vehicle and the trip is opened on one record, from indent to freight bill.',
      modules: ['transportation-management'],
      fixes: ['planning'],
      extra: [
        { when: 'own', text: 'Your own vehicles go where they cost less per km than the market.', modules: ['fleet-management'] },
        { when: 'hired', text: 'Hired transporters are ranked against each lane’s rate contract.', modules: ['transportation-management'] },
      ],
    },
    {
      id: 'warehouse',
      title: 'Warehousing',
      team: 'Warehouse',
      text: 'Clients’ goods are counted against the ASN, put away to a suggested bin and picked in waves by scan.',
      modules: ['warehouse-management', 'inventory-management'],
      fixes: [],
      when: 'warehousing',
    },
    {
      id: 'gate',
      title: 'Documents and gate-out',
      team: 'Gate and compliance',
      text: 'The LR and e-way bill are issued and linked to the e-invoice, and the vehicle’s documents are checked at gate-out.',
      modules: ['transportation-management', 'gate-entry'],
      fixes: ['compliance'],
    },
    {
      id: 'trip',
      title: 'Live tracking',
      team: 'Control tower',
      text: 'Trips are tracked by GPS, FASTag and the driver app; the ETA is recalculated and the consignee told when it moves.',
      modules: ['transportation-management', 'fleet-management'],
      fixes: ['tracking'],
      extra: [{ when: 'coldchain', text: 'Reefer temperatures are watched on every trip, with excursions alarmed within minutes.', modules: ['fleet-management'] }],
    },
    {
      id: 'pod',
      title: 'Proof of delivery',
      team: 'Drivers',
      text: 'Drivers record delivery with a photo, a signature and any short or damaged lines; detention is worked out from gate times.',
      modules: ['transportation-management'],
      fixes: ['tracking'],
    },
    {
      id: 'invoice',
      title: 'Freight invoice',
      team: 'Accounts',
      text: 'The freight invoice is raised against proof of delivery and posted to the ledger and the GST returns.',
      modules: ['order-to-cash', 'accounting'],
      fixes: ['billing'],
    },
    {
      id: 'hired',
      title: 'Transporter bills',
      team: 'Accounts',
      text: 'A hired vehicle’s bill is passed only when it matches the rate contract, the LR and the proof of delivery, with TDS worked out.',
      modules: ['vendor-invoice-management', 'transportation-management'],
      fixes: ['billing'],
      when: 'hired',
    },
    {
      id: 'fleet',
      title: 'Maintenance and running cost',
      team: 'Fleet and workshop',
      text: 'Workshop bays are planned each week; fuel, tolls, driver costs and job cards add up to each vehicle’s cost per km.',
      modules: ['fleet-management', 'procure-to-pay'],
      fixes: ['fleet', 'compliance'],
      when: 'own',
    },
    {
      id: 'collections',
      title: 'Collections and disputes',
      team: 'Accounts and service',
      text: 'Payments are matched to invoices and overdue amounts followed up; delivery disputes are logged and answered.',
      modules: ['order-to-cash', 'customer-service'],
      fixes: ['billing'],
    },
  ],
  underneath: ['accounting', 'hrms-and-payroll', 'data-analytics'],
  words: {},
};

/*
 * Textiles and apparel (2026-12-06): spinning, weaving and knitting, garments, home textiles. Facts from the module
 * pages: master schedule, line Gantt with changeovers from the matrix, MRP turning shortages into purchase proposals
 * (PPDS); material issued by lot against the BOM, QC release queue with out-of-spec lots held (Production
 * Management); live work-centre board, rework approved before the shift closes (Shop Floor Control); deployment from
 * biometric attendance, bills paid only for verified shifts, PF/ESIC/wage evidence before certification (contract
 * labour portals); job-work challans under GST Rule 45 and ITC-04 data, SSCC labels (Warehouse Management).
 */
const textiles: Flow = {
  industry: 'Textiles and apparel',
  who: 'a textile or apparel business',
  steps: [
    {
      id: 'make',
      title: 'What do you make?',
      hint: 'Tick all that apply.',
      min: 1,
      choices: [
        { id: 'yarn', label: 'Yarn', note: 'Spinning and winding', icon: 'layers' },
        { id: 'fabric', label: 'Fabric', note: 'Weaving, knitting and processing', icon: 'workflow' },
        { id: 'garments', label: 'Garments', note: 'Styles in sizes and colours', icon: 'shirt' },
        { id: 'home', label: 'Home textiles', note: 'Bed, bath and furnishings', icon: 'building' },
      ],
    },
    {
      id: 'sell',
      title: 'Who do you sell to?',
      hint: 'Tick all that apply.',
      min: 1,
      choices: [
        { id: 'brands', label: 'Brands and mills', note: 'Orders to their specification', icon: 'orders' },
        { id: 'trade', label: 'Wholesalers and distributors', note: 'Trade orders on credit', icon: 'distribution' },
        { id: 'online', label: 'Your own brand online', note: 'Marketplaces and your own store', icon: 'cart' },
        { id: 'export', label: 'Buyers abroad', note: 'Export orders', icon: 'route' },
      ],
    },
    {
      id: 'fix',
      title: 'What should MAVRO fix first?',
      hint: 'Pick what slows you down most. We will mark it in your process.',
      min: 1,
      choices: [
        { id: 'planning', label: 'Planning and delivery dates', note: 'Orders planned on real capacity', icon: 'calendar' },
        { id: 'buying', label: 'Buying and materials', note: 'The right lot, bought at the agreed rate', icon: 'procurement' },
        { id: 'floor', label: 'Output on the floor', note: 'Downtime and rework seen each shift', icon: 'production' },
        { id: 'jobwork', label: 'Job work', note: 'Every challan and return tracked', icon: 'route' },
        { id: 'labour', label: 'Contract labour', note: 'Paid for verified shifts, compliant', icon: 'people' },
        { id: 'quality', label: 'Quality', note: 'No lot leaves before it is released', icon: 'quality' },
        { id: 'payments', label: 'Invoicing and collections', note: 'Billed on dispatch, paid on time', icon: 'finance' },
      ],
    },
  ],
  stages: [
    {
      id: 'order',
      title: 'Orders',
      team: 'Sales',
      text: 'Orders are entered with their delivery dates, and the buyer’s credit is checked before they go to planning.',
      modules: ['crm', 'order-to-cash'],
      fixes: [],
      extra: [{ when: 'online', text: 'Online orders arrive in one feed from every marketplace and your own store.', modules: ['ecommerce-integration'] }],
    },
    {
      id: 'plan',
      title: 'Production plan',
      team: 'Planning',
      text: 'Orders go on a master schedule and a line plan with changeovers counted, and MRP turns shortages into purchase proposals.',
      modules: ['ppds'],
      fixes: ['planning'],
    },
    {
      id: 'buying',
      title: 'Materials bought',
      team: 'Purchase',
      text: '{bought} are ordered from the proposals, and each supplier’s bill is matched to the order and the receipt before payment.',
      modules: ['procure-to-pay', 'vendor-invoice-management', 'vendor-portal'],
      fixes: ['buying'],
    },
    {
      id: 'receive',
      title: 'Received and inspected',
      team: 'Stores and quality',
      text: 'Each delivery is checked at the gate, stored by lot and held until quality releases it.',
      modules: ['gate-entry', 'inventory-management', 'production-management'],
      fixes: ['buying', 'quality'],
    },
    {
      id: 'floor',
      title: 'Production on the floor',
      team: 'Production',
      text: '{process} run on a live work-centre board, with material issued by lot and rework approved before each shift closes.',
      modules: ['production-management', 'shop-floor-control'],
      fixes: ['floor'],
    },
    {
      id: 'jobwork',
      title: 'Job work',
      team: 'Stores',
      text: 'Goods sent to job workers go out on a job-work challan under GST Rule 45, with the data for ITC-04 kept.',
      modules: ['warehouse-management'],
      fixes: ['jobwork'],
    },
    {
      id: 'labour',
      title: 'Contract workers',
      team: 'HR and contractors',
      text: 'Contract workers are deployed from biometric attendance, and a contractor is paid only for verified shifts once PF, ESIC and wage records are in.',
      modules: ['contract-labour-purchase', 'contract-labour-supply'],
      fixes: ['labour'],
    },
    {
      id: 'qc',
      title: 'Quality release',
      team: 'Quality',
      text: 'Every in-process and final lot waits for release; a lot out of specification is held until quality decides.',
      modules: ['production-management'],
      fixes: ['quality'],
    },
    {
      id: 'pack',
      title: 'Packing and finished goods',
      team: 'Warehouse',
      text: 'Finished goods are put away to bins, picked by scan and packed with carton labels.',
      modules: ['warehouse-management', 'inventory-management'],
      fixes: [],
    },
    {
      id: 'dispatch',
      title: 'Dispatch',
      team: 'Logistics',
      text: 'Loads leave with their e-way bills and are tracked to proof of delivery.',
      modules: ['transportation-management', 'gate-entry'],
      fixes: [],
    },
    {
      id: 'invoice',
      title: 'Invoice and books',
      team: 'Accounts',
      text: 'The invoice is raised on dispatch and posted to the ledger and the GST returns.',
      modules: ['order-to-cash', 'accounting'],
      fixes: ['payments'],
      extra: [{ when: 'export', text: 'Export orders are invoiced in the buyer’s currency.', modules: [] }],
    },
    {
      id: 'collections',
      title: 'Collections',
      team: 'Accounts',
      text: 'Payments are matched to invoices, and overdue amounts are followed up by how late they are.',
      modules: ['order-to-cash'],
      fixes: ['payments'],
    },
  ],
  underneath: ['accounting', 'hrms-and-payroll', 'data-analytics'],
  words: {
    bought: { yarn: 'Cotton and fibre', fabric: 'Yarn', garments: 'Fabric and trims', home: 'Yarn, fabric and trims' },
    process: { yarn: 'Spinning and winding', fabric: 'Weaving, knitting and processing', garments: 'Cutting, stitching and finishing', home: 'Weaving, cutting and stitching' },
  },
};

/*
 * Food and beverage (2026-12-06): processed and packaged foods, dairy and frozen, beverages, ingredients. Facts from
 * the module pages: pricing, schemes and credit checked at order entry, FEFO and each customer's minimum shelf life at
 * allocation (Order to Cash, Warehouse Management); distributor orders checked for schemes, stock, credit and shelf
 * life (Distributor Portal); quarantine until QA release, cold-store capacity, Legal Metrology checks at packing
 * (Warehouse Management); near-expiry alerts (Inventory Management); QC release queue (Production Management); cold
 * chain monitored on every shipment (Transportation Management); scheme, expiry and damage claims (Scheme and Rebate);
 * complaints traced to the lot (Customer Service).
 */
const food: Flow = {
  industry: 'Food and beverage',
  who: 'a food or beverage business',
  steps: [
    {
      id: 'make',
      title: 'What do you make?',
      hint: 'Tick all that apply.',
      min: 1,
      choices: [
        { id: 'packaged', label: 'Packaged and processed foods', note: 'Snacks, staples and ready to eat', icon: 'cart' },
        { id: 'dairy', label: 'Dairy and frozen foods', note: 'Kept cold from plant to shelf', icon: 'shield' },
        { id: 'beverages', label: 'Beverages', note: 'Bottled, canned or packed', icon: 'cup' },
        { id: 'ingredients', label: 'Ingredients', note: 'Sold to other food makers', icon: 'leaf' },
      ],
    },
    {
      id: 'sell',
      title: 'Who do you sell to?',
      hint: 'Tick all that apply.',
      min: 1,
      choices: [
        { id: 'distributors', label: 'Distributors and stockists', note: 'Primary orders with schemes', icon: 'distribution' },
        { id: 'online', label: 'Marketplaces and quick commerce', note: 'Orders from online platforms', icon: 'link' },
        { id: 'institutions', label: 'Hotels, caterers and food makers', note: 'Orders on contract rates', icon: 'building' },
        { id: 'export', label: 'Buyers abroad', note: 'Export orders', icon: 'route' },
      ],
    },
    {
      id: 'fix',
      title: 'What should MAVRO fix first?',
      hint: 'Pick what slows you down most. We will mark it in your process.',
      min: 1,
      choices: [
        { id: 'orders', label: 'Orders and schemes', note: 'Checked before they are accepted', icon: 'orders' },
        { id: 'buying', label: 'Buying ingredients', note: 'Agreed prices, bills matched', icon: 'procurement' },
        { id: 'batch', label: 'Batches and yields', note: 'Planned on real capacity', icon: 'production' },
        { id: 'quality', label: 'Quality and complaints', note: 'Released before it moves, traced after', icon: 'quality' },
        { id: 'expiry', label: 'Expiry and shelf life', note: 'Short-dated stock caught before it ships', icon: 'calendar' },
        { id: 'dispatch', label: 'Dispatch and cold chain', note: 'Every load tracked to delivery', icon: 'transport' },
        { id: 'payments', label: 'Invoices, claims and collections', note: 'Claims checked, paid on time', icon: 'finance' },
      ],
    },
  ],
  stages: [
    {
      id: 'orders',
      title: 'Orders and schemes',
      team: 'Sales',
      text: 'Each order is checked for pricing, schemes and credit as it is entered.',
      modules: ['order-to-cash'],
      fixes: ['orders'],
      extra: [
        { when: 'distributors', text: 'Distributors order on their portal, with schemes, stock, credit and shelf life checked; reps take orders on their beats.', modules: ['distributor-portal', 'sales-force-automation'] },
        { when: 'online', text: 'Online orders arrive in one feed and go to the nearest warehouse with stock.', modules: ['ecommerce-integration'] },
      ],
    },
    {
      id: 'plan',
      title: 'Production plan',
      team: 'Planning',
      text: 'Orders go on a master schedule and a line plan with changeovers counted, and MRP turns shortages into purchase proposals.',
      modules: ['ppds'],
      fixes: ['batch'],
    },
    {
      id: 'buying',
      title: 'Ingredients and packing',
      team: 'Purchase',
      text: 'Ingredients and packing material are ordered from the proposals, and each bill is matched to the order and the receipt.',
      modules: ['procure-to-pay', 'vendor-invoice-management', 'vendor-portal'],
      fixes: ['buying'],
    },
    {
      id: 'receive',
      title: 'Received and quarantined',
      team: 'Stores and quality',
      text: 'Deliveries are checked at the gate, sampled and held in quarantine until quality releases them.',
      modules: ['gate-entry', 'warehouse-management', 'production-management'],
      fixes: ['quality'],
    },
    {
      id: 'batch',
      title: 'Batch production',
      team: 'Production',
      text: '{process} run as batches, with material issued by lot and yields recorded against the bill of materials.',
      modules: ['production-management', 'shop-floor-control'],
      fixes: ['batch'],
    },
    {
      id: 'qc',
      title: 'QC release',
      team: 'Quality',
      text: 'Each batch waits in the release queue, and none moves to stock until it passes.',
      modules: ['production-management'],
      fixes: ['quality'],
    },
    {
      id: 'stock',
      title: 'Stock and expiry',
      team: 'Warehouse',
      text: 'Stock is held by batch and bin with near-expiry alerts, and cold-store space is known before the next lot arrives.',
      modules: ['warehouse-management', 'inventory-management'],
      fixes: ['expiry'],
    },
    {
      id: 'pick',
      title: 'Picking by expiry',
      team: 'Warehouse',
      text: 'Lines are picked first-expiry-first-out with each customer’s minimum shelf life applied, and Legal Metrology checks are made at packing.',
      modules: ['warehouse-management', 'order-to-cash'],
      fixes: ['expiry'],
    },
    {
      id: 'dispatch',
      title: 'Dispatch',
      team: 'Logistics',
      text: 'Loads leave with their e-way bills and are tracked to proof of delivery.',
      modules: ['transportation-management', 'gate-entry'],
      fixes: ['dispatch'],
      extra: [{ when: 'dairy', text: 'Chilled and frozen loads are watched for temperature on every trip.', modules: ['fleet-management'] }],
    },
    {
      id: 'invoice',
      title: 'Invoice and collections',
      team: 'Accounts',
      text: 'The invoice is raised with its e-invoice, payments are matched, and overdue amounts are followed up.',
      modules: ['order-to-cash', 'accounting'],
      fixes: ['payments'],
      extra: [{ when: 'export', text: 'Export orders are invoiced in the buyer’s currency.', modules: [] }],
    },
    {
      id: 'claims',
      title: 'Scheme and expiry claims',
      team: 'Sales and accounts',
      text: 'Scheme, expiry and damage claims are checked against the scheme and the bills behind them before a credit note is issued.',
      modules: ['scheme-and-rebate', 'distributor-portal'],
      fixes: ['payments'],
      when: 'distributors',
    },
    {
      id: 'complaints',
      title: 'Complaints',
      team: 'Quality and service',
      text: 'Complaints are traced to the batch behind them and answered within a deadline.',
      modules: ['customer-service'],
      fixes: ['quality'],
    },
  ],
  underneath: ['accounting', 'hrms-and-payroll', 'data-analytics'],
  words: {
    process: {
      packaged: 'Cooking, processing and packing',
      dairy: 'Processing, chilling and freezing',
      beverages: 'Blending, bottling and packing',
      ingredients: 'Cleaning, milling and blending',
    },
  },
};

/*
 * Chemicals (2026-12-06): speciality, paints and coatings, bulk and process, agrochemicals. Facts from the module
 * pages: suppliers verified on their portal, audited with findings as CAPAs and quality agreements e-signed (Vendor
 * Portal, MVLens Vendor Audit); batch records with operations signed off in sequence, material issued by lot, yields,
 * QC release queue (Production Management); one effective version per document, licence expiry alerts (Document
 * Management); training from each role's matrix with retraining cycles, safety and hazard training renewed on time
 * (Learning Management); complaints traced to the lot (Customer Service); findings as CAPAs (Audit Management).
 */
const chemicals: Flow = {
  industry: 'Chemicals',
  who: 'a chemicals business',
  steps: [
    {
      id: 'make',
      title: 'What do you make?',
      hint: 'Tick all that apply.',
      min: 1,
      choices: [
        { id: 'speciality', label: 'Speciality chemicals', note: 'Made to a formula, batch by batch', icon: 'flask' },
        { id: 'paints', label: 'Paints, coatings and inks', note: 'Shades, packs and tints', icon: 'printer' },
        { id: 'process', label: 'Bulk and process chemicals', note: 'Large volumes, continuous runs', icon: 'production' },
        { id: 'agro', label: 'Agrochemicals and fertilisers', note: 'Seasonal demand, dealer sales', icon: 'leaf' },
      ],
    },
    {
      id: 'sell',
      title: 'Who do you sell to?',
      hint: 'Tick all that apply.',
      min: 1,
      choices: [
        { id: 'industry', label: 'Other manufacturers', note: 'Orders to their specification', icon: 'building' },
        { id: 'dealers', label: 'Dealers and distributors', note: 'Trade orders with schemes', icon: 'distribution' },
        { id: 'export', label: 'Buyers abroad', note: 'Export orders', icon: 'route' },
      ],
    },
    {
      id: 'fix',
      title: 'What should MAVRO fix first?',
      hint: 'Pick what slows you down most. We will mark it in your process.',
      min: 1,
      choices: [
        { id: 'suppliers', label: 'Suppliers and materials', note: 'Approved, audited, bought right', icon: 'procurement' },
        { id: 'batch', label: 'Batches and yields', note: 'Planned and recorded step by step', icon: 'production' },
        { id: 'quality', label: 'Quality release', note: 'No batch moves before it passes', icon: 'quality' },
        { id: 'documents', label: 'Documents and licences', note: 'One current version, nothing lapsed', icon: 'shield' },
        { id: 'safety', label: 'Safety training', note: 'Every certificate current', icon: 'people' },
        { id: 'dispatch', label: 'Storage and dispatch', note: 'Every load documented and tracked', icon: 'transport' },
        { id: 'payments', label: 'Invoicing and collections', note: 'Billed on dispatch, paid on time', icon: 'finance' },
      ],
    },
  ],
  stages: [
    {
      id: 'order',
      title: 'Orders',
      team: 'Sales',
      text: 'Orders are entered with their delivery dates, and the buyer’s credit is checked before they go to planning.',
      modules: ['crm', 'order-to-cash'],
      fixes: [],
      extra: [{ when: 'dealers', text: 'Dealers get suggested orders from their offtake, with schemes applied.', modules: ['dealer-portal', 'scheme-and-rebate'] }],
    },
    {
      id: 'plan',
      title: 'Production plan',
      team: 'Planning',
      text: 'Orders go on a master schedule and a line plan with changeovers counted, and MRP turns shortages into purchase proposals.',
      modules: ['ppds'],
      fixes: ['batch'],
    },
    {
      id: 'suppliers',
      title: 'Approved suppliers',
      team: 'Quality and purchase',
      text: 'Suppliers are verified on their portal and audited against a checklist; findings become CAPAs the supplier answers.',
      modules: ['vendor-portal', 'mvlens-vendor-audit'],
      fixes: ['suppliers'],
    },
    {
      id: 'buying',
      title: 'Raw materials bought',
      team: 'Purchase',
      text: 'Raw materials and packing are ordered from the proposals, and each bill is matched to the order and the receipt.',
      modules: ['procure-to-pay', 'vendor-invoice-management'],
      fixes: ['suppliers'],
    },
    {
      id: 'receive',
      title: 'Received and sampled',
      team: 'Stores and quality',
      text: 'Deliveries are checked at the gate, sampled and held in quarantine until quality releases them.',
      modules: ['gate-entry', 'warehouse-management', 'production-management'],
      fixes: ['quality'],
    },
    {
      id: 'batch',
      title: 'Batch production',
      team: 'Production',
      text: '{process} run as batch records, each operation signed off in sequence, with material issued by lot and yields recorded.',
      modules: ['production-management', 'shop-floor-control'],
      fixes: ['batch'],
    },
    {
      id: 'qc',
      title: 'QC release',
      team: 'Quality',
      text: 'Each batch waits in the release queue; one out of specification is held until quality decides.',
      modules: ['production-management'],
      fixes: ['quality'],
    },
    {
      id: 'docs',
      title: 'Specifications and licences',
      team: 'Quality',
      text: 'Specifications, certificates and licences have one approved version each, with alerts before a licence expires.',
      modules: ['document-management'],
      fixes: ['documents'],
    },
    {
      id: 'training',
      title: 'Safety training',
      team: 'HR and safety',
      text: 'Training follows each role’s matrix, and safety and hazard training is renewed on time.',
      modules: ['learning-management'],
      fixes: ['safety'],
    },
    {
      id: 'dispatch',
      title: 'Storage and dispatch',
      team: 'Warehouse and logistics',
      text: 'Stock is held by batch and bin; loads leave with their e-way bills and are tracked to proof of delivery.',
      modules: ['warehouse-management', 'transportation-management', 'gate-entry'],
      fixes: ['dispatch'],
    },
    {
      id: 'invoice',
      title: 'Invoice and collections',
      team: 'Accounts',
      text: 'The invoice is raised with its e-invoice, payments are matched, and overdue amounts are followed up.',
      modules: ['order-to-cash', 'accounting'],
      fixes: ['payments'],
      extra: [{ when: 'export', text: 'Export orders are invoiced in the buyer’s currency.', modules: [] }],
    },
    {
      id: 'complaints',
      title: 'Complaints and audits',
      team: 'Quality and service',
      text: 'A complaint is traced to its batch, and audit findings become CAPAs closed only when they work.',
      modules: ['customer-service', 'audit-management'],
      fixes: ['quality'],
    },
  ],
  underneath: ['accounting', 'hrms-and-payroll', 'data-analytics'],
  words: {
    process: {
      speciality: 'Reaction and blending',
      paints: 'Dispersion, tinting and filling',
      process: 'Reaction, separation and filling',
      agro: 'Formulation, blending and packing',
    },
  },
};

/*
 * Construction and real estate (2026-12-06): contractors, developers and property owners. Facts from the module
 * pages: milestone plans with owners and dependencies against a baseline, slippage in days with its cause, change
 * requests routed with their cost and time impact (Project Management); budgets phased by month with commitments
 * from open orders and variance alerts (Cost Forecasting); drawings and contracts in a controlled repository (Document
 * Management); biometric deployment and bills paid for verified shifts (contract labour portals); tagged assets,
 * breakdowns as maintenance orders, preventive plans (Asset Management); the property and lease register, renewals
 * benchmarked against the market, TDS on rent (Real Estate Management); renewals and claims (Insurance Management).
 */
const construction: Flow = {
  industry: 'Construction and real estate',
  who: 'a construction or real estate business',
  steps: [
    {
      id: 'make',
      title: 'What do you do?',
      hint: 'Tick all that apply.',
      min: 1,
      choices: [
        { id: 'build', label: 'Construction for clients', note: 'Buildings, plants and infrastructure', icon: 'building' },
        { id: 'develop', label: 'Real estate development', note: 'Projects you build and sell', icon: 'layers' },
        { id: 'lease', label: 'Property ownership and leasing', note: 'Offices, warehouses, land', icon: 'pin' },
      ],
    },
    {
      id: 'sell',
      title: 'Who works on your sites?',
      hint: 'Tick all that apply.',
      min: 1,
      choices: [
        { id: 'own', label: 'Your own staff', note: 'On your payroll', icon: 'people' },
        { id: 'contract', label: 'Contract workers', note: 'Supplied by labour contractors', icon: 'gate' },
        { id: 'subcontractors', label: 'Subcontractors', note: 'Work packages let out', icon: 'workflow' },
      ],
    },
    {
      id: 'fix',
      title: 'What should MAVRO fix first?',
      hint: 'Pick what slows you down most. We will mark it in your process.',
      min: 1,
      choices: [
        { id: 'projects', label: 'Projects on time and budget', note: 'Slippage seen in days, not months', icon: 'calendar' },
        { id: 'changes', label: 'Change requests', note: 'Cost and time agreed before work', icon: 'workflow' },
        { id: 'buying', label: 'Site materials', note: 'Bought right, received and counted', icon: 'procurement' },
        { id: 'labour', label: 'Labour on site', note: 'Paid for verified shifts', icon: 'people' },
        { id: 'equipment', label: 'Equipment upkeep', note: 'Breakdowns fixed, maintenance on time', icon: 'wrench' },
        { id: 'property', label: 'Leases and rent', note: 'Every renewal decided in time', icon: 'building' },
        { id: 'payments', label: 'Billing and payments', note: 'Billed on time, bills matched', icon: 'finance' },
      ],
    },
  ],
  stages: [
    {
      id: 'contract',
      title: 'Enquiries and contracts',
      team: 'Sales',
      text: 'Enquiries are followed up and quoted, and each contract is kept with its drawings in one controlled place.',
      modules: ['crm', 'document-management'],
      fixes: [],
      when: ['build', 'develop'],
    },
    {
      id: 'plan',
      title: 'Project plan',
      team: 'Projects',
      text: 'Each project gets a milestone plan with owners and dependencies, set against an approved baseline.',
      modules: ['project-management'],
      fixes: ['projects'],
      when: ['build', 'develop'],
    },
    {
      id: 'budget',
      title: 'Budget',
      team: 'Finance',
      text: 'The budget is phased by month, with spend and open orders counted against it and alerts when it drifts.',
      modules: ['cost-forecasting'],
      fixes: ['projects'],
    },
    {
      id: 'buying',
      title: 'Materials bought',
      team: 'Purchase',
      text: 'Materials are ordered for each site, and each bill is matched to the order and the receipt before payment.',
      modules: ['procure-to-pay', 'vendor-invoice-management', 'vendor-portal'],
      fixes: ['buying'],
    },
    {
      id: 'receive',
      title: 'Received at site',
      team: 'Stores',
      text: 'Deliveries are checked at the gate, and stock is held by store with reorder signals.',
      modules: ['gate-entry', 'inventory-management'],
      fixes: ['buying'],
    },
    {
      id: 'labour',
      title: 'People on site',
      team: 'HR',
      text: 'Attendance on site is recorded every day and feeds pay.',
      modules: ['hrms-and-payroll'],
      fixes: ['labour'],
      when: ['own', 'contract'],
      extra: [{ when: 'contract', text: 'Contract workers are deployed from biometric attendance, and contractors are paid only for verified shifts.', modules: ['contract-labour-purchase', 'contract-labour-supply'] }],
    },
    {
      id: 'subcon',
      title: 'Subcontracted work',
      team: 'Projects and accounts',
      text: 'Work packages are ordered against the budget and approved by value; each bill is matched to its order before payment.',
      modules: ['procure-to-pay', 'vendor-invoice-management'],
      fixes: ['payments'],
      when: 'subcontractors',
    },
    {
      id: 'progress',
      title: 'Progress and changes',
      team: 'Projects',
      text: 'Each milestone shows its forecast beside the baseline, and a change request goes for approval with its cost and time impact.',
      modules: ['project-management'],
      fixes: ['projects', 'changes'],
      when: ['build', 'develop'],
    },
    {
      id: 'equipment',
      title: 'Equipment',
      team: 'Plant and machinery',
      text: 'Equipment is tagged with its location and condition; breakdowns become maintenance orders and preventive plans are kept.',
      modules: ['asset-management'],
      fixes: ['equipment'],
    },
    {
      id: 'billing',
      title: 'Billing and collections',
      team: 'Accounts',
      text: 'Invoices are raised with GST worked out, payments are matched, and overdue amounts are followed up.',
      modules: ['order-to-cash', 'accounting'],
      fixes: ['payments'],
      when: ['build', 'develop'],
    },
    {
      id: 'property',
      title: 'Properties and leases',
      team: 'Estates',
      text: 'Every property and lease is in one register with its rent history; renewals are checked against the market, with TDS on rent kept current.',
      modules: ['real-estate-management'],
      fixes: ['property'],
      when: 'lease',
    },
    {
      id: 'insurance',
      title: 'Insurance',
      team: 'Finance',
      text: 'Policies are renewed on time, and claims are filed from the incident and followed to settlement.',
      modules: ['insurance-management'],
      fixes: [],
    },
  ],
  underneath: ['accounting', 'hrms-and-payroll', 'data-analytics'],
  words: {},
};

export const flows: Record<string, Flow> = {
  manufacturing,
  distribution,
  pharma,
  'it-services': itServices,
  'retail-ecommerce': retail,
  logistics,
  'textiles-apparel': textiles,
  'food-beverage': food,
  chemicals,
  'construction-real-estate': construction,
  'printing-packaging': printing,
  'agriculture-plantation': agriculture,
  'copper-metals': copper,
};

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
  soon: Soon[];
}

/** A coming-soon capability with the stages that need it. */
export interface ResultSoon extends Soon {
  stages: string[];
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

  const shown = flow.stages.filter((stage) => !stage.when || [stage.when].flat().some((w) => answers.sell.includes(w) || answers.make.includes(w)));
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
      soon: stage.soon ?? [],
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
  const soon = new Map<string, ResultSoon>();
  for (const stage of stages) {
    for (const s of stage.soon) {
      const item = soon.get(s.name) ?? { ...s, stages: [] };
      item.stages.push(stage.title);
      soon.set(s.name, item);
    }
  }
  return { stages, modules, soon: [...soon.values()] };
}

/** Page copy. */
export const explorerPage = {
  seo: {
    title: 'Explore the modules for your business | MAVRO',
    description:
      'A few quick questions about your business, then your process from order to payment and the MAVRO modules that run each step.',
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
    soon: 'Coming soon',
    soonLead: 'Your process needs these too, and they are on the way.',
    demo: 'Get a demo of this setup',
    restart: 'Start again',
    processLink: 'Back to the process',
  },
};
