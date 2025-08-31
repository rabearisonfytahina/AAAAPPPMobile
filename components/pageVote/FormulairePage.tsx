import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import Header from "../../components/Header";
import { useLanguage } from "../../context/LanguageContext";

interface FormulairePageProps {
  onBack: () => void;
}

export default function FormulairePage({ onBack }: FormulairePageProps) {
  const { currentLanguage, isDarkMode } = useLanguage();
  const [nom, setNom] = useState("");
  const [prenom, setPrenom] = useState("");
  const [cin, setCin] = useState("");

  const handleSubmit = () => {
    alert(currentLanguage === "fr" ? "Formulaire soumis !" : "Formulaire nalefa !");
  };

  return (
    <View style={[styles.container, isDarkMode && styles.containerDark]}>
      <Header title={currentLanguage === "fr" ? "Formulaire" : "Taratasy" } onBack={onBack} />

      <Text style={[styles.label, isDarkMode && styles.textDark]}>
        {currentLanguage === "fr" ? "Nom :" : "Anarana :"}
      </Text>
      <TextInput
        value={nom}
        onChangeText={setNom}
        style={[styles.input, isDarkMode && styles.inputDark]}
      />

      <Text style={[styles.label, isDarkMode && styles.textDark]}>
        {currentLanguage === "fr" ? "Prénom :" : "Fanampiny :"}
      </Text>
      <TextInput
        value={prenom}
        onChangeText={setPrenom}
        style={[styles.input, isDarkMode && styles.inputDark]}
      />

      <Text style={[styles.label, isDarkMode && styles.textDark]}>
        {currentLanguage === "fr" ? "CIN :" : "Laharana ID :"}
      </Text>
      <TextInput
        value={cin}
        onChangeText={setCin}
        style={[styles.input, isDarkMode && styles.inputDark]}
      />

      <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
        <Text style={styles.submitText}>
          {currentLanguage === "fr" ? "Soumettre" : "Alefa"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f5f5" },
  containerDark: { backgroundColor: "#121212" },
  textDark: { color: "#fff" },

  label: { marginTop: 10, fontSize: 16, color: "#333" },
  input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 10, marginTop: 5, backgroundColor: "#fff", color: "#000" },
  inputDark: { backgroundColor: "#1f1f1f", color: "#fff", borderColor: "#333" },

  submitButton: { marginTop: 20, backgroundColor: "#1e2169", paddingVertical: 12, borderRadius: 25, alignItems: "center" },
  submitText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
});
