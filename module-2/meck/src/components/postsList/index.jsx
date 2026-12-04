import { useContext, useState } from "react";
import { PostsContext } from "../../context";
import { Post } from "../post";
import styles from "./styles.module.css";

const PAGE_SIZE = 3;

export function PostsList() {
  const { posts, isLoading, error, deletePost } = useContext(PostsContext);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [deletingId, setDeletingId] = useState(null);

  const handleDelete = async (id) => {
    setDeletingId(id);
    try {
      await deletePost(id);
    } finally {
      setDeletingId(null);
    }
  };

  const visiblePosts = posts.slice(0, visibleCount);
  const hasMore = posts.length > visibleCount;

  return (
    <section
      id="posts"
      className={styles.section}
      aria-labelledby="posts-heading">
      <h2 id="posts-heading" className={styles.heading}>
        Список постов
      </h2>

      {isLoading && posts.length === 0 && (
        <div className={styles.status}>Загрузка постов...</div>
      )}

      {error && posts.length === 0 && (
        <div className={`${styles.status} ${styles.error}`}>{error}</div>
      )}

      {!isLoading && !error && posts.length === 0 && (
        <div className={styles.status}>
          Постов пока нет — создайте первый справа.
        </div>
      )}

      {visiblePosts.length > 0 && (
        <div className={styles.list}>
          {visiblePosts.map((post) => (
            <Post
              key={post.id}
              post={post}
              onDelete={handleDelete}
              isDeleting={deletingId === post.id}
            />
          ))}
        </div>
      )}

      {hasMore && (
        <div className={styles.footer}>
          <button
            type="button"
            className={styles.moreBtn}
            onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}>
            <span>Далее</span>
            <i className="fa-solid fa-arrow-right" aria-hidden="true" />
          </button>
        </div>
      )}
    </section>
  );
}
