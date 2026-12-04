import logo from "../../assets/images/logo.png";
import styles from "./styles.module.css";

const NAV_LINKS = [
  { id: "home", label: "Главная", href: "#home" },
  { id: "music", label: "Музыка", href: "#music" },
  { id: "communities", label: "Сообщества", href: "#communities" },
  { id: "friends", label: "Друзья", href: "#friends" },
];

export function Header() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <a href="#home" className={styles.logo} aria-label="MECK — Главная">
          <img src={logo} alt="MECK" className={styles.logoImg} />
        </a>

        <nav className={styles.nav} aria-label="Основная навигация">
          {NAV_LINKS.map((item) => (
            <a key={item.id} href={item.href} className={styles.link}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className={styles.spacer} aria-hidden="true" />
      </div>
    </header>
  );
}
