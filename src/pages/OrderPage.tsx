import { useEffect, useMemo, useState } from 'react';
import {
  Check,
  Copy,
  Minus,
  Phone,
  Plus,
  Search,
  Share2,
  Trash2,
  X,
} from 'lucide-react';
import {
  ALA_CARTE_ITEMS,
  CATEGORY_LABELS,
  DRINK_ITEMS,
  RESTAURANT_INFO,
  SET_MENUS,
  type AlaCarteItem,
  type Language,
  type MenuCategory,
  type SetMenuItem,
  type SetPeriod,
} from '../data/menuData';
import {
  buildShareSelectionUrl,
  formatSelectionAsText,
  type PriceMode,
  type ResolvedSelectionItem,
  type StoredSelectionEntry,
} from '../lib/selection';

interface OrderPageProps {
  lang: Language;
  defaultSetPeriod: SetPeriod;
  priceMode: PriceMode;
  entries: StoredSelectionEntry[];
  resolvedItems: ResolvedSelectionItem[];
  sharedLoadedCount: number;
  onDismissSharedNotice: () => void;
  onChangePriceMode: (mode: PriceMode) => void;
  onAddEntry: (
    kind: StoredSelectionEntry['kind'],
    itemId: string,
    optionId?: string,
  ) => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveKey: (key: string) => void;
  onClearAll: () => void;
}

type OrderTab = 'alacarte' | 'sets';

export function OrderPage({
  lang,
  defaultSetPeriod,
  priceMode,
  entries,
  resolvedItems,
  sharedLoadedCount,
  onDismissSharedNotice,
  onChangePriceMode,
  onAddEntry,
  onUpdateQty,
  onRemoveKey,
  onClearAll,
}: OrderPageProps) {
  const [activeTab, setActiveTab] = useState<OrderTab>('alacarte');
  const [setPeriod, setSetPeriod] = useState<SetPeriod>(defaultSetPeriod);
  const [category, setCategory] = useState<'all' | MenuCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [vegOnly, setVegOnly] = useState(false);
  const [sigOnly, setSigOnly] = useState(false);

  // Selected option per item id (defaults to undefined until user picks, or pre-select? Let's require user selection for requiredOptions or default cleanly—User asked: "套餐有必選項目時，需選好才能加入")
  const [chosenOptions, setChosenOptions] = useState<Record<string, string>>({});
  const [optionErrors, setOptionErrors] = useState<Record<string, boolean>>({});
  const [copied, setCopied] = useState(false);
  const [linkShared, setLinkShared] = useState(false);
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false);

  useEffect(() => {
    if (!mobileSheetOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileSheetOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileSheetOpen]);

  const totalCount = resolvedItems.reduce((sum, it) => sum + it.qty, 0);
  const totalAmount = resolvedItems.reduce(
    (sum, it) => sum + it.unitPrice * it.qty,
    0,
  );

  const q = searchQuery.trim().toLowerCase();

  const currentSetGroup =
    SET_MENUS.find((s) => s.id === setPeriod) ?? SET_MENUS[0];

  const filteredSetItems = useMemo(() => {
    return currentSetGroup.items.filter((item) => {
      if (sigOnly && !item.isSignature) return false;
      if (vegOnly && item.dietTag !== 'veg' && item.dietTag !== 'veg_option') {
        return false;
      }
      if (!q) return true;
      return (
        item.nameEn.toLowerCase().includes(q) ||
        item.nameZh.toLowerCase().includes(q) ||
        (item.noteEn?.toLowerCase().includes(q) ?? false) ||
        (item.noteZh?.toLowerCase().includes(q) ?? false) ||
        item.code.toLowerCase().includes(q)
      );
    });
  }, [currentSetGroup, q, sigOnly, vegOnly]);

  const filteredAlaCarte = useMemo(() => {
    return ALA_CARTE_ITEMS.filter((item) => {
      if (category !== 'all' && item.category !== category) return false;
      if (sigOnly && !item.isSignature) return false;
      if (vegOnly && item.dietTag !== 'veg' && item.dietTag !== 'veg_option') {
        return false;
      }
      if (!q) return true;
      return (
        item.nameEn.toLowerCase().includes(q) ||
        item.nameZh.toLowerCase().includes(q) ||
        item.descEn.toLowerCase().includes(q) ||
        item.descZh.toLowerCase().includes(q) ||
        (item.code?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [category, q, sigOnly, vegOnly]);

  const resetFilters = () => {
    setSearchQuery('');
    setCategory('all');
    setVegOnly(false);
    setSigOnly(false);
  };

  const selectOption = (itemId: string, optionId: string) => {
    setChosenOptions((prev) => ({ ...prev, [itemId]: optionId }));
    setOptionErrors((prev) => ({ ...prev, [itemId]: false }));
  };

  const tryAddSetItem = (item: SetMenuItem) => {
    if (item.requiredOptions && item.requiredOptions.length > 0) {
      const optId = chosenOptions[item.id];
      if (!optId) {
        setOptionErrors((prev) => ({ ...prev, [item.id]: true }));
        return;
      }
      onAddEntry('set', item.id, optId);
      return;
    }
    onAddEntry('set', item.id);
  };

  const tryAddAlaCarte = (item: AlaCarteItem) => {
    if (item.requiredOptions && item.requiredOptions.length > 0) {
      const optId = chosenOptions[item.id];
      if (!optId) {
        setOptionErrors((prev) => ({ ...prev, [item.id]: true }));
        return;
      }
      onAddEntry('alacarte', item.id, optId);
      return;
    }
    onAddEntry('alacarte', item.id);
  };

  const getAlaCartePriceDisplay = (item: AlaCarteItem) => {
    const selectedOptId = chosenOptions[item.id];
    const selectedOpt = item.requiredOptions?.find((o) => o.id === selectedOptId);
    if (selectedOpt?.priceOverride !== undefined) {
      return {
        amount: selectedOpt.priceOverride,
        sourceLabel: lang === 'zh' ? '外賣餐牌價' : 'Delivery menu',
      };
    }
    if (priceMode === 'dinein' && item.priceDineIn !== undefined) {
      return {
        amount: item.priceDineIn,
        sourceLabel: lang === 'zh' ? '堂食已確認價' : 'Dine-in menu',
      };
    }
    return {
      amount: item.priceDelivery,
      sourceLabel: lang === 'zh' ? '外賣餐牌價' : 'Delivery menu',
    };
  };

  const handleCopyList = async () => {
    if (resolvedItems.length === 0) return;
    const text = formatSelectionAsText(resolvedItems, lang);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback textarea copy
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const handleShareLink = async () => {
    if (resolvedItems.length === 0) return;
    const url = buildShareSelectionUrl(entries, lang);
    const title = lang === 'zh' ? 'hummus 享廚館｜選餐清單' : 'hummus 享廚館 | Shared Selection';
    const text =
      lang === 'zh'
        ? `我整理了 hummus 享廚館的選餐清單（${totalCount} 項，約 HK$${totalAmount}），一起看看：`
        : `Here is a shared selection list for hummus 享廚館 (${totalCount} items, est. HK$${totalAmount}):`;

    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({ title, text, url });
        return;
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') return;
      }
    }

    try {
      await navigator.clipboard.writeText(url);
      setLinkShared(true);
      window.setTimeout(() => setLinkShared(false), 2400);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = url;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setLinkShared(true);
      window.setTimeout(() => setLinkShared(false), 2400);
    }
  };

  const whatsappHref = useMemo(() => {
    if (resolvedItems.length === 0) return RESTAURANT_INFO.whatsappUrl;
    const text = formatSelectionAsText(resolvedItems, lang);
    return `${RESTAURANT_INFO.whatsappUrl}?text=${encodeURIComponent(text)}`;
  }, [resolvedItems, lang]);

  const renderSummaryContent = () => (
    <div className="summary-card-inner">
      <div className="summary-head">
        <div>
          <h2 className="summary-title">
            {lang === 'zh' ? '選餐清單' : 'Selection List'}
          </h2>
          <p className="summary-count">
            {lang === 'zh'
              ? `已選 ${totalCount} 項`
              : `${totalCount} item(s) selected`}
          </p>
        </div>

        {resolvedItems.length > 0 && (
          <button
            type="button"
            className="text-clear-btn"
            onClick={onClearAll}
            aria-label={lang === 'zh' ? '清空選餐清單' : 'Clear selection list'}
          >
            <Trash2 size={14} />
            <span>{lang === 'zh' ? '清空' : 'Clear'}</span>
          </button>
        )}
      </div>

      <div className="summary-list">
        {resolvedItems.length === 0 ? (
          <p className="summary-empty">
            {lang === 'zh'
              ? '清單暫時為空。從左側選擇套餐或單點菜式加入清單，整理好後再致電或傳送訊息給餐廳確認。'
              : 'Your selection list is empty. Add sets or à la carte dishes on the left, then contact the restaurant to confirm.'}
          </p>
        ) : (
          resolvedItems.map((item) => (
            <div key={item.key} className="summary-row">
              <div className="summary-row-info">
                <div className="summary-row-name">
                  {lang === 'zh' ? item.nameZh : item.nameEn}
                </div>
                {(item.optionLabelZh || item.optionLabelEn) && (
                  <div className="summary-row-opt">
                    {lang === 'zh' ? item.optionLabelZh : item.optionLabelEn}
                  </div>
                )}
                <div className="summary-row-price">
                  HK${item.unitPrice} ·{' '}
                  {lang === 'zh' ? item.priceSourceLabelZh : item.priceSourceLabelEn}
                </div>
              </div>

              <div className="summary-row-controls">
                <div className="qty-stepper">
                  <button
                    type="button"
                    className="qty-btn"
                    onClick={() => onUpdateQty(item.key, -1)}
                    aria-label={
                      lang === 'zh'
                        ? `減少 ${item.nameZh} 數量`
                        : `Decrease quantity of ${item.nameEn}`
                    }
                  >
                    <Minus size={14} />
                  </button>
                  <span className="qty-val">{item.qty}</span>
                  <button
                    type="button"
                    className="qty-btn"
                    onClick={() => onUpdateQty(item.key, 1)}
                    aria-label={
                      lang === 'zh'
                        ? `增加 ${item.nameZh} 數量`
                        : `Increase quantity of ${item.nameEn}`
                    }
                  >
                    <Plus size={14} />
                  </button>
                </div>

                <div className="summary-line-right">
                  <span className="summary-line-total">
                    HK${item.unitPrice * item.qty}
                  </span>
                  <button
                    type="button"
                    className="remove-link"
                    onClick={() => onRemoveKey(item.key)}
                  >
                    {lang === 'zh' ? '移除' : 'Remove'}
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="summary-footer">
        <div className="summary-total-row">
          <span>{lang === 'zh' ? '參考總金額' : 'Estimated Total'}</span>
          <strong>HK${totalAmount}</strong>
        </div>

        <p className="summary-disclaimer">
          {lang === 'zh'
            ? '此清單不代表已下單，供應、價格及取餐安排需由餐廳確認。只收現金。'
            : 'This list is not a confirmed order. Availability, final pricing and pickup must be confirmed with the restaurant. Cash only.'}
        </p>

        <div className="summary-actions">
          <button
            type="button"
            className="btn-primary btn-full"
            disabled={resolvedItems.length === 0}
            onClick={handleShareLink}
          >
            {linkShared ? <Check size={16} /> : <Share2 size={16} />}
            <span>
              {linkShared
                ? lang === 'zh'
                  ? '已複製分享連結'
                  : 'Share Link Copied'
                : lang === 'zh'
                  ? '分享選餐連結給朋友'
                  : 'Share Selection Link'}
            </span>
          </button>

          <button
            type="button"
            className="btn-secondary btn-full"
            disabled={resolvedItems.length === 0}
            onClick={handleCopyList}
          >
            {copied ? <Check size={16} /> : <Copy size={16} />}
            <span>
              {copied
                ? lang === 'zh'
                  ? '已複製選餐清單'
                  : 'Selection Copied'
                : lang === 'zh'
                  ? '複製選餐清單文字'
                  : 'Copy List Text'}
            </span>
          </button>

          <div className="summary-secondary-row">
            <a href={RESTAURANT_INFO.phoneTel} className="btn-secondary btn-half">
              <Phone size={15} />
              <span>
                {lang === 'zh'
                  ? `致電確認 ${RESTAURANT_INFO.phoneDisplay}`
                  : `Call ${RESTAURANT_INFO.phoneDisplay}`}
              </span>
            </a>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className={`btn-secondary btn-half ${resolvedItems.length === 0 ? 'btn-muted' : ''}`}
            >
              <span>{lang === 'zh' ? 'WhatsApp 查詢' : 'WhatsApp'}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="page-wrap order-page-wrap">
      <header className="page-header">
        <div className="container">
          <p className="section-kicker">
            {lang === 'zh' ? 'HUMMUS 享廚館' : 'HUMMUS 享廚館 · PLANNER'}
          </p>
          <h1 className="page-title">{lang === 'zh' ? '選餐' : 'Order Planner'}</h1>
          <p className="page-subtitle">
            {lang === 'zh'
              ? '先選好想吃的，再分享給朋友或聯絡餐廳確認。'
              : 'Pick what you would like first, then share with friends or contact the restaurant to confirm.'}
          </p>
          {sharedLoadedCount > 0 && (
            <div className="shared-banner" role="status">
              <span>
                {lang === 'zh'
                  ? `已載入分享的選餐清單（共 ${sharedLoadedCount} 項），您可以繼續增減菜式。`
                  : `Loaded shared selection list (${sharedLoadedCount} items). You can adjust items below.`}
              </span>
              <button
                type="button"
                className="shared-banner-close"
                onClick={onDismissSharedNotice}
                aria-label={lang === 'zh' ? '關閉提示' : 'Dismiss'}
              >
                <X size={16} />
              </button>
            </div>
          )}
        </div>
      </header>

      <div className="container order-layout">
        {/* Left 66%: Search, Filters & Dish List */}
        <div className="order-browser">
          <div className="order-controls">
            {/* Search & Price Mode */}
            <div className="controls-row-top">
              <div className="search-field">
                <Search size={16} aria-hidden="true" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={
                    lang === 'zh'
                      ? '搜尋菜式、香料或編號'
                      : 'Search dishes, ingredients or #code'
                  }
                  aria-label={lang === 'zh' ? '搜尋菜式' : 'Search dishes'}
                />
              </div>

              <div className="mode-toggle" role="group" aria-label="Menu type">
                <button
                  type="button"
                  className={activeTab === 'alacarte' ? 'active' : ''}
                  onClick={() => setActiveTab('alacarte')}
                >
                  {lang === 'zh' ? '單點菜式' : 'À La Carte'}
                </button>
                <button
                  type="button"
                  className={activeTab === 'sets' ? 'active' : ''}
                  onClick={() => setActiveTab('sets')}
                >
                  {lang === 'zh' ? '套餐時段' : 'Set Menus'}
                </button>
              </div>
            </div>

            {/* Secondary Filters */}
            <div className="controls-row-sub">
              <div className="filter-chips">
                <button
                  type="button"
                  className={`chip-btn ${sigOnly ? 'active' : ''}`}
                  onClick={() => setSigOnly((v) => !v)}
                >
                  {lang === 'zh' ? '招牌菜' : 'House Picks'}
                </button>
                <button
                  type="button"
                  className={`chip-btn ${vegOnly ? 'active' : ''}`}
                  onClick={() => setVegOnly((v) => !v)}
                >
                  {lang === 'zh' ? '素食／可選素食' : 'Veg / Veg Option'}
                </button>
              </div>

              {activeTab === 'alacarte' && (
                <div
                  className="price-mode-switch"
                  role="group"
                  aria-label={lang === 'zh' ? '價格模式' : 'Price mode'}
                >
                  <button
                    type="button"
                    className={priceMode === 'dinein' ? 'active' : ''}
                    onClick={() => onChangePriceMode('dinein')}
                  >
                    {lang === 'zh' ? '堂食已確認價優先' : 'Dine-in Confirmed'}
                  </button>
                  <button
                    type="button"
                    className={priceMode === 'delivery' ? 'active' : ''}
                    onClick={() => onChangePriceMode('delivery')}
                  >
                    {lang === 'zh' ? 'Foodpanda 外賣價' : 'Delivery Menu'}
                  </button>
                </div>
              )}
            </div>

            {/* Category / Set Period Strip */}
            {activeTab === 'sets' ? (
              <div className="period-pills" role="tablist" aria-label="Set periods">
                {SET_MENUS.map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    role="tab"
                    aria-selected={setPeriod === g.id}
                    className={`cat-pill ${setPeriod === g.id ? 'active' : ''}`}
                    onClick={() => setSetPeriod(g.id)}
                  >
                    <span>{lang === 'zh' ? g.titleZh : g.titleEn}</span>{' '}
                    <span className="pill-hours">{g.hours}</span>
                  </button>
                ))}
              </div>
            ) : (
              <div className="period-pills">
                {CATEGORY_LABELS.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    className={`cat-pill ${category === cat.id ? 'active' : ''}`}
                    onClick={() => setCategory(cat.id)}
                  >
                    {lang === 'zh' ? cat.labelZh : cat.labelEn}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* List Content */}
          {activeTab === 'sets' ? (
            <div className="order-list-section">
              <p className="order-list-note">
                {lang === 'zh'
                  ? currentSetGroup.pricingNoteZh
                  : currentSetGroup.pricingNoteEn}
              </p>

              {filteredSetItems.length === 0 ? (
                <div className="empty-search-box">
                  <p>
                    {lang === 'zh'
                      ? '找不到符合條件的套餐項目。'
                      : 'No set items match your current filters.'}
                  </p>
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={resetFilters}
                  >
                    {lang === 'zh' ? '重設篩選' : 'Reset Filters'}
                  </button>
                </div>
              ) : (
                <ul className="order-items-list">
                  {filteredSetItems.map((item) => {
                    const selectedOpt = chosenOptions[item.id];
                    const hasError = optionErrors[item.id];
                    return (
                      <li key={item.id} className="order-item-row">
                        <div className="order-item-content">
                          <div className="order-tier-1">
                            <h3 className="order-item-name">
                              {lang === 'zh' ? item.nameZh : item.nameEn}
                            </h3>
                            <span className="order-item-price">
                              HK${item.priceDineIn}
                            </span>
                          </div>

                          {(item.noteZh || item.noteEn) && (
                            <p className="order-tier-2">
                              {lang === 'zh' ? item.noteZh : item.noteEn}
                            </p>
                          )}

                          {item.requiredOptions && (
                            <div className="option-picker">
                              <span className="option-prompt">
                                {lang === 'zh' ? '請先選擇：' : 'Choose option:'}
                              </span>
                              <div className="option-buttons">
                                {item.requiredOptions.map((opt) => (
                                  <button
                                    key={opt.id}
                                    type="button"
                                    className={`opt-btn ${selectedOpt === opt.id ? 'selected' : ''}`}
                                    onClick={() => selectOption(item.id, opt.id)}
                                  >
                                    {lang === 'zh' ? opt.labelZh : opt.labelEn}
                                  </button>
                                ))}
                              </div>
                              {hasError && (
                                <p className="option-error" role="alert">
                                  {lang === 'zh'
                                    ? '請先點選以上配搭或口味再加入清單。'
                                    : 'Please choose an option above before adding.'}
                                </p>
                              )}
                            </div>
                          )}

                          <div className="order-tier-3">
                            <span>
                              {lang === 'zh'
                                ? `${currentSetGroup.titleZh} ${item.code}`
                                : `${currentSetGroup.titleEn} ${item.code}`}
                            </span>
                            {item.dietTag === 'veg' && (
                              <span>· {lang === 'zh' ? '素食' : 'Veg'}</span>
                            )}
                            {item.dietTag === 'veg_option' && (
                              <span>
                                · {lang === 'zh' ? '可選素食' : 'Veg option'}
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="order-item-action">
                          <button
                            type="button"
                            className="add-touch-btn"
                            onClick={() => tryAddSetItem(item)}
                          >
                            <Plus size={16} aria-hidden="true" />
                            <span>{lang === 'zh' ? '加入' : 'Add'}</span>
                          </button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}

              {/* Set Drink Upgrades */}
              <div className="drink-upgrade-box">
                <h3 className="drink-upgrade-heading">
                  {lang === 'zh' ? '跟餐飲品升級（+HK$5）' : 'Set Drink Upgrades (+HK$5)'}
                </h3>
                <div className="drink-upgrade-list">
                  {DRINK_ITEMS.filter((d) => d.unitPrice !== undefined).map((drink) => (
                    <div key={drink.id} className="drink-upgrade-row">
                      <div>
                        <span className="drink-upgrade-name">
                          {lang === 'zh' ? drink.nameZh : drink.nameEn}
                        </span>
                        <span className="drink-upgrade-price"> +HK${drink.unitPrice}</span>
                      </div>
                      <button
                        type="button"
                        className="add-touch-btn"
                        onClick={() => onAddEntry('drink', drink.id)}
                      >
                        <Plus size={16} aria-hidden="true" />
                        <span>{lang === 'zh' ? '加入' : 'Add'}</span>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="order-list-section">
              <p className="order-list-note">
                {priceMode === 'dinein'
                  ? lang === 'zh'
                    ? '部分單點菜式已列出堂食實價；未有堂食價目記錄之菜式會顯示 Foodpanda 餐牌價。'
                    : 'Verified dine-in prices are used where confirmed; items without an in-store sheet price show the Foodpanda listing.'
                  : lang === 'zh'
                    ? '現正顯示 Foodpanda 外賣平台餐牌價作為參考。'
                    : 'Showing Foodpanda delivery listing prices as reference.'}
              </p>

              {filteredAlaCarte.length === 0 ? (
                <div className="empty-search-box">
                  <p>
                    {lang === 'zh'
                      ? '找不到符合條件的菜式，請嘗試重設搜尋或分類。'
                      : 'No dishes match your search or filters.'}
                  </p>
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={resetFilters}
                  >
                    {lang === 'zh' ? '重設篩選' : 'Reset Filters'}
                  </button>
                </div>
              ) : (
                <ul className="order-items-list">
                  {filteredAlaCarte.map((item) => {
                    const priceInfo = getAlaCartePriceDisplay(item);
                    const selectedOpt = chosenOptions[item.id];
                    const hasError = optionErrors[item.id];

                    return (
                      <li key={item.id} className="order-item-row">
                        <div className="order-item-content">
                          <div className="order-tier-1">
                            <h3 className="order-item-name">
                              {lang === 'zh' ? item.nameZh : item.nameEn}
                            </h3>
                            <span className="order-item-price">
                              HK${priceInfo.amount}
                            </span>
                          </div>

                          <p className="order-tier-2">
                            {lang === 'zh' ? item.descZh : item.descEn}
                          </p>

                          {item.requiredOptions && (
                            <div className="option-picker">
                              <span className="option-prompt">
                                {lang === 'zh' ? '請先選擇：' : 'Choose option:'}
                              </span>
                              <div className="option-buttons">
                                {item.requiredOptions.map((opt) => (
                                  <button
                                    key={opt.id}
                                    type="button"
                                    className={`opt-btn ${selectedOpt === opt.id ? 'selected' : ''}`}
                                    onClick={() => selectOption(item.id, opt.id)}
                                  >
                                    {lang === 'zh' ? opt.labelZh : opt.labelEn}
                                  </button>
                                ))}
                              </div>
                              {hasError && (
                                <p className="option-error" role="alert">
                                  {lang === 'zh'
                                    ? '請先點選選項再加入清單。'
                                    : 'Please select an option before adding.'}
                                </p>
                              )}
                            </div>
                          )}

                          <div className="order-tier-3">
                            <span>{priceInfo.sourceLabel}</span>
                            {item.code && <span>· #{item.code}</span>}
                            {item.dietTag === 'veg' && (
                              <span>· {lang === 'zh' ? '素食' : 'Veg'}</span>
                            )}
                            {item.dietTag === 'veg_option' && (
                              <span>
                                · {lang === 'zh' ? '可選素食' : 'Veg option'}
                              </span>
                            )}
                            {item.isSpicy && (
                              <span>· {lang === 'zh' ? '香料微辣' : 'Spiced'}</span>
                            )}
                          </div>
                        </div>

                        <div className="order-item-action">
                          <button
                            type="button"
                            className="add-touch-btn"
                            onClick={() => tryAddAlaCarte(item)}
                          >
                            <Plus size={16} aria-hidden="true" />
                            <span>{lang === 'zh' ? '加入' : 'Add'}</span>
                          </button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          )}
        </div>

        {/* Right 34% Desktop Sticky Summary */}
        <aside
          className="order-summary-desktop"
          aria-label={lang === 'zh' ? '選餐清單摘要' : 'Selection summary'}
        >
          {renderSummaryContent()}
        </aside>
      </div>

      {/* Mobile Bottom Bar */}
      <div className="mobile-bottom-bar">
        <div className="mobile-bar-info">
          <span className="mobile-bar-count">
            {lang === 'zh'
              ? `選餐清單 · ${totalCount} 項`
              : `Selection · ${totalCount} item(s)`}
          </span>
          <strong className="mobile-bar-total">HK${totalAmount}</strong>
        </div>
        <button
          type="button"
          className="btn-primary mobile-bar-btn"
          onClick={() => setMobileSheetOpen(true)}
        >
          {lang === 'zh' ? '查看清單' : 'View List'}
        </button>
      </div>

      {/* Mobile Expandable Sheet */}
      {mobileSheetOpen && (
        <div
          className="mobile-sheet-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={lang === 'zh' ? '選餐清單' : 'Selection List'}
          onClick={() => setMobileSheetOpen(false)}
        >
          <div
            className="mobile-sheet-panel"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mobile-sheet-close-bar">
              <span className="mono-time">HUMMUS 享廚館</span>
              <button
                type="button"
                className="sheet-close-btn"
                onClick={() => setMobileSheetOpen(false)}
                aria-label={lang === 'zh' ? '關閉清單' : 'Close list'}
              >
                <X size={20} />
              </button>
            </div>
            {renderSummaryContent()}
          </div>
        </div>
      )}
    </div>
  );
}
