import React, { useEffect, useState } from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import Header from "../../components/Header";
import { useLanguage } from "../../context/LanguageContext";
import { useRouter } from "expo-router";

interface Election {
  id: string;
  title: string;
  titleMg: string;
  description: string;
  descriptionMg: string;
  startDate: string;
  endDate: string;
  type: string;
  participants: number;
  isAvailable: boolean;
}

const electionsData: Election[] = [
  {
    id: "1",
    title: "Élection présidentielle",
    titleMg: "Fifidianana filoham-pirenena",
    description: "Choisissez le prochain président",
    descriptionMg: "Fidio ny filoha manaraka",
    startDate: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    endDate: new Date(Date.now() + 6 * 60 * 60 * 1000).toISOString(),
    type: "presidentielle",
    participants: 5,
    isAvailable: true,
  },
  {
    id: "2",
    title: "Élection municipale",
    titleMg: "Fifidianana kaominina",
    description: "Élisez votre maire local",
    descriptionMg: "Fidio ny ben-tanànanao",
    startDate: new Date(Date.now() + 30 * 60 * 1000).toISOString(),
    endDate: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
    type: "municipale",
    participants: 3,
    isAvailable: true,
  },
  {
    id: "3",
    title: "Référendum constitutionnel",
    titleMg: "Referendum lalàm-panorenana",
    description: "Votez sur les amendements",
    descriptionMg: "Hifidy momba ny fanitsiana",
    startDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    endDate: new Date(Date.now() + 8 * 24 * 60 * 60 * 1000).toISOString(),
    type: "referendum",
    participants: 2,
    isAvailable: false,
  },
  {
    id: "4",
    title: "Élection régionale Analamanga",
    titleMg: "Fifidianana faritra Analamanga",
    description: "Élisez vos représentants régionaux",
    descriptionMg: "Fidio ny solontenanao faritra",
    startDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    endDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    type: "regionale",
    participants: 4,
    isAvailable: true,
  },
  {
    id: "5",
    title: "Élection sénatoriale",
    titleMg: "Fifidianana senatera",
    description: "Choisissez vos sénateurs",
    descriptionMg: "Fidio ny senateranao",
    startDate: new Date(Date.now() + 10 * 60 * 1000).toISOString(),
    endDate: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(),
    type: "senatoriale",
    participants: 6,
    isAvailable: true,
  },
];

const ListeElections = ({ onSelectElection }) => {
  const { currentLanguage, isDarkMode } = useLanguage();
  const insets = useSafeAreaInsets();
  const [now, setNow] = useState(new Date());
  const router = useRouter();

  useEffect(() => {
    const interval = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const getElectionStatus = (election: Election) => {
    const start = new Date(election.startDate);
    const end = new Date(election.endDate);

    if (!election.isAvailable) return "unavailable";
    if (now < start) return "available";
    if (now >= start && now <= end) return "inProgress";
    return "finished";
  };

  const formatCountdown = (targetDate: Date) => {
    const diff = targetDate.getTime() - now.getTime();
    if (diff <= 0) return "00:00:00";
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    if (days > 0) {
      return currentLanguage === "fr" 
        ? `${days}j ${hours}h ${minutes}m`
        : `${days}a ${hours}o ${minutes}m`;
    }
    return `${String(hours).padStart(2,"0")}:${String(minutes).padStart(2,"0")}:${String(seconds).padStart(2,"0")}`;
  };

  const getStatusConfig = (status: string) => {
    switch (status) {
      case "unavailable":
        return { color: "#FF6B6B", bg: "#FFE5E5", bgDark: "#4D1F1F", text: currentLanguage === "fr" ? "En préparation" : "Miomana", icon: "construct" };
      case "available":
        return { color: "#4ECDC4", bg: "#E0F9F7", bgDark: "#1F4D4A", text: currentLanguage === "fr" ? "Disponible" : "Misy", icon: "checkmark-circle" };
      case "inProgress":
        return { color: "#4CAF50", bg: "#E8F5E8", bgDark: "#1F4D1F", text: currentLanguage === "fr" ? "En cours" : "Mandeha", icon: "play-circle" };
      case "finished":
        return { color: "#9E9E9E", bg: "#F5F5F5", bgDark: "#2A2A2A", text: currentLanguage === "fr" ? "Terminée" : "Tapitra", icon: "checkmark-done-circle" };
      default:
        return { color: "#9E9E9E", bg: "#F5F5F5", bgDark: "#2A2A2A", text: "", icon: "help-circle" };
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "presidentielle": return "person";
      case "municipale": return "business";
      case "referendum": return "document-text";
      case "regionale": return "map";
      case "senatoriale": return "library";
      default: return "ballot";
    }
  };

  const handleElectionPress = (election: Election) => {
    const status = getElectionStatus(election);
    if (status === "inProgress" || status === "available") {
      onSelectElection && onSelectElection(election);
    } else {
      const msg = status === "unavailable" 
        ? (currentLanguage === "fr" ? "Cette élection est encore en préparation." : "Mbola miomana io fifidianana io.")
        : (currentLanguage === "fr" ? "Cette élection est déjà terminée." : "Vita sahady io fifidianana io.");
      Alert.alert(
        currentLanguage === "fr" ? (status === "unavailable" ? "Non disponible" : "Élection terminée") 
        : (status === "unavailable" ? "Tsy misy" : "Vita ny fifidianana"), 
        msg
      );
    }
  };

  const renderItem = ({ item }: { item: Election }) => {
    const status = getElectionStatus(item);
    const statusConfig = getStatusConfig(status);
    const start = new Date(item.startDate);
    const end = new Date(item.endDate);
    const isClickable = status === "inProgress" || status === "available";

    return (
      <TouchableOpacity
        style={[styles.card, isDarkMode && styles.cardDark, !isClickable && styles.cardDisabled]}
        onPress={() => handleElectionPress(item)}
        disabled={!isClickable}
        activeOpacity={isClickable ? 0.7 : 1}
      >
        <View style={styles.cardHeader}>
          <View style={styles.typeContainer}>
            <Ionicons name={getTypeIcon(item.type)} size={20} color={statusConfig.color} />
            <Text style={[styles.typeText, { color: statusConfig.color }]}>{item.type.charAt(0).toUpperCase() + item.type.slice(1)}</Text>
          </View>
          <View style={[styles.statusBadge, { backgroundColor: isDarkMode ? statusConfig.bgDark : statusConfig.bg }]}>
            <Ionicons name={statusConfig.icon} size={14} color={statusConfig.color} />
            <Text style={[styles.statusText, { color: statusConfig.color }]}>{statusConfig.text}</Text>
          </View>
        </View>
        <Text style={[styles.title, isDarkMode && styles.textDark, !isClickable && styles.textDisabled]}>
          {currentLanguage === "fr" ? item.title : item.titleMg}
        </Text>
        <Text style={[styles.description, isDarkMode && styles.textSecondaryDark, !isClickable && styles.textDisabled]}>
          {currentLanguage === "fr" ? item.description : item.descriptionMg}
        </Text>

        <View style={styles.timeInfo}>
          {status === "available" && <View style={styles.countdownContainer}><Ionicons name="time" size={16} color="#4ECDC4" /><Text style={[styles.countdownText, { color: "#4ECDC4" }]}>{currentLanguage === "fr" ? "Commence dans " : "Hanomboka afaka "}{formatCountdown(start)}</Text></View>}
          {status === "inProgress" && <View style={styles.countdownContainer}><Ionicons name="timer" size={16} color="#4CAF50" /><Text style={[styles.countdownText, { color: "#4CAF50" }]}>{currentLanguage === "fr" ? "Se termine dans " : "Mifarana afaka "}{formatCountdown(end)}</Text></View>}
          {(status === "unavailable" || status === "finished") && <View style={styles.dateContainer}><Ionicons name="calendar" size={14} color="#666" /><Text style={[styles.dateText, isDarkMode && styles.textSecondaryDark]}>{start.toLocaleDateString()}</Text></View>}
        </View>

        <View style={styles.participantsInfo}>
          <Ionicons name="people" size={16} color="#666" />
          <Text style={[styles.participantsText, isDarkMode && styles.textSecondaryDark]}>{item.participants} {currentLanguage === "fr" ? "candidats" : "mpirotsaka hofidy"}</Text>
        </View>

        <TouchableOpacity
          style={[
            styles.actionButton,
            status === "unavailable" && styles.buttonUnavailable,
            status === "available" && styles.buttonAvailable,
            status === "inProgress" && styles.buttonActive,
            status === "finished" && styles.buttonFinished,
          ]}
          onPress={() => handleElectionPress(item)}
          disabled={!isClickable}
        >
          <Ionicons 
            name={status === "unavailable" ? "construct" : status === "available" ? "checkmark-circle" : status === "inProgress" ? "play" : "checkmark-done"} 
            size={18} 
            color="#fff" 
          />
          <Text style={[styles.buttonText, !isClickable && styles.buttonTextDisabled]}>
            {status === "unavailable" ? (currentLanguage === "fr" ? "En préparation" : "Miomana")
            : status === "available" ? (currentLanguage === "fr" ? "Prêt à voter" : "Vonona hifidy")
            : status === "inProgress" ? (currentLanguage === "fr" ? "Voter maintenant" : "Hifidy ankehitriny")
            : (currentLanguage === "fr" ? "Terminée" : "Tapitra")}
          </Text>
        </TouchableOpacity>
      </TouchableOpacity>
    );
  };

  return (
    <View style={[styles.container, isDarkMode && styles.containerDark, { paddingTop: insets.top }]}>
      <Header 
        title={currentLanguage === "fr" ? "Liste des élections" : "Lisitra fifidianana"} 
        onBack={() => router.back()} 
        showLanguageToggle 
        showThemeToggle 
      />

      <FlatList
        data={electionsData}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ padding: 16, paddingBottom: insets.bottom + 16, backgroundColor: isDarkMode ? "#121212" : "#f5f5f5" }}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default ListeElections;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f5f5" },
  containerDark: { backgroundColor: "#121212" },
  textDark: { color: "#fff" },
  textSecondaryDark: { color: "#bbb" },
  textDisabled: { opacity: 0.6 },

  card: { backgroundColor: "#fff", borderRadius: 20, padding: 20, marginBottom: 16, elevation: 4, shadowColor: "#000", shadowOpacity: 0.12, shadowRadius: 8, shadowOffset: { width: 0, height: 4 } },
  cardDark: { backgroundColor: "#1f1f1f" },
  cardDisabled: { opacity: 0.7 },

  cardHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 12 },
  typeContainer: { flexDirection: "row", alignItems: "center" },
  typeText: { fontSize: 12, fontWeight: "600", marginLeft: 6, textTransform: "uppercase" },
  statusBadge: { flexDirection: "row", alignItems: "center", paddingHorizontal: 10, paddingVertical: 6, borderRadius: 20 },
  statusText: { fontSize: 12, fontWeight: "600", marginLeft: 4 },

  title: { fontSize: 18, fontWeight: "bold", color: "#333", marginBottom: 6 },
  description: { fontSize: 14, color: "#666", marginBottom: 16, lineHeight: 20 },

  timeInfo: { marginBottom: 12 },
  countdownContainer: { flexDirection: "row", alignItems: "center", backgroundColor: "rgba(78, 205, 196, 0.1)", paddingHorizontal: 12, paddingVertical: 8, borderRadius: 12, alignSelf: "flex-start" },
  countdownText: { fontSize: 14, fontWeight: "600", marginLeft: 6 },
  dateContainer: { flexDirection: "row", alignItems: "center" },
  dateText: { fontSize: 13, color: "#666", marginLeft: 6 },

  participantsInfo: { flexDirection: "row", alignItems: "center", marginBottom: 16 },
  participantsText: { fontSize: 13, color: "#666", marginLeft: 6 },

  actionButton: { flexDirection: "row", alignItems: "center", justifyContent: "center", paddingVertical: 14, paddingHorizontal: 24, borderRadius: 25, elevation: 2, shadowColor: "#000", shadowOpacity: 0.2, shadowRadius: 4, shadowOffset: { width: 0, height: 2 } },
  buttonUnavailable: { backgroundColor: "#FF6B6B" },
  buttonAvailable: { backgroundColor: "#4ECDC4" },
  buttonActive: { backgroundColor: "#4CAF50" },
  buttonFinished: { backgroundColor: "#9E9E9E" },
  buttonText: { color: "#fff", fontWeight: "bold", fontSize: 15, marginLeft: 8 },
  buttonTextDisabled: { opacity: 0.8 },
});
