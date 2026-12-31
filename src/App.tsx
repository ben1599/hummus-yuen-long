import { useCallback, useEffect, useMemo, useState } from 'react';
import { RESTAURANT_INFO, type Language, type SetPeriod } from './data/menuData';
import { SiteHeader } from './components/SiteHeader';
import { HomePage } from './pages/HomePage';
import { MenuPage } from './pages/MenuPage';
import { OrderPage } from './pages/OrderPage';
import {
  buildSelectionKey,
  decodeSelectionQuery,
  loadSelection,
  resolveSelectionItem,
  saveSelection,
  type PriceMode,
  type RoutePath,
  type StoredSelectionEntry,
} from './lib/selection';

function normalizePath(pathname: string): RoutePath {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/menu') return '/menu';
  if (clean === '/order') return '/order';
  return '/';
}

function getDefaultSetPeriodHK(): SetPeriod {
  const now = new Date();
  const hkHourStr = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Hong_Kong',
    hour: '2-digit',
    hour12: false,
  }).format(now);
  const hour = Number.parseInt(hkHourStr, 10);
  if (hour >= 15 && hour < 17) return 'tea';
  if (hour >= 17 && hour < 22) return 'dinner';
  return 'lunch';
}

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('lang') === 'en' ? 'en' : 'zh';
  });
  const [currentPath, setCurrentPath] = useState<RoutePath>(() =>
    normalizePath(window.location.pathname),
  );
  const [priceMode, setPriceMode] = useState<PriceMode>('dinein');
  const [sharedLoadedCount, setSharedLoadedCount] = useState<number>(0);
  const [entries, setEntries] = useState<StoredSelectionEntry[]>(() => {
    const fromUrl = decodeSelectionQuery(window.location.search);
    if (fromUrl.length > 0) return fromUrl;
    return loadSelection();
  });

  useEffect(() => {
    const fromUrl = decodeSelectionQuery(window.location.search);
    if (fromUrl.length > 0) {
      setSharedLoadedCount(fromUrl.reduce((sum, it) => sum + it.qty, 0));
    }
  }, []);

  const defaultSetPeriod = useMemo(() => getDefaultSetPeriodHK(), []);

  useEffect(() => {
    saveSelection(entries);
  }, [entries]);

  const resolvedItems = useMemo(() => {
    return entries
      .map((entry) => resolveSelectionItem(entry, priceMode))
      .filter((item): item is NonNullable<typeof item> => item !== null);
  }, [entries, priceMode]);

  const totalCount = resolvedItems.reduce((sum, it) => sum + it.qty, 0);

  // Sync browser back/forward
  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Sync document title & html lang per route and language
  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-Hant' : 'en';

    if (currentPath === '/menu') {
      document.title =
        lang === 'zh'
          ? '餐牌 | hummus 享廚館 — 元朗'
          : 'Menu | hummus 享廚館 — Yuen Long';
    } else if (currentPath === '/order') {
      document.title =
        lang === 'zh'
          ? '選餐 | hummus 享廚館 — 元朗'
          : 'Order Planner | hummus 享廚館 — Yuen Long';
    } else {
      document.title =
        lang === 'zh'
          ? 'hummus 享廚館 — 元朗街角，一桌地中海'
          : 'hummus 享廚館 — Mediterranean & Indian Kitchen in Yuen Long';
    }
  }, [currentPath, lang]);

  // Handle initial hash scroll on direct load to /#visit
  useEffect(() => {
    if (window.location.hash === '#visit' && currentPath === '/') {
      const target = document.getElementById('visit');
      if (target) {
        window.requestAnimationFrame(() => {
          target.scrollIntoView({ behavior: 'auto' });
        });
      }
    }
  }, [currentPath]);

  const navigate = useCallback((path: RoutePath, hash?: string) => {
    const nextUrl = hash ? `${path}#${hash}` : path;
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    if (
      window.location.pathname !== path ||
      (hash && window.location.hash !== `#${hash}`) ||
      (!hash && window.location.hash)
    ) {
      window.history.pushState({}, '', nextUrl);
    }

    setCurrentPath(path);

    if (hash) {
      window.setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
        }
      }, 40);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const handleAddEntry = useCallback(
    (
      kind: StoredSelectionEntry['kind'],
      itemId: string,
      optionId?: string,
    ) => {
      const key = buildSelectionKey(kind, itemId, optionId);
      setEntries((prev) => {
        const existing = prev.find((it) => it.key === key);
        if (existing) {
          return prev.map((it) =>
            it.key === key ? { ...it, qty: it.qty + 1 } : it,
          );
        }
        return [...prev, { key, kind, itemId, optionId, qty: 1 }];
      });
    },
    [],
  );

  const handleUpdateQty = useCallback((key: string, delta: number) => {
    setEntries((prev) =>
      prev
        .map((it) => (it.key === key ? { ...it, qty: it.qty + delta } : it))
        .filter((it) => it.qty > 0),
    );
  }, []);

  const handleRemoveKey = useCallback((key: string) => {
    setEntries((prev) => prev.filter((it) => it.key !== key));
  }, []);

  const handleClearAll = useCallback(() => {
    setEntries([]);
    setSharedLoadedCount(0);
  }, []);

  return (
    <div className="app-shell">
      <SiteHeader
        lang={lang}
        currentPath={currentPath}
        totalCount={totalCount}
        onChangeLang={setLang}
        onNavigate={navigate}
      />

      <main id="main-content">
        {currentPath === '/' && (
          <HomePage lang={lang} onNavigate={navigate} />
        )}
        {currentPath === '/menu' && (
          <MenuPage lang={lang} onNavigate={navigate} />
        )}
        {currentPath === '/order' && (
          <OrderPage
            lang={lang}
            defaultSetPeriod={defaultSetPeriod}
            priceMode={priceMode}
            entries={entries}
            resolvedItems={resolvedItems}
            sharedLoadedCount={sharedLoadedCount}
            onDismissSharedNotice={() => setSharedLoadedCount(0)}
            onChangePriceMode={setPriceMode}
            onAddEntry={handleAddEntry}
            onUpdateQty={handleUpdateQty}
            onRemoveKey={handleRemoveKey}
            onClearAll={handleClearAll}
          />
        )}
      </main>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div className="footer-emblem" aria-hidden="true">
            <span>h</span>
          </div>

          <div className="footer-col">
            <h4>{lang === 'zh' ? '地址與位置' : 'Location'}</h4>
            <p>
              {lang === 'zh'
                ? RESTAURANT_INFO.addressZh
                : RESTAURANT_INFO.addressEn}
            </p>
            <p className="footer-muted">
              {lang === 'zh'
                ? RESTAURANT_INFO.addressLandmarkZh
                : RESTAURANT_INFO.addressLandmarkEn}
            </p>
          </div>

          <div className="footer-col">
            <h4>{lang === 'zh' ? '營業時間' : 'Hours'}</h4>
            <p>{lang === 'zh' ? RESTAURANT_INFO.hoursZh : RESTAURANT_INFO.hoursEn}</p>
            <p className="footer-muted">
              {lang === 'zh'
                ? '午市 11–15 · 茶餐 15–17 · 晚市 17–22'
                : 'Lunch 11–15 · Tea 15–17 · Dinner 17–22'}
            </p>
          </div>

          <div className="footer-col">
            <h4>{lang === 'zh' ? '聯絡與訂座' : 'Enquiries'}</h4>
            <p>
              <a href={RESTAURANT_INFO.phoneTel} className="footer-link">
                {RESTAURANT_INFO.phoneDisplay}
              </a>
            </p>
            <p>
              <a
                href={RESTAURANT_INFO.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="footer-link"
              >
                WhatsApp {RESTAURANT_INFO.phoneDisplay}
              </a>
            </p>
          </div>

          <div className="footer-col">
            <h4>{lang === 'zh' ? '頁面導覽' : 'Pages'}</h4>
            <p>
              <a
                href="/"
                className="footer-link"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/');
                }}
              >
                {lang === 'zh' ? '首頁' : 'Home'}
              </a>
              {' · '}
              <a
                href="/menu"
                className="footer-link"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/menu');
                }}
              >
                {lang === 'zh' ? '餐牌' : 'Menu'}
              </a>
              {' · '}
              <a
                href="/order"
                className="footer-link"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/order');
                }}
              >
                {lang === 'zh' ? '選餐' : 'Order'}
              </a>
            </p>
            <p className="footer-muted">
              {lang === 'zh' ? '只收現金' : 'Cash only'}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
