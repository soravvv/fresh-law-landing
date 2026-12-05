import React from 'react';
import Footer from './components/Footer/Footer';
import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import RegistrationForm from './components/RegistrationForm/RegistrationForm';
import Services from './components/Services/Services';
import shared from './styles/shared.module.css';
import styles from './App.module.css';

export default function App() {
  return (
    <div className={styles.shell}>
      <a className={`${shared.visuallyHidden} ${styles.skipLink}`} href="#main-content">
        Skip to main content
      </a>
      <Header />
      <main id="main-content" tabIndex={-1} className={styles.main}>
        <Hero />
        <Services />
        <RegistrationForm />
      </main>
      <Footer />
    </div>
  );
}
