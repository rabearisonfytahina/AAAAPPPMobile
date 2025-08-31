import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useLanguage } from "../context/LanguageContext";
import { useRouter } from "expo-router";

interface HeaderProps {
  title: string;
  showLanguageToggle?: boolean;
  showThemeToggle?: boolean;
}

const Header: React.FC<HeaderProps> = ({ 
  title, 
  showLanguageToggle = true, 
  showThemeToggle = true 
}) => {
  const insets = useSafeAreaInsets();
  const { isDarkMode } = useLanguage();
  const router = useRouter();

  return (
    <View
      style={[
        styles.container,
        isDarkMode && styles.containerDark,
        { paddingTop: insets.top + 10 },
      ]}
    >
      {/* Bouton Retour */}
      <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
        <Ionicons
          name="arrow-back"
          size={24}
          color={isDarkMode ? "#fff" : "#333"}
        />
      </TouchableOpacity>

      {/* Titre */}
      <View style={styles.titleContainer}>
        <Text style={[styles.title, isDarkMode && styles.titleDark]}>
          {title}
        </Text>
      </View>
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  containerDark: {
    backgroundColor: "#1f1f1f",
    borderBottomColor: "#333",
  },
  backButton: {
    padding: 8,
    marginRight: 8,
  },
  titleContainer: {
    flex: 1,
    alignItems: "center",
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
  },
  titleDark: {
    color: "#fff",
  },
});
