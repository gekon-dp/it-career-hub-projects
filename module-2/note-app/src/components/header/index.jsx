import styles from "./styles.module.css";

const Header = () => {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.brand}>
          <span className={styles.dot} />
          <h1 className={styles.title}>Notes</h1>
        </div>
        <span className={styles.subtitle}>Personal workspace</span>
      </div>
    </header>
  );
};

export default Header;
