import React, { createContext, useState, useEffect } from "react";
import Settings from "../models/Settings";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const SettingsContext = createContext();

export const SettingsProvider = ({ children }) => {
  const [settings, setSettings] = useState(new Settings({}));

  useEffect(() => {
    AsyncStorage.getItem("settings").then(raw => {
      setSettings(raw ? JSON.parse(raw) : new Settings({}));
    });
  }, []);

  useEffect(() => {
    AsyncStorage.setItem("settings", JSON.stringify(settings));
  }, [settings]);

  const updateSettings = (newSettings) => setSettings(newSettings);
  const getSettings = () => settings;

  return (
    <SettingsContext.Provider value={{
      settings, updateSettings, getSettings
    }}>
      {children}
    </SettingsContext.Provider>
  );
};