import styles from "./styles.module.css";

export function Post({ post, onDelete, isDeleting = false }) {
  const { id, title, text } = post;

  return (
    <article className={styles.card}>
      <div className={styles.userSide}>
        <div className={styles.avatar} aria-hidden="true">
          <i className="fa-regular fa-user" />
        </div>
        <span className={styles.userLabel}>User logo</span>
      </div>

      <div className={styles.divider} aria-hidden="true" />

      <div className={styles.body}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.text}>{text}</p>
      </div>

      <div className={styles.actions}>
        <span className={styles.postId}>id: {id}</span>
        <button
          type="button"
          className={styles.deleteBtn}
          onClick={() => onDelete?.(id)}
          disabled={isDeleting}>
          <i className="fa-regular fa-trash-can" aria-hidden="true" />
          <span>{isDeleting ? "Удаление..." : "Удалить"}</span>
        </button>
      </div>
    </article>
  );
}
