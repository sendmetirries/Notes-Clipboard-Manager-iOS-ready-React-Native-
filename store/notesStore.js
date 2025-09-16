import React, { createContext, useState, useEffect } from "react";
import Note from "../models/Note";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const NotesContext = createContext();

export const NotesProvider = ({ children }) => {
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    AsyncStorage.getItem("notes").then(raw => {
      setNotes(raw ? JSON.parse(raw) : []);
    });
  }, []);

  useEffect(() => {
    AsyncStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  const addNote = (note) => setNotes((prev) => [...prev, new Note(note)]);
  const updateNote = (note) => setNotes((prev) =>
    prev.map(n => n.id === note.id ? note : n)
  );
  const deleteNote = (id) => setNotes((prev) => prev.filter(n => n.id !== id));
  const pinNote = (id) => setNotes((prev) =>
    prev.map(n => n.id === id ? { ...n, pinned: !n.pinned } : n)
  );
  const starNote = (id) => setNotes((prev) =>
    prev.map(n => n.id === id ? { ...n, starred: !n.starred } : n)
  );
  const getNoteById = (id) => notes.find(n => n.id === id);
  const listNotes = () => notes;

  return (
    <NotesContext.Provider value={{
      notes, addNote, updateNote, deleteNote, pinNote, starNote, getNoteById, listNotes
    }}>
      {children}
    </NotesContext.Provider>
  );
};