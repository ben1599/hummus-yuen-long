import { useState, type MouseEvent } from 'react';
import { ArrowRight, ArrowUpRight, Check, Phone, Share2 } from 'lucide-react';
import {
  HOME_SIGNATURES,
  RESTAURANT_INFO,
  type Language,
} from '../data/menuData';
import type { RoutePath } from '../lib/selection';

interface HomePageProps {
  lang: Language;
  onNavigate: (path: RoutePath, hash?: string) => void;
}

export function HomePage({ lang, onNavigate }: HomePageProps) {
  const [sharedHome, setSharedHome] = useState(false);

  const go = (e: MouseEvent<HTMLAnchorElement>, path: RoutePath, hash?: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(path, hash);
  };

  const handleShareSite = async () => {
    const url = new URL('/', window.location.origin);
    if (lang === 'en') url.searchParams.set('lang', 'en');
    const shareUrl = url.toString();
    const title = 'hummus 享廚館 — 元朗地中海・中東・印度料理';
    const text =
      lang === 'zh'
        ? '元朗安駿里 hummus 享廚館：查看餐牌或一起選餐'
        : 'hummus 享廚館 in Yuen Long — view the menu or plan a table share';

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
      setSharedHome(true);
      window.setTimeout(() => setSharedHome(false), 2200);
    } catch {
      // Ignore clipboard failure
    }
  };

  const fourShowcaseCards = [
    {
      id: 'card-seafood',
      image: '/images/seafood-platter.webp',
      titleZh: '地中海海鮮與沙律',
      titleEn: 'Seafood & Mezze',
      subZh: '烤大蝦、帶子與中東沾醬拼盤',
      subEn: 'Spiced prawns, scallops & four-dip platter',
      ctaZh: '查看餐牌',
      ctaEn: 'View Menu',
      to: '/menu' as RoutePath,
    },
    {
      id: 'card-mutton',
      image: HOME_SIGNATURES[0].image,
      titleZh: HOME_SIGNATURES[0].nameZh,
      titleEn: HOME_SIGNATURES[0].nameEn,
      subZh: HOME_SIGNATURES[0].priceNoteZh,
      subEn: HOME_SIGNATURES[0].priceNoteEn,
      ctaZh: '開始選餐',
      ctaEn: 'Plan Order',
      to: '/order' as RoutePath,
    },
    {
      id: 'card-kebab',
      image: HOME_SIGNATURES[1].image,
      titleZh: HOME_SIGNATURES[1].nameZh,
      titleEn: HOME_SIGNATURES[1].nameEn,
      subZh: HOME_SIGNATURES[1].priceNoteZh,
      subEn: HOME_SIGNATURES[1].priceNoteEn,
      ctaZh: '午・晚市套餐',
      ctaEn: 'Set Menus',
      to: '/menu' as RoutePath,
    },
    {
      id: 'card-fattoush',
      image: HOME_SIGNATURES[2].image,
      titleZh: HOME_SIGNATURES[2].nameZh,
      titleEn: HOME_SIGNATURES[2].nameEn,
      subZh: HOME_SIGNATURES[2].priceNoteZh,
      subEn: HOME_SIGNATURES[2].priceNoteEn,
      ctaZh: '完整單點',
      ctaEn: 'À La Carte',
      to: '/menu' as RoutePath,
    },
  ];

  return (
    <>
      {/* 1. Centered Pen-and-Ink Hero on Crisp White Canvas (Brawn-inspired) */}
      <section className="brawn-hero">
        <div className="container brawn-hero-inner">
          <figure className="sketch-figure">
            <img
              src="/images/storefront-sketch.jpg"
              alt={
                lang === 'zh'
                  ? 'hummus 享廚館元朗安駿里店面手繪素描'
                  : 'Hand-drawn architectural ink illustration of hummus 享廚館 storefront on On Chun Lane, Yuen Long'
              }
              className="sketch-img"
              width={1200}
              height={900}
            />
          </figure>

          <p className="hero-eyebrow">
            {lang === 'zh'
              ? 'HUMMUS 享廚館 · 元朗安駿里'
              : 'A NEIGHBOURHOOD KITCHEN ON ON CHUN LANE, YUEN LONG'}
          </p>

          <h1 className="hero-title">
            {lang === 'zh' ? (
              <>
                <span className="hero-accent">元朗街角，</span>
                <br />
                一桌<span className="no-break">地中海</span>。
              </>
            ) : (
              <>
                A Mediterranean Table
                <br />
                on a <span className="hero-accent">Yuen Long</span> Corner.
              </>
            )}
          </h1>

          <p className="hero-lead">
            {lang === 'zh'
              ? '看看餐牌，選一道喜歡的。和朋友見面，或和家人坐下來吃一頓飯。'
              : 'Look through the menu and choose what sounds good today. Meet friends at the tile tables, or sit down with family for dinner.'}
          </p>

          <div className="hero-actions">
            <a
              href="/menu"
              className="oval-btn oval-btn-solid"
              onClick={(e) => go(e, '/menu')}
            >
              <span>{lang === 'zh' ? '查看餐牌' : 'View Menu'}</span>
            </a>

            <a
              href="/order"
              className="oval-btn"
              onClick={(e) => go(e, '/order')}
            >
              <span>{lang === 'zh' ? '開始選餐' : 'Plan Order'}</span>
            </a>

            <a href={RESTAURANT_INFO.phoneTel} className="hero-phone-link">
              {lang === 'zh'
                ? `致電訂座 ${RESTAURANT_INFO.phoneDisplay}`
                : `Call ${RESTAURANT_INFO.phoneDisplay}`}
            </a>
          </div>
        </div>
      </section>

      {/* 2. Warm Ivory Split Band: Opening Hours, Visit & Interior Photo (#f6f6eb) */}
      <section id="visit" className="ivory-band">
        <div className="container ivory-grid">
          <div className="ivory-left">
            <p className="section-kicker">
              {lang === 'zh' ? '到店・訂座・營業時間' : 'HOURS & RESERVATIONS'}
            </p>
            <h2 className="section-title">
              {lang === 'zh'
                ? '每日營業，中東沾醬、烤餅與香料咖喱'
                : 'Levantine dips, warm naan & slow-cooked curries'}
            </h2>
            <p className="body-prose" style={{ marginTop: 14 }}>
              {lang === 'zh'
                ? '位於元朗安駿里，元朗公共圖書館對面。設有午市、下午茶及晚市套餐，亦可全日單點分享。'
                : 'Located on On Chun Lane opposite Yuen Long Public Library. Serving daily lunch, afternoon tea and dinner sets alongside all-day à la carte plates.'}
            </p>

            {/* Hairline-ruled schedule table matching Brawn rhythm */}
            <dl className="schedule-ledger">
              <div className="schedule-row">
                <dt>{lang === 'zh' ? '午市・下午茶・晚市' : 'Opening Hours'}</dt>
                <dd>
                  <span className="italic-num">11:00 – 22:00</span>{' '}
                  <span className="schedule-sub">
                    {lang === 'zh'
                      ? '（午市 11–15 / 茶餐 15–17 / 晚市 17–22）'
                      : '(Lunch 11–15 · Tea 15–17 · Dinner 17–22)'}
                  </span>
                </dd>
              </div>

              <div className="schedule-row">
                <dt>{lang === 'zh' ? '地址' : 'Address'}</dt>
                <dd>
                  {lang === 'zh'
                    ? RESTAURANT_INFO.addressZh
                    : RESTAURANT_INFO.addressEn}
                </dd>
              </div>

              <div className="schedule-row">
                <dt>{lang === 'zh' ? '電話 / WhatsApp' : 'Telephone'}</dt>
                <dd>
                  <a href={RESTAURANT_INFO.phoneTel} className="inline-underline">
                    <span className="italic-num">{RESTAURANT_INFO.phoneDisplay}</span>
                  </a>
                  <span className="schedule-sub">
                    {' · '}
                    {lang === 'zh'
                      ? '只收現金'
                      : 'Cash only'}
                  </span>
                </dd>
              </div>
            </dl>

            <div className="ivory-actions">
              <a
                href={RESTAURANT_INFO.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="oval-btn"
              >
                <span>{lang === 'zh' ? '地圖路線' : 'Google Maps'}</span>
                <ArrowUpRight size={14} />
              </a>

              <a
                href={RESTAURANT_INFO.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="text-arrow-link"
              >
                <Phone size={14} />
                <span>WhatsApp {RESTAURANT_INFO.phoneDisplay}</span>
              </a>

              <button
                type="button"
                className="share-inline-btn"
                onClick={handleShareSite}
              >
                {sharedHome ? <Check size={14} /> : <Share2 size={14} />}
                <span>
                  {sharedHome
                    ? lang === 'zh'
                      ? '已複製網站連結'
                      : 'Link Copied'
                    : lang === 'zh'
                      ? '分享餐廳網站'
                      : 'Share Website'}
                </span>
              </button>
            </div>
          </div>

          <div className="ivory-right">
            <figure className="ivory-photo-frame">
              <img
                src="/images/interior-lamps.webp"
                alt={
                  lang === 'zh'
                    ? 'hummus 享廚館店內土耳其彩繪吊燈與花磚天花'
                    : 'Stained-glass mosaic pendant lamps inside hummus 享廚館'
                }
                loading="lazy"
                width={900}
                height={1100}
              />
              <figcaption>
                {lang === 'zh'
                  ? '元朗安駿里2號怡康大廈地下14號舖 · 店內花磚與彩繪吊燈'
                  : 'Shop 14, 2 On Chun Lane · Mosaic lamps & patterned tiles inside'}
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 3. Flush 4-Column Editorial Photo + Oval CTA Grid (Brawn-inspired) */}
      <section className="flush-grid-section">
        <div className="flush-grid-header">
          <div className="container flush-header-inner">
            <div>
              <p className="section-kicker">
                {lang === 'zh' ? '廚房精選' : 'FROM THE KITCHEN'}
              </p>
              <h2 className="section-title">
                {lang === 'zh' ? '招牌料理與街坊常點' : 'Signature dishes & set plates'}
              </h2>
            </div>
            <a
              href="/menu"
              className="text-arrow-link"
              onClick={(e) => go(e, '/menu')}
            >
              <span>{lang === 'zh' ? '瀏覽完整餐牌' : 'Full Menu'}</span>
              <ArrowRight size={15} />
            </a>
          </div>
        </div>

        <div className="flush-four-grid">
          {fourShowcaseCards.map((card) => (
            <article key={card.id} className="flush-card">
              <a
                href={card.to}
                className="flush-card-photo"
                onClick={(e) => go(e, card.to)}
              >
                <img
                  src={card.image}
                  alt={lang === 'zh' ? card.titleZh : card.titleEn}
                  loading="lazy"
                  width={600}
                  height={720}
                />
              </a>
              <div className="flush-card-body">
                <h3 className="flush-card-title">
                  {lang === 'zh' ? card.titleZh : card.titleEn}
                </h3>
                <p className="flush-card-sub">
                  {lang === 'zh' ? card.subZh : card.subEn}
                </p>
                <a
                  href={card.to}
                  className="oval-btn"
                  onClick={(e) => go(e, card.to)}
                >
                  <span>{lang === 'zh' ? card.ctaZh : card.ctaEn}</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
