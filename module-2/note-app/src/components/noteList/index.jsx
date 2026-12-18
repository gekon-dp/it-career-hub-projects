import { useState, useMemo } from "react";
import { connect } from "react-redux";
import NoteForm from "../noteForm";
import NoteItem from "../noteItem";
import styles from "./styles.module.css";

const NoteList = ({ notes }) => {
  const [editingNoteId, setEditingNoteId] = useState(null);
  const [viewMode, setViewMode] = useState("grid"); // 'grid' | 'list'
  const [sortOrder, setSortOrder] = useState("newest"); // 'newest' | 'oldest'

  const sortedNotes = useMemo(() => {
    return [...notes].sort((a, b) => {
      const timeA = a.createdAt
        ? new Date(a.createdAt).getTime()
        : Number(a.id) || 0;
      const timeB = b.createdAt
        ? new Date(b.createdAt).getTime()
        : Number(b.id) || 0;
      return sortOrder === "newest" ? timeB - timeA : timeA - timeB;
    });
  }, [notes, sortOrder]);

  const toggleSortOrder = () => {
    setSortOrder((prev) => (prev === "newest" ? "oldest" : "newest"));
  };

  return (
    <section className={styles.wrapper}>
      <NoteForm
        editingNoteId={editingNoteId}
        setEditingNoteId={setEditingNoteId}
      />

      <div className={styles.listSection}>
        <div className={styles.listHeader}>
          <div className={styles.titleGroup}>
            <h2 className={styles.listTitle}>Your notes</h2>
            <span className={styles.counter}>{notes.length}</span>
          </div>

          {notes.length > 0 && (
            <div className={styles.controls}>
              <button
                type="button"
                onClick={toggleSortOrder}
                className={styles.sortBtn}
                title="Change sort order">
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                  <path
                    d="M4.5 3V13M4.5 13L2 10.5M4.5 13L7 10.5M11.5 13V3M11.5 3L9 5.5M11.5 3L14 5.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>{sortOrder === "newest" ? "Newest" : "Oldest"}</span>
              </button>

              <div
                className={styles.viewToggle}
                role="group"
                aria-label="View mode">
                <button
                  type="button"
                  onClick={() => setViewMode("grid")}
                  className={`${styles.toggleBtn} ${
                    viewMode === "grid" ? styles.toggleBtnActive : ""
                  }`}
                  title="Grid view">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <rect
                      x="2"
                      y="2"
                      width="5"
                      height="5"
                      rx="1"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                    <rect
                      x="9"
                      y="2"
                      width="5"
                      height="5"
                      rx="1"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                    <rect
                      x="2"
                      y="9"
                      width="5"
                      height="5"
                      rx="1"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                    <rect
                      x="9"
                      y="9"
                      width="5"
                      height="5"
                      rx="1"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("list")}
                  className={`${styles.toggleBtn} ${
                    viewMode === "list" ? styles.toggleBtnActive : ""
                  }`}
                  title="List view">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path
                      d="M2.5 4.5H13.5M2.5 8H13.5M2.5 11.5H13.5"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>
              </div>
            </div>
          )}
        </div>

        {notes.length === 0 ? (
          <div className={styles.emptyState}>
            <p className={styles.emptyTitle}>No notes yet</p>
            <p className={styles.emptySubtitle}>
              Create your first note using the form above.
            </p>
          </div>
        ) : (
          <div className={viewMode === "list" ? styles.list : styles.grid}>
            {sortedNotes.map((note) => (
              <NoteItem
                key={note.id}
                note={note}
                viewMode={viewMode}
                isEditing={note.id === editingNoteId}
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
