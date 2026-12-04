import { useContext } from "react";
import { useForm } from "react-hook-form";
import { PostsContext } from "../../context";
import styles from "./styles.module.css";

export function PostForm() {
  const { createPost } = useContext(PostsContext);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      title: "",
      text: "",
    },
  });

  const onSubmit = async (values) => {
    await createPost({
      title: values.title.trim(),
      text: values.text.trim(),
    });
    reset();
  };

  return (
    <section
      id="create-post"
      className={styles.section}
      aria-labelledby="create-post-heading">
      <h2 id="create-post-heading" className={styles.heading}>
        Написать пост
      </h2>

      <form
        className={styles.form}
        onSubmit={handleSubmit(onSubmit)}
        noValidate>
        <div className={styles.formBody}>
          <div className={styles.avatar} aria-hidden="true">
            <i className="fa-regular fa-user" />
          </div>

          <div className={styles.fields}>
            <div className={styles.field}>
              <label htmlFor="post-title" className={styles.label}>
                Заголовок
              </label>
              <input
                id="post-title"
                type="text"
                placeholder="Заголовок"
                className={`${styles.input} ${errors.title ? styles.inputError : ""}`}
                {...register("title", {
                  required: "Введите заголовок поста",
                  minLength: {
                    value: 2,
                    message: "Минимум 2 символа",
                  },
                })}
              />
              {errors.title && (
                <span className={styles.errorText}>{errors.title.message}</span>
              )}
            </div>

            <div className={styles.field}>
              <label htmlFor="post-text" className={styles.label}>
                Текст поста
              </label>
              <textarea
                id="post-text"
                placeholder="Введите текст..."
                className={`${styles.textarea} ${errors.text ? styles.inputError : ""}`}
                {...register("text", {
                  required: "Введите текст поста",
                  minLength: {
                    value: 3,
                    message: "Минимум 3 символа",
                  },
                })}
              />
              {errors.text && (
                <span className={styles.errorText}>{errors.text.message}</span>
              )}
            </div>
          </div>
        </div>

        <div className={styles.footer}>
          <button
            type="submit"
            className={styles.submitBtn}
            disabled={isSubmitting}>
            <i className="fa-regular fa-paper-plane" aria-hidden="true" />
            <span>{isSubmitting ? "Публикация..." : "Публикация"}</span>
          </button>
        </div>
      </form>
    </section>
  );
}
