import {
  ALA_CARTE_ITEMS,
  DRINK_ITEMS,
  SET_MENUS,
  type Language,
} from '../data/menuData';

export type RoutePath = '/' | '/menu' | '/order';
export type PriceMode = 'dinein' | 'delivery';

export interface StoredSelectionEntry {
  key: string;
  kind: 'set' | 'alacarte' | 'drink';
  itemId: string;
  optionId?: string;
  qty: number;
}

export interface ResolvedSelectionItem extends StoredSelectionEntry {
  nameZh: string;
  nameEn: string;
  optionLabelZh?: string;
  optionLabelEn?: string;
  unitPrice: number;
  priceSourceLabelZh: string;
  priceSourceLabelEn: string;
}

const STORAGE_KEY = 'hummus_yl_selection_v1';

export function buildSelectionKey(
  kind: StoredSelectionEntry['kind'],
  itemId: string,
  optionId?: string,
): string {
  return `${kind}::${itemId}::${optionId ?? 'default'}`;
}

export function loadSelection(): StoredSelectionEntry[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (entry): entry is StoredSelectionEntry =>
        entry &&
        typeof entry.key === 'string' &&
        typeof entry.itemId === 'string' &&
        typeof entry.qty === 'number' &&
        entry.qty > 0 &&
        (entry.kind === 'set' || entry.kind === 'alacarte' || entry.kind === 'drink'),
    );
  } catch {
    return [];
  }
}

export function saveSelection(entries: StoredSelectionEntry[]): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  } catch {
    // Ignore storage quota errors in private browsing
  }
}

/**
 * Compact URL encoding for shareable selection links:
 * ?items=set~set-lunch-E~naan~2,alacarte~dip-platter~~1
 */
export function encodeSelectionQuery(entries: StoredSelectionEntry[]): string {
  return entries
    .filter((e) => e.qty > 0)
    .map((e) => `${e.kind}~${e.itemId}~${e.optionId ?? ''}~${e.qty}`)
    .join(',');
}

export function decodeSelectionQuery(search: string): StoredSelectionEntry[] {
  try {
    const params = new URLSearchParams(search);
    const raw = params.get('items');
    if (!raw) return [];

    const byKey = new Map<string, StoredSelectionEntry>();
    for (const token of raw.split(',')) {
      const parts = token.split('~');
      if (parts.length !== 4) continue;
      const [kind, itemId, rawOpt, qtyStr] = parts;
      if (kind !== 'set' && kind !== 'alacarte' && kind !== 'drink') continue;
      const qty = Number.parseInt(qtyStr, 10);
      if (!Number.isFinite(qty) || qty <= 0 || qty > 99) continue;

      const optionId = rawOpt ? rawOpt : undefined;
      const key = buildSelectionKey(kind, itemId, optionId);
      const probe: StoredSelectionEntry = { key, kind, itemId, optionId, qty };
      // Validate against menuData single source of truth
      if (!resolveSelectionItem(probe, 'dinein')) continue;

      const existing = byKey.get(key);
      if (existing) {
        existing.qty = Math.min(99, existing.qty + qty);
      } else {
        byKey.set(key, probe);
      }
    }

    return Array.from(byKey.values());
  } catch {
    return [];
  }
}

export function buildShareSelectionUrl(
  entries: StoredSelectionEntry[],
  lang: Language,
): string {
  const url = new URL('/order', window.location.origin);
  const encoded = encodeSelectionQuery(entries);
  if (encoded) {
    url.searchParams.set('items', encoded);
  }
  if (lang === 'en') {
    url.searchParams.set('lang', 'en');
  }
  return url.toString();
}

export function resolveSelectionItem(
  entry: StoredSelectionEntry,
  priceMode: PriceMode,
): ResolvedSelectionItem | null {
  if (entry.kind === 'set') {
    for (const group of SET_MENUS) {
      const found = group.items.find((it) => it.id === entry.itemId);
      if (found) {
        const opt = found.requiredOptions?.find((o) => o.id === entry.optionId);
        if (found.requiredOptions?.length && !opt) return null;
        const periodZh =
          group.id === 'lunch' ? '午市' : group.id === 'tea' ? '下午茶' : '晚市';
        const periodEn =
          group.id === 'lunch'
            ? 'Lunch Set'
            : group.id === 'tea'
              ? 'Tea Set'
              : 'Dinner Set';
        return {
          ...entry,
          nameZh: `${periodZh} ${found.code} · ${found.nameZh}`,
          nameEn: `${periodEn} ${found.code} · ${found.nameEn}`,
          optionLabelZh: opt?.labelZh,
          optionLabelEn: opt?.labelEn,
          unitPrice: found.priceDineIn,
          priceSourceLabelZh: '堂食套餐價',
          priceSourceLabelEn: 'Set price',
        };
      }
    }
    return null;
  }

  if (entry.kind === 'alacarte') {
    const item = ALA_CARTE_ITEMS.find((it) => it.id === entry.itemId);
    if (!item) return null;
    const opt = item.requiredOptions?.find((o) => o.id === entry.optionId);
    if (item.requiredOptions?.length && !opt) return null;
    let unitPrice =
      priceMode === 'dinein' && item.priceDineIn !== undefined
        ? item.priceDineIn
        : item.priceDelivery;
    if (opt?.priceOverride !== undefined) {
      unitPrice = opt.priceOverride;
    }
    const usingDineIn =
      opt?.priceOverride === undefined &&
      priceMode === 'dinein' &&
      item.priceDineIn !== undefined;

    return {
      ...entry,
      nameZh: item.nameZh,
      nameEn: item.nameEn,
      optionLabelZh: opt?.labelZh,
      optionLabelEn: opt?.labelEn,
      unitPrice,
      priceSourceLabelZh: usingDineIn ? '堂食已確認價' : '外賣餐牌價',
      priceSourceLabelEn: usingDineIn ? 'Dine-in menu' : 'Delivery menu',
    };
  }

  const drink = DRINK_ITEMS.find((d) => d.id === entry.itemId);
  if (!drink || drink.unitPrice === undefined) return null;
  return {
    ...entry,
    nameZh: drink.nameZh,
    nameEn: drink.nameEn,
    unitPrice: drink.unitPrice,
    priceSourceLabelZh: '跟餐加配價',
    priceSourceLabelEn: 'Set upgrade',
  };
}

export function formatSelectionAsText(
  items: ResolvedSelectionItem[],
  lang: Language,
): string {
  const totalCount = items.reduce((sum, it) => sum + it.qty, 0);
  const totalAmount = items.reduce((sum, it) => sum + it.unitPrice * it.qty, 0);

  const lines = items.map((it) => {
    const title = lang === 'zh' ? it.nameZh : it.nameEn;
    const opt = lang === 'zh' ? it.optionLabelZh : it.optionLabelEn;
    const optText = opt ? ` (${opt})` : '';
    return `• ${it.qty}× ${title}${optText} — HK$${it.unitPrice * it.qty}`;
  });

  if (lang === 'zh') {
    return [
      'hummus 享廚館｜選餐清單',
      ...lines,
      `合計：${totalCount} 項 · 參考金額 HK$${totalAmount}`,
      '（此清單只作預先整理，供應、價格及取餐安排以餐廳確認為準）',
    ].join('\n');
  }

  return [
    'hummus 享廚館 | Selection List',
    ...lines,
    `Total: ${totalCount} item(s) · Est. HK$${totalAmount}`,
    '(This list is not a confirmed order. Availability and pricing must be confirmed with the restaurant.)',
  ].join('\n');
}
