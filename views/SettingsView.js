import React, { useContext } from "react";
import { View, Text, Switch, Picker, StyleSheet } from "react-native";
import { SettingsContext } from "../store/settingsStore";

const fonts = ["System", "Arial", "Courier", "Verdana"];
const languages = [
  { code: "en", label: "English" },
  { code: "es", label: "Español" },
  { code: "fr", label: "Français" },
];
const clouds = [
  { value: "googleDrive", label: "Google Drive" },
  { value: "dropbox", label: "Dropbox" },
  { value: "icloud", label: "iCloud" },
];

const SettingsView = () => {
  const { settings, updateSettings } = useContext(SettingsContext);

  const handleChange = (key, value) => {
    updateSettings({ ...settings, [key]: value });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Settings</Text>
      <View style={styles.settingRow}>
        <Text>Theme:</Text>
        <Picker
          selectedValue={settings.theme}
          style={styles.picker}
          onValueChange={v => handleChange("theme", v)}
        >
          <Picker.Item label="Light" value="light" />
          <Picker.Item label="Dark" value="dark" />
        </Picker>
      </View>
      <View style={styles.settingRow}>
        <Text>Font:</Text>
        <Picker
          selectedValue={settings.font}
          style={styles.picker}
          onValueChange={v => handleChange("font", v)}
        >
          {fonts.map(f => <Picker.Item key={f} label={f} value={f} />)}
        </Picker>
      </View>
      <View style={styles.settingRow}>
        <Text>Language:</Text>
        <Picker
          selectedValue={settings.language}
          style={styles.picker}
          onValueChange={v => handleChange("language", v)}
        >
          {languages.map(l => <Picker.Item key={l.code} label={l.label} value={l.code} />)}
        </Picker>
      </View>
      <View style={styles.settingRow}>
        <Text>Biometric Lock (Simulated):</Text>
        <Switch
          value={settings.biometricLock}
          onValueChange={v => handleChange("biometricLock", v)}
        />
      </View>
      <View style={styles.settingRow}>
        <Text>Notifications:</Text>
        <Switch
          value={settings.notifications}
          onValueChange={v => handleChange("notifications", v)}
        />
      </View>
      <View style={styles.settingRow}>
        <Text>OS Shortcut Support (Stub):</Text>
        <Switch
          value={settings.shortcutEnabled}
          onValueChange={v => handleChange("shortcutEnabled", v)}
        />
      </View>
      <View style={styles.settingRow}>
        <Text>Offline Functionality:</Text>
        <Switch
          value={settings.offlineMode}
          onValueChange={v => handleChange("offlineMode", v)}
        />
      </View>
      <View style={styles.settingRow}>
        <Text>Cloud Sync Providers:</Text>
        <Picker
          selectedValue={settings.syncProviders[0] || ""}
          style={styles.picker}
          onValueChange={v => handleChange("syncProviders", v ? [v] : [])}
        >
          <Picker.Item label="None" value="" />
          {clouds.map(c => <Picker.Item key={c.value} label={c.label} value={c.value} />)}
        </Picker>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { padding: 16, backgroundColor: "#fafafa", flex: 1 },
  header: { fontSize: 20, fontWeight: "bold", marginBottom: 8 },
  settingRow: { flexDirection: "row", alignItems: "center", marginBottom: 8, justifyContent: "space-between" },
  picker: { width: 160 }
});

export default SettingsView;