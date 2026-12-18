import { useState, useEffect } from "react";
import { connect } from "react-redux";
import { addNote, updateNote } from "../../redux/actions";
import styles from "./styles.module.css";

const EMPTY_NOTE = { title: "", content: "" };

const NoteForm = ({ addNote, updateNote, editingNote, setEditingNoteId }) => {
  const [note, setNote] = useState(EMPTY_NOTE);

  useEffect(() => {
    if (editingNote) {
      setNote({
        title: editingNote.title,
        content: editingNote.content,
      });
    } else {
      setNote(EMPTY_NOTE);
    }
  }, [editingNote]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNote((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleCancel = () => {
    setEditingNoteId(null);
    setNote(EMPTY_NOTE);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!note.title.trim() || !note.content.trim()) return;

    if (editingNote) {
      updateNote(editingNote.id, {
        title: note.title.trim(),
        content: note.content.trim(),
      });
      setEditingNoteId(null);
    } else {
      addNote({
        id: Date.now().toString(),
        title: note.title.trim(),
        content: note.content.trim(),
      });
    }

    setNote(EMPTY_NOTE);
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <div className={styles.header}>
        <h2 className={styles.heading}>
          {editingNote ? "Edit note" : "New note"}
        </h2>
      </div>

      <input
        type="text"
        name="title"
        value={note.title}
        onChange={handleChange}
        placeholder="Note title..."
        className={styles.input}
        required
      />

      <textarea
        name="content"
        value={note.content}
        onChange={handleChange}
        placeholder="Write your thoughts..."
        rows={4}
        className={styles.textarea}
        required
      />

      <div className={styles.footer}>
        {editingNote && (
          <button
            type="button"
            onClick={handleCancel}
            className={styles.cancelButton}>
            Cancel
          </button>
        )}
        <button type="submit" className={styles.submitButton}>
          {editingNote ? "Save changes" : "Add note"}
        </button>
      </div>
    </form>
  );
};

const mapStateToProps = (state, ownProps) => ({
  editingNote: state.notes.find((note) => note.id === ownProps.editingNoteId),
});

const mapDispatchToProps = {
  addNote,
  updateNote,
};

export default connect(mapStateToProps, mapDispatchToProps)(NoteForm);
