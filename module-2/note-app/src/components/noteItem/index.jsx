import { connect } from "react-redux";
import { deleteNote } from "../../redux/actions";
import styles from "./styles.module.css";

const formatDate = (isoString) => {
  if (!isoString) return "";
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(isoString));
};

const NoteItem = ({
  note,
  deleteNote,
  setEditingNoteId,
  viewMode = "grid",
  isEditing = false,
}) => {
  const formattedDate = formatDate(note.createdAt);
  const isList = viewMode === "list";

  return (
    <article
      className={`${styles.card} ${isList ? styles.listCard : ""} ${
        isEditing ? styles.editingCard : ""
      }`}>
      <div className={styles.content}>
        <div className={styles.meta}>
          <h3 className={styles.title}>{note.title}</h3>
          {!isList && formattedDate && (
            <time className={styles.date} dateTime={note.createdAt}>
              {formattedDate}
            </time>
          )}
        </div>
        <p className={`${styles.text} ${isList ? styles.listText : ""}`}>
          {note.content}
        </p>
      </div>

      <div className={`${styles.actions} ${isList ? styles.listActions : ""}`}>
        {isList && formattedDate && (
          <time className={styles.date} dateTime={note.createdAt}>
            {formattedDate}
          </time>
        )}
        <div className={styles.buttons}>
          <button
            type="button"
            className={`${styles.button} ${styles.editButton}`}
            onClick={() => setEditingNoteId(note.id)}
            disabled={isEditing}>
            {isEditing ? "Editing..." : "Edit"}
          </button>
          <button
            type="button"
            className={`${styles.button} ${styles.deleteButton}`}
            onClick={() => deleteNote(note.id)}>
            Delete
          </button>
        </div>
      </div>
    </article>
  );
};

const mapDispatchToProps = {
  deleteNote,
};

export default connect(null, mapDispatchToProps)(NoteItem);
