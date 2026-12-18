import React, { useState } from "react";
import { connect } from "react-redux";
import NoteItem from "../noteItem";
import NoteForm from "../noteForm";
import styles from "./noteList.module.css";

const NoteList = ({ notes }) => {
  const [editingNoteId, setEditingNoteId] = useState(null);

  return (
    <div className={styles.noteList}>
      {/* Форма создания / редактирования */}
      <NoteForm
        editingNoteId={editingNoteId}
        setEditingNoteId={setEditingNoteId}
      />

      {/* Список заметок */}
      <div className={styles.items}>
        {notes.map((note) => (
          <NoteItem
            key={note.id}
            note={note}
            setEditingNoteId={setEditingNoteId}
          />
        ))}
      </div>
    </div>
  );
};

const mapStateToProps = (state) => ({
  notes: state.notes,
});

export default connect(mapStateToProps)(NoteList);
