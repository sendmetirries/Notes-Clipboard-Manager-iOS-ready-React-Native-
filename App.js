import React, { useState } from "react";
import { SafeAreaView, View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { NotesProvider } from "./store/notesStore";
import { ClipboardProvider } from "./store/clipboardStore";
import { SettingsProvider, SettingsContext } from "./store/settingsStore";
import NotesListView from "./views/NotesListView";
import NoteEditorView from "./views/NoteEditorView";
import ClipboardHistoryView from "./views/ClipboardHistoryView";
import SettingsView from "./views/SettingsView";

const App = () => {
  const [view, setView] = useState("notes");
  const [editingNote, setEditingNote] = useState(null);

  return (
    <SettingsProvider>
      <NotesProvider>
        <ClipboardProvider>
          <SettingsContext.Consumer>
            {({ settings }) => (
              <SafeAreaView style={[
                styles.safe,
                {backgroundColor: settings.theme === "dark" ? "#222" : "#fafafa"}
              ]}>
                <View style={[
                  styles.header,
                  {backgroundColor: settings.theme === "dark" ? "#333" : "#fff"}
                ]}>
                  <Text style={styles.title}>Notes + Clipboard Manager</Text>
                  <View style={styles.nav}>
                    <TouchableOpacity onPress={() => { setView("notes"); setEditingNote(null); }}>
                      <Text style={styles.navBtn}>Notes</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => setView("clipboard")}>
                      <Text style={styles.navBtn}>Clipboard</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => setView("settings")}>
                      <Text style={styles.navBtn}>Settings</Text>
                    </TouchableOpacity>
                  </View>
                </View>
                <View style={styles.main}>
                  {view === "notes" && !editingNote && (
                    <>
                      <NotesListView onEdit={note => { setEditingNote(note); setView("editNote"); }} />
                      <TouchableOpacity
                        style={styles.addBtn}
                        onPress={() => { setEditingNote(null); setView("editNote"); }}
                      >
                        <Text style={styles.addBtnText}>+ Add Note</Text>
                      </TouchableOpacity>
                    </>
                  )}
                  {view === "editNote" && (
                    <NoteEditorView
                      note={editingNote}
                      onSave={() => { setEditingNote(null); setView("notes"); }}
                      onCancel={() => { setEditingNote(null); setView("notes"); }}
                    />
                  )}
                  {view === "clipboard" && <ClipboardHistoryView />}
                  {view === "settings" && <SettingsView />}
                </View>
              </SafeAreaView>
            )}
          </SettingsContext.Consumer>
        </ClipboardProvider>
      </NotesProvider>
    </SettingsProvider>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1 },
  header: { padding: 16, borderBottomWidth: 1, borderColor: "#ddd" },
  title: { fontSize: 18, fontWeight: "bold", textAlign: "center" },
  nav: { flexDirection: "row", justifyContent: "center", marginTop: 8 },
  navBtn: { marginHorizontal: 16, fontSize: 16 },
  main: { flex: 1 },
  addBtn: { margin: 16, padding: 8, backgroundColor: "#4e8cff", borderRadius: 6, alignItems: "center" },
  addBtnText: { color: "#fff", fontSize: 16 },
});

export default App;