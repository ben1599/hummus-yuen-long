import { useEffect, useState, type MouseEvent } from 'react';
import { Menu, X } from 'lucide-react';
import type { Language } from '../data/menuData';
import type { RoutePath } from '../lib/selection';

interface SiteHeaderProps {
  lang: Language;
  currentPath: RoutePath;
  totalCount: number;
  onChangeLang: (lang: Language) => void;
  onNavigate: (path: RoutePath, hash?: string) => void;
}

export function SiteHeader({
  lang,
  currentPath,
  totalCount,
  onChangeLang,
  onNavigate,
}: SiteHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [currentPath]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleLink = (
    e: MouseEvent<HTMLAnchorElement>,
    path: RoutePath,
    hash?: string,
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(path, hash);
  };

  return (
    <header className="site-header">
      <div className="header-bar">
        {/* Left Zone: Mobile Hamburger + Desktop Left Links */}
        <div className="header-left">
          <button
            type="button"
            className="mobile-menu-btn"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            aria-label={
              mobileOpen
                ? lang === 'zh'
                  ? '關閉導覽選單'
                  : 'Close navigation menu'
                : lang === 'zh'
                  ? '開啟導覽選單'
                  : 'Open navigation menu'
            }
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
            {totalCount > 0 && !mobileOpen && (
              <span className="mobile-btn-dot">{totalCount}</span>
            )}
          </button>

          <nav className="desktop-nav-left" aria-label={lang === 'zh' ? '主要導覽' : 'Primary navigation'}>
            <a
              href="/"
              className={`nav-link ${currentPath === '/' ? 'active' : ''}`}
              aria-current={currentPath === '/' ? 'page' : undefined}
              onClick={(e) => handleLink(e, '/')}
            >
              {lang === 'zh' ? '首頁' : 'Home'}
            </a>
            <a
              href="/menu"
              className={`nav-link ${currentPath === '/menu' ? 'active' : ''}`}
              aria-current={currentPath === '/menu' ? 'page' : undefined}
              onClick={(e) => handleLink(e, '/menu')}
            >
              {lang === 'zh' ? '餐牌' : 'Menu'}
            </a>
            <a
              href="/order"
              className={`nav-link ${currentPath === '/order' ? 'active' : ''}`}
              aria-current={currentPath === '/order' ? 'page' : undefined}
              onClick={(e) => handleLink(e, '/order')}
            >
              <span>{lang === 'zh' ? '選餐' : 'Order'}</span>
              {totalCount > 0 && (
                <span
                  className="nav-count-badge"
                  aria-label={
                    lang === 'zh' ? `已選 ${totalCount} 項` : `${totalCount} selected`
                  }
                >
                  {totalCount}
                </span>
              )}
            </a>
          </nav>
        </div>

        {/* Center Zone: Centered Serif Brand Wordmark */}
        <a
          href="/"
          className="brand-lockup"
          onClick={(e) => handleLink(e, '/')}
          aria-label="hummus 享廚館 Home"
        >
          <span className="brand-wordmark">hummus</span>
          <span className="brand-zh">享廚館</span>
        </a>

        {/* Right Zone: Visit Anchor + Language Toggle */}
        <div className="header-right">
          <a
            href="/#visit"
            className="nav-link desktop-only-link"
            onClick={(e) => handleLink(e, '/', 'visit')}
          >
            {lang === 'zh' ? '到店・訂座' : 'Visit & Book'}
          </a>

          <div className="lang-switch" role="group" aria-label="Language">
            <button
              type="button"
              className={`lang-btn ${lang === 'zh' ? 'active' : ''}`}
              onClick={() => onChangeLang('zh')}
            >
              繁
            </button>
            <span className="lang-sep" aria-hidden="true">/</span>
            <button
              type="button"
              className={`lang-btn ${lang === 'en' ? 'active' : ''}`}
              onClick={() => onChangeLang('en')}
            >
              EN
            </button>
          </div>
        </div>
      </div>

      {/* Brawn-inspired Deep Burgundy Mobile Slide-Down Overlay */}
      {mobileOpen && (
        <nav
          id="mobile-nav-panel"
          className="mobile-nav-panel"
          aria-label={lang === 'zh' ? '手機版導覽' : 'Mobile navigation'}
        >
          <div className="mobile-nav-list">
            <a
              href="/"
              className={`mobile-nav-item ${currentPath === '/' ? 'active' : ''}`}
              aria-current={currentPath === '/' ? 'page' : undefined}
              onClick={(e) => handleLink(e, '/')}
            >
              {lang === 'zh' ? '首頁' : 'Home'}
            </a>
            <a
              href="/menu"
              className={`mobile-nav-item ${currentPath === '/menu' ? 'active' : ''}`}
              aria-current={currentPath === '/menu' ? 'page' : undefined}
              onClick={(e) => handleLink(e, '/menu')}
            >
              {lang === 'zh' ? '餐牌' : 'Menu'}
            </a>
            <a
              href="/order"
              className={`mobile-nav-item ${currentPath === '/order' ? 'active' : ''}`}
              aria-current={currentPath === '/order' ? 'page' : undefined}
              onClick={(e) => handleLink(e, '/order')}
            >
              <span>{lang === 'zh' ? '選餐' : 'Order Planner'}</span>
              {totalCount > 0 && (
                <span className="mobile-nav-count">({totalCount})</span>
              )}
            </a>
            <a
              href="/#visit"
              className="mobile-nav-item"
              onClick={(e) => handleLink(e, '/', 'visit')}
            >
              {lang === 'zh' ? '到店・訂座' : 'Visit & Book'}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
