import React, { useState, useEffect } from "react";
import { connect } from "react-redux";
import { addNote, updateNote } from "../../redux/action";
import styles from "./noteForm.module.css";

const NoteForm = ({
  notes,
  addNote,
  updateNote,
  editingNoteId,
  setEditingNoteId,
}) => {
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");
  const editingNote = notes.find((note) => note.id === editingNoteId);

  useEffect(() => {
    if (editingNote) {
      setTitle(editingNote.title);
      setText(editingNote.text);
    } else {
      setTitle("");
      setText("");
    }
  }, [editingNote]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || !text.trim()) return;

    if (editingNote) {
      updateNote({
        ...editingNote,
        title,
        text,
      });
      setEditingNoteId(null);
    } else {
      addNote({
        id: Date.now(),
        title,
        text,
      });
    }

    setTitle("");
    setText("");
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Заголовок заметки"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className={styles.input}
      />
      <textarea
        placeholder="Текст заметки..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        className={styles.textarea}
      />
      <button type="submit" className={styles.button}>
        {editingNote ? "Сохранить изменения" : "Добавить заметку"}
      </button>
    </form>
  );
};

const mapStateToProps = (state) => ({
  notes: state.notes,
});

export default connect(mapStateToProps, { addNote, updateNote })(NoteForm);
