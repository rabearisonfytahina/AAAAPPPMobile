import React from "react";
import { View, Text, FlatList, StyleSheet, TextInput, Image } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useLanguage } from "../../context/LanguageContext";
import * as Progress from 'react-native-progress'; 

interface Result {
  id: string;
  partyLogo: any;
  candidate: string;
  votes: string;
  percentage: number;
}

const resultsData: Result[] = [
  { id: "1", partyLogo: require('../../assets/images/ArrowIcon.png'), candidate: "Peter Obi", votes: "31,670,012", percentage: 85 },
  { id: "2", partyLogo: require('../../assets/images/ArrowIcon.png'), candidate: "Bola Tinubu", votes: "12,960,108", percentage: 65 },
  { id: "3", partyLogo: require('../../assets/images/ArrowIcon.png'), candidate: "Atiku Abubakar", votes: "10,510,910", percentage: 58 },
  { id: "4", partyLogo: require('../../assets/images/ArrowIcon.png'), candidate: "Rabiu Kwankwaso", votes: "6,100,011", percentage: 50 },
  { id: "5", partyLogo: require('../../assets/images/ArrowIcon.png'), candidate: "Omoyele Sowore", votes: "370,623", percentage: 41 },
  { id: "6", partyLogo: require('../../assets/images/ArrowIcon.png'), candidate: "Malik Ado-Ibrahim", votes: "128,876", percentage: 15 },
];

export default function Resultat() {
  const { currentLanguage, isDarkMode } = useLanguage();

  return (
    <View style={[styles.container, { backgroundColor: isDarkMode ? "#121212" : "#fff" }]}>
      
      {/* Header */}
      <View style={styles.header}>
        <Ionicons name="arrow-back" size={24} color={isDarkMode ? "#fff" : "#333"} />
        <Text style={[styles.headerTitle, { color: isDarkMode ? "#fff" : "#333" }]}>
          {currentLanguage === "fr" ? "Résultats des élections" : "Vokatra fifidianana"}
        </Text>
        <View style={{ width: 24 }} />
      </View>

      {/* Search */}
      <View style={[styles.searchContainer, { backgroundColor: isDarkMode ? "#1f1f1f" : "#f0f0f0" }]}>
        <Ionicons name="search" size={20} color={isDarkMode ? "#aaa" : "#666"} />
        <TextInput
          placeholder={currentLanguage === "fr" ? "Rechercher" : "Mitadiava"}
          placeholderTextColor={isDarkMode ? "#888" : "#aaa"}
          style={[styles.searchInput, { color: isDarkMode ? "#fff" : "#000" }]}
        />
      </View>

      {/* Results list */}
      <FlatList
        data={resultsData}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 16 }}
        renderItem={({ item }) => (
          <View style={[styles.resultCard, { backgroundColor: isDarkMode ? "#1f1f1f" : "#fafafa" }]}>
            <Image source={item.partyLogo} style={styles.logo} />
            <View style={styles.candidateInfo}>
              <Text style={[styles.candidateName, { color: isDarkMode ? "#fff" : "#333" }]}>{item.candidate}</Text>
              <Text style={[styles.voteCount, { color: isDarkMode ? "#aaa" : "#666" }]}>{item.votes} votes</Text>
              <Progress.Bar
                progress={item.percentage / 100}
                width={null}
                height={10}
                color="#4CAF50"
                unfilledColor={isDarkMode ? "#333" : "#ddd"}
                borderWidth={0}
                style={{ marginTop: 6, borderRadius: 5 }}
              />
            </View>
            <Text style={[styles.percentage, { color: isDarkMode ? "#fff" : "#000" }]}>{item.percentage}%</Text>
          </View>
        )}
        showsVerticalScrollIndicator={false}
      />

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={[styles.footerText, { color: isDarkMode ? "#aaa" : "#666" }]}>
          {currentLanguage === "fr"
            ? "Voting is the expression of our commitment to ourselves, our nation, and the world"
            : "Ny latsa-bato dia fanehoana ny fanoloran-tenantsika ho antsika, ny firenentsika, ary ny tontolo"}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
  },
  headerTitle: { fontSize: 18, fontWeight: "700" },

  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 16,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: 12,
  },
  searchInput: { marginLeft: 8, flex: 1, fontSize: 14 },

  resultCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    justifyContent: "space-between",
  },
  logo: { width: 40, height: 40, borderRadius: 20, marginRight: 12 },
  candidateInfo: { flex: 1 },
  candidateName: { fontSize: 16, fontWeight: "600" },
  voteCount: { fontSize: 12, marginTop: 2 },
  percentage: { fontSize: 14, fontWeight: "700" },

  footer: { padding: 16, borderTopWidth: 1, borderTopColor: "#eee" },
  footerText: { fontSize: 12, textAlign: "center" },
});
