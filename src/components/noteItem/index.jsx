import React from "react";
import { connect } from "react-redux";
import { deleteNote } from "../../redux/action";
import styles from "./noteItem.module.css";

const NoteItem = ({ note, deleteNote, setEditingNoteId }) => {
  return (
    <div className={styles.noteItem}>
      <div className={styles.content}>
        <h3 className={styles.title}>{note.title}</h3>
        <p className={styles.text}>{note.text}</p>
      </div>

      <div className={styles.actions}>
        <button
          onClick={() => setEditingNoteId(note.id)}
          className={styles.editBtn}
        >
          Edit
        </button>
        <button
          onClick={() => deleteNote(note.id)}
          className={styles.deleteBtn}
        >
          Delete
        </button>
      </div>
    </div>
  );
};

const mapDispatchToProps = {
  deleteNote,
};

export default connect(null, mapDispatchToProps)(NoteItem);
