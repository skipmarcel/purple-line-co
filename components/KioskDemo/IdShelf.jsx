import styles from './KioskDemo.module.css';

/** The Lilitab iPad ID Scan Shelf: a black plate on an arm at the top left of the kiosk. */
export default function IdShelf({ hasCard }) {
  return (
    <div className={styles.shelf} aria-hidden="true">
      <div className={styles.shelfRow}>
        <div className={styles.shelfPlate}>
          <div
            className={styles.miniCard}
            style={{ transform: hasCard ? 'none' : 'translateX(-150%)', opacity: hasCard ? 1 : 0 }}
          >
            <div className={styles.miniCardTop} />
            <div className={styles.miniCardBody}>
              <div className={styles.miniCardPhoto} />
              <div className={styles.miniCardLines}><span /><span /><span /></div>
            </div>
          </div>
        </div>
        <div className={styles.shelfArm} />
      </div>
      <div className={styles.shelfLabel}>ID Scan Shelf</div>
    </div>
  );
}
