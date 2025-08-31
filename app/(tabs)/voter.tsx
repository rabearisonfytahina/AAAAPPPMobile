import React, { useState } from "react";
import { Animated, Easing, View, TouchableOpacity, Text, StyleSheet } from "react-native";
import LottieView from "lottie-react-native";
import ListeElections from "../../components/pageVote/ListeElections";
import VotingPage from "../../components/pageVote/VottingPage";
import { Ionicons } from '@expo/vector-icons';

import FormulairePage from "../../components/pageVote/FormulairePage";
import { useLanguage } from "../../context/LanguageContext";

export default function Voter() {
  const { isDarkMode, currentLanguage } = useLanguage();
  const [page, setPage] = useState("home");
  const [slideAnim] = useState(new Animated.Value(0));
  const [selectedElection, setSelectedElection] = useState(null);

  const slideTo = (nextPage, direction) => {
    Animated.timing(slideAnim, {
      toValue: direction,
      duration: 300,
      easing: Easing.out(Easing.ease),
      useNativeDriver: true,
    }).start(() => {
      setPage(nextPage);
      slideAnim.setValue(0);
    });
  };

  // Navigation handlers
  const goToElectionsList = () => slideTo("elections", -1);
  const goToVotingPage = (election) => {
    setSelectedElection(election);
    slideTo("vote", -1);
  };
  const goToForm = () => slideTo("form", -1);
  
  // Back handlers
  const handleBackFromElections = () => slideTo("home", 1);
  const handleBackFromVote = () => slideTo("elections", 1);
  const handleBackFromForm = () => slideTo("vote", 1);

  // --- Page Home avec Lottie ---
  if (page === "home") {
    return (
      <View style={[
        styles.homeContainer,
        isDarkMode && styles.homeContainerDark
      ]}>
        <View style={styles.logoContainer}>
          <LottieView
            source={require("../../assets/animations/Bdm0hGeXrr.json")}
            autoPlay
            loop
            style={{ width: 280, height: 280 }}
          />
        </View>
        
        <View style={styles.welcomeContent}>
          <Text style={[styles.welcomeTitle, isDarkMode && styles.textDark]}>
            {currentLanguage === "fr" ? "Plateforme de Vote" : "Sehatra Fifidianana"}
          </Text>
          <Text style={[styles.welcomeSubtitle, isDarkMode && styles.textSecondaryDark]}>
            {currentLanguage === "fr" 
              ? "Participez aux élections en cours" 
              : "Mandray anjara amin'ny fifidianana mandeha"
            }
          </Text>
        </View>

        <TouchableOpacity 
          style={[
            styles.startButton,
            isDarkMode && styles.startButtonDark
          ]} 
          onPress={goToElectionsList}
        >
          <Ionicons name="ballot" size={20} color="#fff" />
          <Text style={styles.startButtonText}>
            {currentLanguage === "fr" ? "Voir les élections" : "Jereo ny fifidianana"}
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  // --- Pages avec navigation slide ---
  return (
    <Animated.View
      style={{
        flex: 1,
        transform: [
          {
            translateX: slideAnim.interpolate({
              inputRange: [-1, 0, 1],
              outputRange: [-1000, 0, 1000],
            }),
          },
        ],
      }}
    >
      {page === "elections" ? (
        <ListeElections 
          onBack={handleBackFromElections}
          onSelectElection={goToVotingPage}
        />
      ) : page === "vote" ? (
        <VotingPage
          election={selectedElection}
          onBack={handleBackFromVote}
          onVote={goToForm}
        />
      ) : (
        <FormulairePage 
          onBack={handleBackFromForm}
          selectedElection={selectedElection}
        />
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  homeContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
    paddingHorizontal: 20,
  },
  homeContainerDark: {
    backgroundColor: "#121212",
  },
  
  logoContainer: {
    marginBottom: 30,
  },
  
  welcomeContent: {
    alignItems: "center",
    marginBottom: 40,
  },
  welcomeTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#333",
    textAlign: "center",
    marginBottom: 8,
  },
  welcomeSubtitle: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
    lineHeight: 22,
  },
  textDark: {
    color: "#fff",
  },
  textSecondaryDark: {
    color: "#bbb",
  },
  
  startButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1e2169",
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 30,
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
  },
  startButtonDark: {
    backgroundColor: "#3a4169",
  },
  startButtonText: { 
    color: "#fff", 
    fontWeight: "bold", 
    fontSize: 18,
    marginLeft: 10,
  },
});