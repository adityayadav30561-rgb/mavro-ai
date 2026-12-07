import { Icon, type IconName } from '../../components/Icon';
import { faq } from '../../data/home';
import { useHref } from '../../routing';

/** Lab-only grouping of the homepage questions (indexes into faq.items). */
export const topics: { key: string; label: string; icon: IconName; items: number[] }[] = [
  { key: 'product', label: 'The product', icon: 'layers', items: [0, 1, 2] },
  { key: 'switch', label: 'Switching and rollout', icon: 'rocket', items: [3, 4, 5] },
  { key: 'india', label: 'GST and payroll', icon: 'receipt', items: [6, 7] },
  { key: 'scale', label: 'Partners, scale and security', icon: 'shield', items: [8, 9, 10] },
  { key: 'buying', label: 'Cost, hosting and support', icon: 'headset', items: [11, 12, 13, 14, 15] },
];

export type Item = { q: string; a: string; link?: { label: string; href: string } };
export const items = faq.items as readonly Item[];

export function AnswerLink({ item, className }: { item: Item; className: string }) {
  const href = useHref();
  if (!item.link) return null;
  return (
    <a href={href(item.link.href)} className={className}>
      {item.link.label}
      <Icon name="arrow" size={14} />
    </a>
  );
}
