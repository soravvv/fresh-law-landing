import React from 'react';
import { SECTION_IDS, SERVICES } from '../../content/siteContent';
import shared from '../../styles/shared.module.css';
import ServiceCard from './ServiceCard';
import styles from './Services.module.css';

export default function Services() {
  return (
    <section id={SECTION_IDS.services} className={styles.services} aria-labelledby="services-title">
      <div className={shared.container}>
        <h2 id="services-title" className={shared.sectionHeading}>{SERVICES.heading}</h2>
        <ul className={styles.grid}>
          {SERVICES.items.map((service) => (
            <li key={service.id}>
              <ServiceCard title={service.title} description={service.description} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
