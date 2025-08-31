import React from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Alert,
  StyleSheet,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Header from "../../components/Header";
import { useLanguage } from "../../context/LanguageContext";

export interface CandidateType {
  id: string;
  name: string;
  nameLocal: string;
  party: string;
  partyLocal: string;
  color: string;
}

interface VotingPageProps {
  election: { id: string; title: string };
  onBack: () => void;
  onVote: () => void;
}

const candidatesData: Record<string, CandidateType[]> = {
  "1": [
    {
      id: "c1",
      name: "Paul Gregory",
      nameLocal: "Paul Gregory",
      party: "Parti Démocratique de Madagascar",
      partyLocal: "Antoko Demokratika Malagasy",
      color: "#4CAF50",
    },
    {
      id: "c2",
      name: "Rivo Ahmad",
      nameLocal: "Rivo Ahmad",
      party: "Union pour le Changement",
      partyLocal: "Firaisana ho an'ny Fiovana",
      color: "#2196F3",
    },
    {
      id: "c3",
      name: "Hery Rakotondrasoa",
      nameLocal: "Hery Rakotondrasoa",
      party: "Mouvement National Progressiste",
      partyLocal: "Hetsika Nasionaly Mandroso",
      color: "#FF9800",
    },
    {
      id: "c4",
      name: "Fanja Rasoamampionona",
      nameLocal: "Fanja Rasoamampionona",
      party: "Parti Socialiste Malagasy",
      partyLocal: "Antoko Sosialista Malagasy",
      color: "#E91E63",
    },
    {
      id: "c5",
      name: "Mialy Razafindrabe",
      nameLocal: "Mialy Razafindrabe",
      party: "Alliance pour Madagascar",
      partyLocal: "Firaisana ho an'i Madagasikara",
      color: "#9C27B0",
    },
  ],
};

const VotingPage: React.FC<VotingPageProps> = ({ election, onBack, onVote }) => {
  const insets = useSafeAreaInsets();
  const { currentLanguage, isDarkMode } = useLanguage();
  const candidates = candidatesData[election.id] || [];

  const handleVoteCandidate = (candidate: CandidateType) => {
    Alert.alert(
      currentLanguage === "fr" ? "Confirmer le vote" : "Hamafy ny latsa-bato",
      currentLanguage === "fr"
        ? `Voulez-vous voter pour ${candidate.name} ?`
        : `Te hifidy an'i ${candidate.nameLocal} ve ianao?`,
      [
        { 
          text: currentLanguage === "fr" ? "Annuler" : "Hanafoana", 
          style: "cancel" 
        },
        { 
          text: currentLanguage === "fr" ? "Confirmer" : "Hamafy", 
          onPress: () => {
            // Aller vers le formulaire après confirmation
            Alert.alert(
              currentLanguage === "fr" ? "Vote confirmé !" : "Voamafy ny latsa-bato !",
              currentLanguage === "fr" 
                ? `Votre vote pour ${candidate.name} a été confirmé. Veuillez remplir le formulaire.`
                : `Voamafy ny latsa-batonao ho an'i ${candidate.nameLocal}. Fenoy ny taratasy azafady.`,
              [
                {
                  text: "OK",
                  onPress: onVote // Ceci va déclencher le passage au formulaire
                }
              ]
            );
          }
        },
      ]
    );
  };

  const getElectionTitle = () => {
    if (currentLanguage === 'fr') {
      return election.title;
    }
    // Traductions des titres d'élections
    const translations = {
      "Élection présidentielle": "Fifidianana filoham-pirenena",
      "Élection municipale": "Fifidianana kaominina",
      "Élection régionale": "Fifidianana faritra",
      "Référendum": "Referendum"
    };
    return translations[election.title] || election.title;
  };

  return (
    <View
      style={[
        styles.container,
        isDarkMode && styles.containerDark,
      ]}
    >
      <Header 
        title={getElectionTitle()} 
        onBack={onBack} 
        showLanguageToggle={true}
        showThemeToggle={true}
      />

      {/* Info section */}
      <View style={[styles.infoSection, isDarkMode && styles.infoSectionDark]}>
        <Text style={[styles.infoText, isDarkMode && styles.textDark]}>
          {currentLanguage === "fr" 
            ? `Vous avez un vote • ${candidates.length} candidats`
            : `Manana latsa-bato iray ianao • Mpirotsaka hofidy ${candidates.length}`
          }
        </Text>
      </View>

      <FlatList
        data={candidates}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ 
          padding: 16, 
          paddingBottom: insets.bottom + 16 
        }}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={[styles.card, isDarkMode && styles.cardDark]}>
            <View style={styles.info}>
              <View style={[styles.avatar, { backgroundColor: item.color }]}>
                <Text style={styles.initials}>
                  {item.name.split(" ").map((n) => n[0]).join("")}
                </Text>
              </View>
              <View style={styles.details}>
                <Text style={[styles.name, isDarkMode && styles.textDark]}>
                  {currentLanguage === "fr" ? item.name : item.nameLocal}
                </Text>
                <Text style={[styles.party, isDarkMode && styles.textSecondaryDark]}>
                  {currentLanguage === "fr" ? item.party : item.partyLocal}
                </Text>
              </View>
            </View>
            <TouchableOpacity
              style={[styles.voteButton, { backgroundColor: item.color }]}
              onPress={() => handleVoteCandidate(item)}
            >
              <Text style={styles.voteText}>
                {currentLanguage === "fr" ? "Vote" : "Hifidy"}
              </Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
};

export default VotingPage;

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: "#f5f5f5" 
  },
  containerDark: { 
    backgroundColor: "#121212" 
  },
  textDark: { 
    color: "#fff" 
  },
  textSecondaryDark: { 
    color: "#bbb" 
  },

  infoSection: {
    backgroundColor: "#fff",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
  },
  infoSectionDark: {
    backgroundColor: "#1f1f1f",
    borderBottomColor: "#333",
  },
  infoText: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
    fontWeight: "500",
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 18,
    marginBottom: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 4,
  },
  cardDark: { 
    backgroundColor: "#1f1f1f" 
  },

  info: { 
    flexDirection: "row", 
    alignItems: "center", 
    flex: 1 
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },
  initials: { 
    color: "#fff", 
    fontWeight: "bold", 
    fontSize: 18 
  },
  details: { 
    flex: 1 
  },
  name: { 
    fontSize: 17, 
    fontWeight: "700", 
    color: "#333" 
  },
  party: { 
    fontSize: 14, 
    color: "#666", 
    marginTop: 2 
  },

  voteButton: {
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 25,
    alignItems: "center",
    justifyContent: "center",
    minWidth: 80,
  },
  voteText: { 
    color: "#fff", 
    fontWeight: "bold", 
    fontSize: 15 
  },
});