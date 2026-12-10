'use client';
import { useState } from 'react';
import SmartLink, { openModal } from './SmartLink';
import { MENU, FACEBOOK, INSTAGRAM } from '@/lib/nav';

export default function Header() {
  const [open, setOpen] = useState(null);
  const [mobile, setMobile] = useState(false);

  return (
    <header className="site-header" onMouseLeave={() => setOpen(null)}>
      <div className="topbar">
        <div className="container topbar-inner">
          <div className="topbar-social">
            <a href={FACEBOOK} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M14 8V6c0-.8.2-1.3 1.4-1.3H17V1.2C16.6 1.1 15.4 1 14 1c-3 0-4.8 1.8-4.8 5V8H6v3.7h3.2V23H14V11.7h3.1l.5-3.7H14z" /></svg>
            </a>
            <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" /></svg>
            </a>
          </div>
          <div className="topbar-links">
            <SmartLink href="/refer-a-client/">Refer</SmartLink>
            <SmartLink href="/our-offices/">Our Locations</SmartLink>
          </div>
        </div>
      </div>

      <div className="mainbar">
        <div className="container mainbar-inner">
          <SmartLink href="/" className="logo" aria-label="IMKAT Homes home">
            <img src="/logo.svg" alt="IMKAT Homes" width="124" height="44" />
          </SmartLink>

          <nav className="nav" aria-label="Main">
            {MENU.map((m, i) =>
              m.items ? (
                <div
                  key={m.label}
                  className={'nav-item has-panel' + (open === i ? ' is-open' : '')}
                  onMouseEnter={() => setOpen(i)}
                >
                  <button type="button" className="nav-link" onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i}>
                    {m.label}
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M6 9l6 6 6-6" /></svg>
                  </button>
                </div>
              ) : (
                <div key={m.label} className="nav-item" onMouseEnter={() => setOpen(null)}>
                  <SmartLink href={m.href} className="nav-link">{m.label}</SmartLink>
                </div>
              )
            )}
          </nav>

          <button type="button" className="btn btn-light header-cta" onClick={() => openModal('estimate')}>
            Get an Estimate
          </button>

          <button type="button" className="burger" aria-label="Open menu" onClick={() => setMobile(true)}>
            <span /><span /><span />
          </button>
        </div>

        {open !== null && MENU[open]?.items && (
          <div className="mega" onMouseEnter={() => setOpen(open)}>
            <div className="container mega-inner">
              <div className="mega-side">
                <p className="mega-title">{MENU[open].panelTitle}</p>
                <SmartLink href={MENU[open].cta.href} className="btn btn-gold">{MENU[open].cta.label}</SmartLink>
              </div>
              <div className="mega-grid">
                {MENU[open].items.map((it) => (
                  <SmartLink key={it.title} href={it.href} className="mega-card">
                    <img src={it.img} alt="" loading="lazy" />
                    <span>
                      <strong>{it.title}</strong>
                      <small>{it.desc}</small>
                    </span>
                  </SmartLink>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {mobile && (
        <div className="mobile-menu" role="dialog" aria-modal="true">
          <div className="mobile-head">
            <img src="/logo.svg" alt="IMKAT Homes" width="110" height="39" />
            <button type="button" className="close" aria-label="Close menu" onClick={() => setMobile(false)}>×</button>
          </div>
          <div className="mobile-body" onClick={(e) => e.target.closest('a') && setMobile(false)}>
            {MENU.map((m) =>
              m.items ? (
                <details key={m.label}>
                  <summary>{m.label}</summary>
                  {m.items.map((it) => (
                    <SmartLink key={it.title} href={it.href}>{it.title}</SmartLink>
                  ))}
                  <SmartLink href={m.cta.href}>{m.cta.label}</SmartLink>
                </details>
              ) : (
                <SmartLink key={m.label} href={m.href} className="mobile-top">{m.label}</SmartLink>
              )
            )}
            <SmartLink href="/refer-a-client/" className="mobile-top">Refer</SmartLink>
            <SmartLink href="/our-offices/" className="mobile-top">Our Locations</SmartLink>
            <button type="button" className="btn btn-gold" onClick={() => { setMobile(false); openModal('estimate'); }}>Get an Estimate</button>
          </div>
        </div>
      )}
    </header>
  );
}
