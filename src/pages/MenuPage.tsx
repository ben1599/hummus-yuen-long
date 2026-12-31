import { useState, type MouseEvent } from 'react';
import { ArrowRight, Check, Share2 } from 'lucide-react';
import {
  ALA_CARTE_ITEMS,
  CATEGORY_LABELS,
  DRINK_ITEMS,
  SET_MENUS,
  type Language,
} from '../data/menuData';
import type { RoutePath } from '../lib/selection';

interface MenuPageProps {
  lang: Language;
  onNavigate: (path: RoutePath, hash?: string) => void;
}

export function MenuPage({ lang, onNavigate }: MenuPageProps) {
  const [sharedMenu, setSharedMenu] = useState(false);

  const goOrder = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate('/order');
  };

  const handleShareMenu = async () => {
    const url = new URL('/menu', window.location.origin);
    if (lang === 'en') url.searchParams.set('lang', 'en');
    const shareUrl = url.toString();
    const title = lang === 'zh' ? '餐牌 | hummus 享廚館' : 'Menu | hummus 享廚館';
    const text =
      lang === 'zh'
        ? 'hummus 享廚館（元朗）午市、下午茶、晚市及單點餐牌'
        : 'hummus 享廚館 (Yuen Long) lunch, tea, dinner and à la carte menu';

    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({ title, text, url: shareUrl });
        return;
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') return;
      }
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      setSharedMenu(true);
      window.setTimeout(() => setSharedMenu(false), 2200);
    } catch {
      // Ignore clipboard failure
    }
  };

  const categoriesWithItems = CATEGORY_LABELS.filter((c) => c.id !== 'all').map(
    (cat) => ({
      ...cat,
      items: ALA_CARTE_ITEMS.filter((it) => it.category === cat.id),
    }),
  );

  return (
    <div className="page-wrap">
      {/* Page Header */}
      <header className="page-header">
        <div className="container page-header-inner">
          <div>
            <p className="section-kicker">
              {lang === 'zh' ? 'HUMMUS 享廚館' : 'HUMMUS 享廚館 · MENU'}
            </p>
            <h1 className="page-title">{lang === 'zh' ? '餐牌' : 'Menu'}</h1>
            <p className="page-subtitle">
              {lang === 'zh'
                ? '套餐、單點與飲品。'
                : 'Set meals, à la carte plates & drinks.'}
            </p>
          </div>

          <div className="menu-header-actions">
            <button
              type="button"
              className="share-inline-btn"
              onClick={handleShareMenu}
            >
              {sharedMenu ? <Check size={14} /> : <Share2 size={14} />}
              <span>
                {sharedMenu
                  ? lang === 'zh'
                    ? '已複製餐牌連結'
                    : 'Menu Link Copied'
                  : lang === 'zh'
                    ? '分享餐牌'
                    : 'Share Menu'}
              </span>
            </button>

            <p className="quiet-prompt">
              <span>
                {lang === 'zh' ? '想先選好菜式？' : 'Ready to pick dishes?'}
              </span>{' '}
              <a href="/order" className="text-arrow-link" onClick={goOrder}>
                <span>{lang === 'zh' ? '前往選餐' : 'Go to Order Planner'}</span>
                <ArrowRight size={15} />
              </a>
            </p>
          </div>
        </div>
      </header>

      {/* Jump Navigation */}
      <nav
        className="jump-bar"
        aria-label={lang === 'zh' ? '餐牌段落跳轉' : 'Menu sections'}
      >
        <div className="container jump-links">
          <a href="#lunch-set">{lang === 'zh' ? '午市套餐' : 'Lunch Set'}</a>
          <a href="#tea-set">{lang === 'zh' ? '下午茶套餐' : 'Tea Set'}</a>
          <a href="#dinner-set">{lang === 'zh' ? '晚市套餐' : 'Dinner Set'}</a>
          <a href="#alacarte">{lang === 'zh' ? '單點菜式' : 'À La Carte'}</a>
          <a href="#drinks">{lang === 'zh' ? '飲品' : 'Drinks'}</a>
        </div>
      </nav>

      {/* Set Menus (Lunch, Afternoon Tea, Dinner) */}
      <section className="section">
        <div className="container">
          <div className="menu-section-note">
            <p>
              {lang === 'zh'
                ? '所有套餐均奉送汽水一罐，加 HK$5 可轉配印度香料奶茶或凍朱古力。價格只作參考，最新售價及堂食服務費以店內為準；只收現金。'
                : 'Every set includes one canned soft drink (upgrade to Masala Tea or Iced Chocolate for +HK$5). Cash only; in-store menu governs final prices and any dine-in service charge.'}
            </p>
          </div>

          <div className="set-groups-stack">
            {SET_MENUS.map((group) => (
              <section
                key={group.id}
                id={`${group.id}-set`}
                className="menu-block"
              >
                <div className="menu-block-head">
                  <div>
                    <h2 className="menu-block-title">
                      {lang === 'zh' ? group.titleZh : group.titleEn}
                    </h2>
                    <p className="menu-block-sub">
                      {lang === 'zh' ? group.subtitleZh : group.subtitleEn}
                    </p>
                  </div>
                  <span className="mono-time">{group.hours}</span>
                </div>

                <ul className="ledger-list">
                  {group.items.map((item) => (
                    <li key={item.id} className="ledger-row">
                      <span className="ledger-code">{item.code}</span>
                      <div className="ledger-main">
                        <div className="ledger-title-line">
                          <span className="ledger-name">
                            {lang === 'zh' ? item.nameZh : item.nameEn}
                          </span>
                          {item.dietTag === 'veg' && (
                            <span className="tag-inline tag-veg">
                              {lang === 'zh' ? '素食' : 'Veg'}
                            </span>
                          )}
                          {item.dietTag === 'veg_option' && (
                            <span className="tag-inline tag-veg-opt">
                              {lang === 'zh' ? '可選素食' : 'Veg option'}
                            </span>
                          )}
                        </div>
                        {(item.noteZh || item.noteEn) && (
                          <p className="ledger-desc">
                            {lang === 'zh' ? item.noteZh : item.noteEn}
                          </p>
                        )}
                      </div>
                      <div className="ledger-price-col">
                        <span className="ledger-price">HK${item.priceDineIn}</span>
                        {item.altPosterPrice && (
                          <span className="ledger-price-sub">
                            {lang === 'zh'
                              ? `海報價 HK$${item.altPosterPrice}`
                              : `Poster HK$${item.altPosterPrice}`}
                          </span>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>

                <p className="menu-footnote">
                  {lang === 'zh' ? group.pricingNoteZh : group.pricingNoteEn}
                </p>
              </section>
            ))}
          </div>
        </div>
      </section>

      {/* À La Carte Categories */}
      <section id="alacarte" className="section menu-alacarte-bg">
        <div className="container">
          <div className="menu-block-head" style={{ marginBottom: 24 }}>
            <div>
              <h2 className="menu-block-title">
                {lang === 'zh' ? '全日單點菜式' : 'All-Day À La Carte'}
              </h2>
              <p className="menu-block-sub">
                {lang === 'zh'
                  ? '同時列出已確認的堂食價及 Foodpanda 外賣平台參考價；未標示堂食價之項目僅有外賣平台資料。'
                  : 'Verified dine-in prices are shown alongside Foodpanda delivery prices where both are confirmed.'}
              </p>
            </div>
          </div>

          <div className="category-jump-row">
            {categoriesWithItems.map((cat) => (
              <a key={cat.id} href={`#cat-${cat.id}`}>
                {lang === 'zh' ? cat.labelZh : cat.labelEn}
              </a>
            ))}
          </div>

          <div className="alacarte-categories">
            {categoriesWithItems.map((cat) => (
              <section
                key={cat.id}
                id={`cat-${cat.id}`}
                className="alacarte-category-block"
              >
                <h3 className="category-heading">
                  {lang === 'zh' ? cat.labelZh : cat.labelEn}
                </h3>

                <div className="reading-grid">
                  {cat.items.map((item) => (
                    <article key={item.id} className="reading-item">
                      {item.image && (
                        <img
                          src={item.image}
                          alt={lang === 'zh' ? item.nameZh : item.nameEn}
                          className="reading-thumb"
                          loading="lazy"
                          width={96}
                          height={96}
                        />
                      )}

                      <div className="reading-body">
                        <div className="reading-top">
                          <h4 className="reading-name">
                            {lang === 'zh' ? item.nameZh : item.nameEn}
                          </h4>
                          <div className="reading-price-stack">
                            {item.priceDineIn !== undefined ? (
                              <>
                                <span className="ledger-price">
                                  {lang === 'zh'
                                    ? `堂食 HK$${item.priceDineIn}`
                                    : `Dine-in HK$${item.priceDineIn}`}
                                </span>
                                <span className="ledger-price-sub">
                                  {lang === 'zh'
                                    ? `外賣 HK$${item.priceDelivery}`
                                    : `Delivery HK$${item.priceDelivery}`}
                                </span>
                              </>
                            ) : (
                              <span className="ledger-price">
                                HK${item.priceDelivery}
                              </span>
                            )}
                          </div>
                        </div>

                        <p className="ledger-desc">
                          {lang === 'zh' ? item.descZh : item.descEn}
                        </p>

                        <div className="reading-meta">
                          {item.code && <span className="code-muted">#{item.code}</span>}
                          {item.dietTag === 'veg' && (
                            <span className="tag-inline tag-veg">
                              {lang === 'zh' ? '素食' : 'Veg'}
                            </span>
                          )}
                          {item.dietTag === 'veg_option' && (
                            <span className="tag-inline tag-veg-opt">
                              {lang === 'zh' ? '可選素食' : 'Veg option'}
                            </span>
                          )}
                          {item.isSpicy && (
                            <span className="tag-inline tag-spicy">
                              {lang === 'zh' ? '香料微辣' : 'Spiced'}
                            </span>
                          )}
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>

      {/* Drinks Section */}
      <section id="drinks" className="section">
        <div className="container">
          <div className="menu-block-head">
            <div>
              <h2 className="menu-block-title">
                {lang === 'zh' ? '飲品' : 'Drinks'}
              </h2>
              <p className="menu-block-sub">
                {lang === 'zh'
                  ? '以下為餐牌及堂食單據已確認的飲品項目，其餘飲品請向店員查詢。'
                  : 'Verified set drinks and receipt-confirmed upgrades; ask staff in-store for full beverage availability.'}
              </p>
            </div>
          </div>

          <ul className="ledger-list">
            {DRINK_ITEMS.map((drink) => (
              <li key={drink.id} className="ledger-row ledger-row-no-code">
                <div className="ledger-main">
                  <div className="ledger-title-line">
                    <span className="ledger-name">
                      {lang === 'zh' ? drink.nameZh : drink.nameEn}
                    </span>
                    {drink.code && (
                      <span className="code-muted">#{drink.code}</span>
                    )}
                  </div>
                  <p className="ledger-desc">
                    {lang === 'zh' ? drink.descZh : drink.descEn}
                  </p>
                </div>
                <div className="ledger-price-col">
                  <span className="ledger-price">
                    {lang === 'zh' ? drink.priceLabelZh : drink.priceLabelEn}
                  </span>
                </div>
              </li>
            ))}
          </ul>

          <div className="menu-bottom-cta">
            <p>
              {lang === 'zh'
                ? '想先整理好今餐想吃的菜式？'
                : 'Want to put together a list before calling or visiting?'}
            </p>
            <a href="/order" className="btn-primary" onClick={goOrder}>
              <span>{lang === 'zh' ? '前往選餐清單' : 'Open Order Planner'}</span>
              <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
