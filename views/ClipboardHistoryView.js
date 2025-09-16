import React, { useContext, useState } from "react";
import { ClipboardContext } from "../store/clipboardStore";
import { FlatList, View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import formatDate from "../utils/formatDate";

const ClipboardHistoryView = () => {
  const { clipboard, deleteClipboardEntry } = useContext(ClipboardContext);
  const [search, setSearch] = useState("");

  const filtered = clipboard.filter(entry =>
    entry.text.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Clipboard History</Text>
      <TextInput
        value={search}
        onChangeText={setSearch}
        placeholder="Search clipboard..."
        style={styles.searchInput}
      />
      <FlatList
        data={filtered}
        keyExtractor={entry => entry.id}
        renderItem={({ item: entry }) => (
          <View style={styles.clipItem}>
            <Text style={styles.content}>{entry.text.slice(0, 100)}</Text>
            <Text style={styles.date}>{formatDate(entry.createdAt)}</Text>
            <TouchableOpacity onPress={() => deleteClipboardEntry(entry.id)}>
              <Text style={styles.delete}>Delete</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { padding: 16, backgroundColor: "#fafafa", flex: 1 },
  header: { fontSize: 20, fontWeight: "bold", marginBottom: 8 },
  searchInput: { borderWidth: 1, borderColor: "#ccc", borderRadius: 6, padding: 8, marginBottom: 12 },
  clipItem: { marginBottom: 10, borderWidth: 1, borderColor: "#ccc", borderRadius: 6, padding: 10, backgroundColor: "#f8f8f8" },
  content: { fontSize: 14 },
  date: { fontSize: 10, color: "#888", marginTop: 4 },
  delete: { color: "red", marginTop: 6 },
});

export default ClipboardHistoryView;