import React, { useState, useEffect, useContext } from "react";
import { View, Text, TextInput, ScrollView, TouchableOpacity, Button, StyleSheet } from "react-native";
import { NotesContext } from "../store/notesStore";
import AIService from "../services/AIService";
import debounce from "../utils/debounce";

const NoteEditorView = ({ note, onSave, onCancel }) => {
  const isEditing = !!note;
  const { addNote, updateNote } = useContext(NotesContext);
  const [title, setTitle] = useState(note?.title || "");
  const [content, setContent] = useState(note?.content || "");
  const [tags, setTags] = useState(note?.tags || []);
  const [checklist, setChecklist] = useState(note?.checklist || []);
  const [reminder, setReminder] = useState(note?.reminder || "");
  const [suggestedTags, setSuggestedTags] = useState([]);
  const [aiSummary, setAISummary] = useState("");

  useEffect(() => {
    debounce(async () => {
      setSuggestedTags(await AIService.suggestTags(content));
    }, 300)();
  }, [content]);

  useEffect(() => {
    debounce(async () => {
      setAISummary(await AIService.summarize(content));
    }, 400)();
  }, [content]);

  const handleSave = () => {
    const noteData = {
      ...(note || {}),
      title,
      content,
      tags,
      checklist,
      reminder,
      updatedAt: new Date(),
    };
    if (isEditing) updateNote(noteData);
    else addNote(noteData);
    onSave && onSave();
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>{isEditing ? "Edit Note" : "New Note"}</Text>
      <TextInput
        value={title}
        onChangeText={setTitle}
        placeholder="Title"
        style={styles.titleInput}
      />
      <TextInput
        value={content}
        onChangeText={setContent}
        placeholder="Write your note..."
        multiline
        style={styles.contentInput}
      />
      <View>
        <Text style={styles.label}>Tags:</Text>
        <TextInput
          value={tags.join(", ")}
          onChangeText={text => setTags(text.split(",").map(t => t.trim()).filter(Boolean))}
          placeholder="e.g. work, personal"
          style={styles.tagsInput}
        />
        {suggestedTags.length > 0 && (
          <View style={styles.suggestions}>
            <Text style={{fontSize:12}}>AI Suggestions:</Text>
            <View style={{flexDirection:"row"}}>
              {suggestedTags.map(tag => (
                <TouchableOpacity key={tag} onPress={() => setTags([...tags, tag])}>
                  <Text style={styles.suggestionTag}>{tag}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}
      </View>
      <View style={styles.checklistSection}>
        <Text style={styles.label}>Checklist:</Text>
        {checklist.map((item, idx) => (
          <View key={idx} style={styles.checklistItem}>
            <TouchableOpacity onPress={() => {
              const updated = [...checklist];
              updated[idx].checked = !updated[idx].checked;
              setChecklist(updated);
            }}>
              <Text style={styles.checkbox}>{item.checked ? "☑️" : "⬜️"}</Text>
            </TouchableOpacity>
            <TextInput
              value={item.text}
              onChangeText={text => {
                const updated = [...checklist];
                updated[idx].text = text;
                setChecklist(updated);
              }}
              placeholder="Task..."
              style={styles.checklistInput}
            />
            <TouchableOpacity onPress={() => setChecklist(checklist.filter((_, i) => i !== idx))}>
              <Text style={{fontSize:18}}>❌</Text>
            </TouchableOpacity>
          </View>
        ))}
        <Button title="+ Add Task" onPress={() => setChecklist([...checklist, { text: "", checked: false }])} />
      </View>
      <View style={{marginVertical:8}}>
        <Text style={styles.label}>Reminder:</Text>
        <TextInput
          value={reminder}
          onChangeText={setReminder}
          placeholder="YYYY-MM-DD HH:mm"
          style={styles.reminderInput}
        />
      </View>
      <View style={styles.summary}>
        <Text style={{fontWeight:"bold"}}>AI Summary:</Text>
        <Text style={{fontSize:13}}>{aiSummary}</Text>
      </View>
      <View style={styles.buttonRow}>
        <Button title="Save" onPress={handleSave} />
        <View style={{width:16}} />
        <Button title="Cancel" onPress={onCancel} />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { padding: 16, backgroundColor: "#fafafa", flex: 1 },
  header: { fontSize: 20, fontWeight: "bold", marginBottom: 8 },
  titleInput: { fontSize: 18, marginBottom: 8, borderWidth: 1, borderColor: "#ccc", borderRadius: 6, padding: 8 },
  contentInput: { height: 120, borderWidth: 1, borderColor: "#ccc", borderRadius: 6, padding: 8, marginBottom: 8, textAlignVertical: "top" },
  label: { fontWeight: "bold", marginBottom: 4, marginTop: 8 },
  tagsInput: { borderWidth: 1, borderColor: "#ccc", borderRadius: 6, padding: 8, marginBottom: 8 },
  suggestions: { flexDirection: "row", alignItems: "center", marginBottom: 8 },
  suggestionTag: { backgroundColor: "#eef", borderRadius: 4, paddingHorizontal: 8, marginHorizontal: 4, fontSize: 11 },
  checklistSection: { marginVertical: 10 },
  checklistItem: { flexDirection: "row", alignItems: "center", marginBottom: 4 },
  checkbox: { fontSize: 18, marginRight: 8 },
  checklistInput: { flex: 1, borderWidth: 1, borderColor: "#ccc", borderRadius: 6, padding: 8 },
  reminderInput: { borderWidth: 1, borderColor: "#ccc", borderRadius: 6, padding: 8, marginBottom: 8 },
  summary: { backgroundColor: "#f9f9f9", padding: 6, borderRadius: 4, marginVertical: 8 },
  buttonRow: { flexDirection: "row", alignItems: "center", marginTop: 16 },
});

export default NoteEditorView;