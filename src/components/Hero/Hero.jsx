import React from 'react';
import { HERO, SECTION_IDS } from '../../content/siteContent';
import shared from '../../styles/shared.module.css';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section id={SECTION_IDS.home} className={styles.hero} aria-labelledby="hero-title">
      <div className={`${shared.container} ${styles.inner}`}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>{HERO.eyebrow}</p>
          <h1 id="hero-title" className={styles.title}>{HERO.title}</h1>
          <p className={styles.body}>{HERO.body}</p>
          <a className={shared.button} href={HERO.cta.href}>{HERO.cta.label}</a>
        </div>
        <img
          className={styles.image}
          src={HERO.image.src}
          alt={HERO.image.alt}
          width={HERO.image.width}
          height={HERO.image.height}
          decoding="async"
        />
      </div>
    </section>
  );
}
