import styles from "./styles.module.css";

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <p className={styles.text}>© {new Date().getFullYear()} Notes App</p>
        <span className={styles.hint}>Built with React & Redux</span>
      </div>
    </footer>
  );
};

export default Footer;
