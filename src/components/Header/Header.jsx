import React, {
  useCallback, useEffect, useId, useRef, useState,
} from 'react';
import { BRAND, NAV_LINKS, SECTION_IDS } from '../../content/siteContent';
import shared from '../../styles/shared.module.css';
import styles from './Header.module.css';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);
  const navId = useId();

  const closeMenu = useCallback(() => setIsMenuOpen(false), []);
  const toggleMenu = useCallback(() => setIsMenuOpen((open) => !open), []);

  // Escape closes the open menu and returns focus to the toggle.
  useEffect(() => {
    if (!isMenuOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen]);

  return (
    <header className={styles.header}>
      <div className={`${shared.container} ${styles.inner}`}>
        <a className={styles.brand} href={`#${SECTION_IDS.home}`} onClick={closeMenu}>
          <img
            src={BRAND.logo.src}
            alt={BRAND.logo.alt}
            width={BRAND.logo.width}
            height={BRAND.logo.height}
          />
        </a>

        <button
          ref={menuButtonRef}
          type="button"
          className={styles.menuButton}
          aria-expanded={isMenuOpen}
          aria-controls={navId}
          onClick={toggleMenu}
        >
          Menu
        </button>

        <nav
          id={navId}
          aria-label="Main"
          className={`${styles.nav} ${isMenuOpen ? styles.navOpen : ''}`}
        >
          <ul className={styles.navList}>
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a className={styles.navLink} href={link.href} onClick={closeMenu}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
