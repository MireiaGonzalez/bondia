import styles from "./Logo.module.css";

export function Logo() {
  return (
    <div className={styles.logo} role="img" aria-label="BonDia">
      BonD<span className={styles.logoI}>ı</span>a
    </div>
  );
}
