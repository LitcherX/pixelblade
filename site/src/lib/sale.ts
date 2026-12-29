import type { Item } from '../../../shared/types.ts';

const label = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });

/** Sale windows count whole days on the visitor's calendar. Without a known window an item is off sale. */
export function saleState(window: Item['saleWindow'], today: Date): { onSale: boolean; label: string } {
  const day = [today.getFullYear(), today.getMonth() + 1, today.getDate()].map((n) => String(n).padStart(2, '0')).join('-');
  if (!window || day > window.to) return { onSale: false, label: 'Off sale' };
  if (day < window.from) return { onSale: false, label: `From ${label(window.from)}` };
  return { onSale: true, label: `Until ${label(window.to)}` };
}
