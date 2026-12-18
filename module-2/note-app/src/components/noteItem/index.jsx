import { connect } from "react-redux";
import { deleteNote } from "../../redux/actions";
import styles from "./styles.module.css";

const NoteItem = ({
  note,
  deleteNote,
  setEditingNoteId,
  viewMode = "grid",
  isEditing = false,
}) => {
  return (
    <article
      className={`${styles.card} ${
        viewMode === "list" ? styles.listCard : ""
      } ${isEditing ? styles.editingCard : ""}`}>
      <div className={styles.content}>
        <h3 className={styles.title}>{note.title}</h3>
        <p className={styles.text}>{note.content}</p>
      </div>

      <div className={styles.actions}>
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
    </article>
  );
};

const mapDispatchToProps = {
  deleteNote,
};

export default connect(null, mapDispatchToProps)(NoteItem);
