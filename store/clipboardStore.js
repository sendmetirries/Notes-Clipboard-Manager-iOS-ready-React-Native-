import React, { createContext, useState, useEffect } from "react";
import Clipboard from "../models/Clipboard";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const ClipboardContext = createContext();

export const ClipboardProvider = ({ children }) => {
  const [clipboard, setClipboard] = useState([]);

  useEffect(() => {
    AsyncStorage.getItem("clipboard").then(raw => {
      setClipboard(raw ? JSON.parse(raw) : []);
    });
  }, []);

  useEffect(() => {
    AsyncStorage.setItem("clipboard", JSON.stringify(clipboard));
  }, [clipboard]);

  const addEntry = (entry) => setClipboard((prev) => [...prev, new Clipboard(entry)]);
  const deleteEntry = (id) => setClipboard((prev) => prev.filter(e => e.id !== id));
  const listEntries = () => clipboard;

  return (
    <ClipboardContext.Provider value={{
      clipboard, addEntry, deleteClipboardEntry: deleteEntry, listEntries
    }}>
      {children}
    </ClipboardContext.Provider>
  );
};