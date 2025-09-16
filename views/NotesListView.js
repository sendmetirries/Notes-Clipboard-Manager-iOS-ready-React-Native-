import React, { useContext } from "react";
import { FlatList, View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { NotesContext } from "../store/notesStore";
import formatDate from "../utils/formatDate";

const NotesListView = ({ onEdit }) => {
  const { notes, deleteNote, pinNote, starNote } = useContext(NotesContext);

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Notes</Text>
      <FlatList
        data={notes.sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0))}
        keyExtractor={note => note.id}
        renderItem={({ item: note }) => (
          <View style={[styles.note, note.pinned && styles.pinned, note.starred && styles.starred]}>
            <View style={styles.row}>
              <Text style={styles.title}>{note.title}</Text>
              <View style={styles.actions}>
                <TouchableOpacity onPress={() => pinNote(note.id)}>
                  <Text style={styles.icon}>{note.pinned ? "📌" : "📍"}</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => starNote(note.id)}>
                  <Text style={styles.icon}>{note.starred ? "⭐" : "☆"}</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => onEdit(note)}>
                  <Text style={styles.icon}>✏️</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => deleteNote(note.id)}>
                  <Text style={[styles.icon, {color:"red"}]}>🗑️</Text>
                </TouchableOpacity>
              </View>
            </View>
            <Text style={styles.content}>{note.content.slice(0, 80)}...</Text>
            <View style={styles.tags}>
              {note.tags.map(tag => (
                <Text key={tag} style={styles.tag}>{tag}</Text>
              ))}
            </View>
            <Text style={styles.date}>{formatDate(note.updatedAt)}</Text>
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { padding: 16, flex: 1, backgroundColor: "#fafafa" },
  header: { fontSize: 20, fontWeight: "bold", marginBottom: 8 },
  note: { marginBottom: 12, borderWidth: 1, borderColor: "#ccc", borderRadius: 6, padding: 12, backgroundColor: "#fff" },
  pinned: { backgroundColor: "#ffe" },
  starred: { shadowColor: "#ffd700", shadowOpacity: 0.4, shadowRadius: 6 },
  row: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  actions: { flexDirection: "row", alignItems: "center" },
  icon: { marginLeft: 8, fontSize: 18 },
  title: { fontWeight: "bold", fontSize: 16 },
  content: { fontSize: 13, marginTop: 6 },
  tags: { flexDirection: "row", marginTop: 6 },
  tag: { backgroundColor: "#eee", borderRadius: 4, paddingHorizontal: 8, paddingVertical: 2, marginRight: 4, fontSize: 11 },
  date: { fontSize: 10, color: "#888", marginTop: 4 },
});

export default NotesListView;