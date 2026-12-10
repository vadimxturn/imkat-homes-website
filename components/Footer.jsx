import SmartLink from './SmartLink';
import { FOOTER_COLS, PHONE, PHONE_HREF, EMAIL, INSTAGRAM } from '@/lib/nav';

export default function Footer() {
  return (
    <footer className="site-footer">
      <section className="insta">
        <div className="container insta-inner">
          <p className="eyebrow">Follow us</p>
          <h2>See What We’re<br />Building on Instagram</h2>
          <p className="muted">Follow @imkat.homes for a behind-the-scenes look at our latest ADU projects, design inspiration, and construction updates from across California.</p>
          <a className="btn btn-gold" href={INSTAGRAM} target="_blank" rel="noopener noreferrer">Follow Us on <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-label="Instagram"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" /></svg></a>
        </div>
      </section>

      <div className="footer-strip">
        <div className="container footer-strip-inner">
          <span>200+ ADUs Built Across California</span>
          <span>Design • Permits • Build — All In One</span>
          <span>Licensed CA Contractor #1094866</span>
        </div>
      </div>

      <div className="container footer-main">
        <div className="footer-brand">
          <img src="/logo.svg" alt="IMKAT Homes" width="150" height="53" />
          <p>Premier ADU Builder. Designing and constructing high-quality Accessory Dwelling Unit.</p>
          <p className="footer-tag">Building Together</p>
          <a href={PHONE_HREF}>{PHONE}</a>
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <p>License #1094866</p>
        </div>
        <div className="footer-cols">
          {FOOTER_COLS.map((col) => (
            <div key={col.title}>
              <p className="footer-col-title">{col.title}</p>
              <ul>
                {col.links.map(([label, href]) => (
                  <li key={label}><SmartLink href={href}>{label}</SmartLink></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} IMKAT Homes. All rights reserved.</span>
        <a href="http://turnxmedia.com/?utm_source=organic&utm_medium=refferal&utm_campaign=imkat" target="_blank" rel="noopener">Website Design and Marketing by Turn Media</a>
      </div>
    </footer>
  );
}
