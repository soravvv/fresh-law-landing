import React from 'react';
import { FOOTER } from '../../content/siteContent';
import shared from '../../styles/shared.module.css';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={shared.container}>
        <p className={styles.name}>{FOOTER.name}</p>
        <p className={styles.note}>{FOOTER.note}</p>
      </div>
    </footer>
  );
}
