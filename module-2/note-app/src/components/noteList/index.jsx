import { useState } from "react";
import { connect } from "react-redux";
import NoteForm from "../noteForm";
import NoteItem from "../noteItem";
import styles from "./styles.module.css";

const NoteList = ({ notes }) => {
  const [editingNoteId, setEditingNoteId] = useState(null);

  return (
    <section className={styles.wrapper}>
      <NoteForm
        editingNoteId={editingNoteId}
        setEditingNoteId={setEditingNoteId}
      />

      <div className={styles.listSection}>
        <div className={styles.listHeader}>
          <h2 className={styles.listTitle}>Your notes</h2>
          <span className={styles.counter}>{notes.length}</span>
        </div>

        {notes.length === 0 ? (
          <div className={styles.emptyState}>
            <p className={styles.emptyTitle}>No notes yet</p>
            <p className={styles.emptySubtitle}>
              Create your first note using the form above.
            </p>
          </div>
        ) : (
          <div className={styles.grid}>
            {notes.map((note) => (
              <NoteItem
                key={note.id}
                note={note}
                setEditingNoteId={setEditingNoteId}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

const mapStateToProps = (state) => ({
  notes: state.notes,
});

export default connect(mapStateToProps)(NoteList);
