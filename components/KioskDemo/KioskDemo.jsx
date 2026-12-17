'use client';

import { useEffect, useState } from 'react';
import { ArrowDown } from '../icons';
import Kiosk from './Kiosk';
import styles from './KioskDemo.module.css';

// Below this the iPad's landscape screen is too small to read and tap. Matches KioskDemo.module.css.
const WIDE = '(min-width: 900px)';

/** "Try it yourself": a sample kiosk visitors can click through. */
export default function KioskDemo() {
  // Until the browser has measured, both layouts are rendered and CSS hides the wrong one,
  // so nothing jumps when the page loads. After that only the matching one stays.
  const [layout, setLayout] = useState(null); // null | ipad | compact

  useEffect(() => {
    const mq = window.matchMedia(WIDE);
    const update = () => setLayout(mq.matches ? 'ipad' : 'compact');
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  return (
    <section id="demo" className={styles.section} aria-label="Try a sample client check-in">
      <a className={`btn btn-primary ${styles.tryBtn}`} href="#kiosk">
        Try it yourself <ArrowDown size={24} />
      </a>
      <div id="kiosk" tabIndex={-1} className={styles.kiosk}>
        {layout !== 'compact' && <div key="ipad" className={styles.wideOnly}><Kiosk layout="ipad" /></div>}
        {layout !== 'ipad' && <div key="compact" className={styles.smallOnly}><Kiosk layout="compact" /></div>}
      </div>
      <p className={styles.note}>Sample shop and sample ID. Nothing you enter is saved or sent.</p>
    </section>
  );
}
