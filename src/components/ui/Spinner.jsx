import styles from './Spinner.module.css';

export const Spinner = ({ label = 'Loading...' }) => (
  <div className={styles.container} role="status" aria-busy="true">
    <div className={styles.spinner} aria-hidden="true" />
    <p className={styles.label}>{label}</p>
  </div>
);
