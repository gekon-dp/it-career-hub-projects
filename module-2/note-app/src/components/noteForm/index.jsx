import { useState, useEffect, useRef } from "react";
import { connect } from "react-redux";
import { addNote, updateNote } from "../../redux/actions";
import styles from "./styles.module.css";

const EMPTY_NOTE = { title: "", content: "" };
const EMPTY_ERRORS = { title: "", content: "" };

const NoteForm = ({ addNote, updateNote, editingNote, setEditingNoteId }) => {
  const [note, setNote] = useState(EMPTY_NOTE);
  const [errors, setErrors] = useState(EMPTY_ERRORS);
  const [prevEditingId, setPrevEditingId] = useState(null);
  const formRef = useRef(null);

  const currentEditingId = editingNote?.id ?? null;

  if (currentEditingId !== prevEditingId) {
    setPrevEditingId(currentEditingId);
    setNote(
      editingNote
        ? { title: editingNote.title, content: editingNote.content }
        : EMPTY_NOTE,
    );
    setErrors(EMPTY_ERRORS);
  }

  useEffect(() => {
    if (editingNote) {
      formRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [editingNote]);

  const validate = () => {
    const nextErrors = { title: "", content: "" };
    if (!note.title.trim()) {
      nextErrors.title = "Please enter a title";
    }
    if (!note.content.trim()) {
      nextErrors.content = "Note content cannot be empty";
    }
    setErrors(nextErrors);
    return !nextErrors.title && !nextErrors.content;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNote((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleCancel = () => {
    setEditingNoteId(null);
    setNote(EMPTY_NOTE);
    setErrors(EMPTY_ERRORS);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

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
        createdAt: new Date().toISOString(),
      });
    }

    setNote(EMPTY_NOTE);
    setErrors(EMPTY_ERRORS);
  };

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      className={styles.form}
      noValidate>
      <div className={styles.header}>
        <h2 className={styles.heading}>
          {editingNote ? "Edit note" : "New note"}
        </h2>
      </div>

      <div className={styles.field}>
        <input
          type="text"
          name="title"
          value={note.title}
          onChange={handleChange}
          placeholder="Note title..."
          className={`${styles.input} ${errors.title ? styles.inputError : ""}`}
        />
        {errors.title && (
          <span className={styles.errorText}>{errors.title}</span>
        )}
      </div>

      <div className={styles.field}>
        <textarea
          name="content"
          value={note.content}
          onChange={handleChange}
          placeholder="Write your thoughts..."
          rows={4}
          className={`${styles.textarea} ${errors.content ? styles.inputError : ""}`}
        />
        {errors.content && (
          <span className={styles.errorText}>{errors.content}</span>
        )}
      </div>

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
