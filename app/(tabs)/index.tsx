import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Dimensions,
  Animated,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import LottieView from 'lottie-react-native';
import { useLanguage } from '../../context/LanguageContext';
import { Ionicons } from '@expo/vector-icons';
import Svg, { Path, Circle, LinearGradient, Defs, Stop } from 'react-native-svg';

const { width } = Dimensions.get('window');

// Icônes SVG personnalisées pour Madagascar
const MadagascarIcon = ({ color }) => (
  <Svg width={28} height={28} viewBox="0 0 24 24" fill="none">
    <Path d="M12 2L2 7v10c0 5.55 3.84 9.74 9 11 5.16-1.26 9-5.45 9-11V7l-10-5z" fill={color} />
    <Path d="M9 12l2 2 4-4" stroke="#fff" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const VoteSecureIcon = ({ color }) => (
  <Svg width={32} height={32} viewBox="0 0 24 24" fill="none">
    <Circle cx={12} cy={12} r={10} stroke={color} strokeWidth={2} />
    <Path d="M8 12l2.5 2.5L16 9" stroke={color} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const TransparencyIcon = ({ color }) => (
  <Svg width={32} height={32} viewBox="0 0 24 24" fill="none">
    <Path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" stroke={color} strokeWidth={2} />
    <Circle cx={12} cy={12} r={3} stroke={color} strokeWidth={2} />
  </Svg>
);

const SpeedIcon = ({ color }) => (
  <Svg width={32} height={32} viewBox="0 0 24 24" fill="none">
    <Path d="M12 2v10l3 3" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    <Circle cx={12} cy={12} r={10} stroke={color} strokeWidth={2} />
  </Svg>
);

const SearchIcon = ({ isDark }) => (
  <Svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke={isDark ? '#CCC' : '#8A8A8E'} strokeWidth={2}>
    <Path d="m21 21-6-6m2-5a7 7 0 1 1-14 0 7 7 0 0 1 14 0z" />
  </Svg>
);

const AccueilVote = ({ onNavigateToVote }) => {
  const insets = useSafeAreaInsets();
  const { currentLanguage, isDarkMode, toggleLanguage, toggleTheme } = useLanguage();
  const [searchText, setSearchText] = useState("");
  const [pulseAnim] = useState(new Animated.Value(1));

  const theme = {
    background: isDarkMode ? '#0A0A0F' : '#F8F9FF',
    cardBackground: isDarkMode ? '#1A1A24' : '#FFFFFF',
    primaryColor: '#1E3A8A',
    secondaryColor: '#F59E0B',
    accentColor: '#10B981',
    textPrimary: isDarkMode ? '#FFFFFF' : '#1F2937',
    textSecondary: isDarkMode ? '#D1D5DB' : '#6B7280',
    searchBackground: isDarkMode ? '#1F2937' : '#FFFFFF',
  };

  // Animation de pulsation pour le bouton principal
  useEffect(() => {
    const pulse = () => {
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.05,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ]).start(() => pulse());
    };
    pulse();
  }, []);

  const features = [
    {
      id: 1,
      title: currentLanguage === 'fr' ? 'Vote Sécurisé' : 'Latsa-bato Azo Antoka',
      subtitle: currentLanguage === 'fr' ? 'Cryptage de bout en bout' : 'Fiarovana tanteraka',
      icon: <VoteSecureIcon color={theme.primaryColor} />,
      color: '#3B82F6',
    },
    {
      id: 2,
      title: currentLanguage === 'fr' ? 'Résultats Rapides' : 'Valiny Haingana',
      subtitle: currentLanguage === 'fr' ? 'En temps réel' : 'Amin\'ny fotoana',
      icon: <SpeedIcon color="#10B981" />,
      color: '#10B981',
    },
    {
      id: 3,
      title: currentLanguage === 'fr' ? 'Transparence' : 'Mazava',
      subtitle: currentLanguage === 'fr' ? 'Processus ouvert' : 'Fizotry misokatra',
      icon: <TransparencyIcon color="#F59E0B" />,
      color: '#F59E0B',
    },
    {
      id: 4,
      title: currentLanguage === 'fr' ? 'Accessible' : 'Mora Idirana',
      subtitle: currentLanguage === 'fr' ? 'Pour tous' : 'Ho an\'ny rehetra',
      icon: <MadagascarIcon color="#EF4444" />,
      color: '#EF4444',
    },
  ];

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      {/* Header avec contrôles */}
      <View style={[styles.header, { backgroundColor: theme.background, paddingTop: insets.top + 10 }]}>
        <View style={styles.headerContent}>
          <Text style={[styles.appTitle, { color: theme.textPrimary }]}>
            {currentLanguage === 'fr' ? 'I-Fidy' : 'I-Fidy'}
          </Text>
          <View style={styles.headerButtons}>
            <TouchableOpacity onPress={toggleLanguage} style={[styles.headerButton, { backgroundColor: theme.cardBackground }]}>
              <Ionicons name="earth" size={18} color={currentLanguage === 'fr' ? "#10B981" : "#F59E0B"} />
              <Text style={[styles.langText, { color: currentLanguage === 'fr' ? "#10B981" : "#F59E0B" }]}>
                {currentLanguage.toUpperCase()}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={toggleTheme} style={[styles.headerButton, { backgroundColor: theme.cardBackground }]}>
              <Ionicons name={isDarkMode ? "sunny" : "moon"} size={18} color={isDarkMode ? "#FFC107" : "#3F51B5"} />
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <ScrollView 
        contentContainerStyle={{ paddingBottom: insets.bottom + 20 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero Section avec animation */}
        <View style={[styles.heroSection, { backgroundColor: theme.cardBackground }]}>
          <View style={styles.heroContent}>
            <Text style={[styles.heroTitle, { color: theme.textPrimary }]}>
              {currentLanguage === 'fr' ? 'Participez à la' : 'Mandray anjara'}
            </Text>
            <Text style={[styles.heroTitleAccent, { color: theme.primaryColor }]}>
              {currentLanguage === 'fr' ? 'Démocratie Numérique' : 'amin\'ny Demokrasia Nomerika'}
            </Text>
            <Text style={[styles.heroSubtitle, { color: theme.textSecondary }]}>
              {currentLanguage === 'fr' 
                ? 'Votre voix compte pour l\'avenir de Madagascar'
                : 'Manan-danja ny feonao ho an\'ny hoavin\'i Madagasikara'
              }
            </Text>
            
            <Animated.View style={{ transform: [{ scale: pulseAnim }] }}>
              <TouchableOpacity 
                style={[styles.primaryButton, { backgroundColor: theme.primaryColor }]}
                onPress={onNavigateToVote}
              >
                <MadagascarIcon color="#FFFFFF" />
                <Text style={styles.primaryButtonText}>
                  {currentLanguage === 'fr' ? 'Commencer à voter' : 'Manomboka mifidy'}
                </Text>
                <Ionicons name="arrow-forward" size={20} color="#FFFFFF" />
              </TouchableOpacity>
            </Animated.View>
          </View>
          
          <LottieView
            source={require('../../assets/animations/Bdm0hGeXrr.json')}
            autoPlay
            loop
            style={styles.heroAnimation}
          />
        </View>

        {/* Barre de recherche */}
        <View style={[styles.searchContainer, { backgroundColor: theme.searchBackground }]}>
          <SearchIcon isDark={isDarkMode} />
          <TextInput
            placeholder={currentLanguage === 'fr' ? "Rechercher une élection, un candidat..." : "Hitady fifidianana, hofidy..."}
            style={[styles.searchInput, { color: theme.textPrimary }]}
            placeholderTextColor={isDarkMode ? '#888' : '#8A8A8E'}
            value={searchText}
            onChangeText={setSearchText}
          />
        </View>

        {/* Section des fonctionnalités */}
        <View style={styles.featuresSection}>
          <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>
            {currentLanguage === 'fr' ? 'Pourquoi nous choisir ?' : 'Nahoana no hisafidy anay ?'}
          </Text>
          
          <View style={styles.featuresGrid}>
            {features.map((feature, index) => (
              <TouchableOpacity 
                key={feature.id}
                style={[
                  styles.featureCard,
                  { backgroundColor: theme.cardBackground },
                  index % 2 === 0 ? { backgroundColor: `${feature.color}15` } : {}
                ]}
                activeOpacity={0.8}
              >
                <View style={[styles.featureIcon, { backgroundColor: `${feature.color}20` }]}>
                  {feature.icon}
                </View>
                <Text style={[styles.featureTitle, { color: theme.textPrimary }]}>
                  {feature.title}
                </Text>
                <Text style={[styles.featureSubtitle, { color: theme.textSecondary }]}>
                  {feature.subtitle}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Section actualités/statistiques */}
        <View style={[styles.statsSection, { backgroundColor: theme.cardBackground }]}>
          <Text style={[styles.statsTitle, { color: theme.textPrimary }]}>
            {currentLanguage === 'fr' ? 'En temps réel' : 'Amin\'ny fotoana'}
          </Text>
          
          <View style={styles.statsGrid}>
            <View style={styles.statItem}>
              <Text style={[styles.statNumber, { color: '#10B981' }]}>2</Text>
              <Text style={[styles.statLabel, { color: theme.textSecondary }]}>
                {currentLanguage === 'fr' ? 'Élections actives' : 'Fifidianana mandeha'}
              </Text>
            </View>
            <View style={styles.statItem}>
              <Text style={[styles.statNumber, { color: '#3B82F6' }]}>150K+</Text>
              <Text style={[styles.statLabel, { color: theme.textSecondary }]}>
                {currentLanguage === 'fr' ? 'Votes enregistrés' : 'Latsa-bato voarakitra'}
              </Text>
            </View>
            <View style={styles.statItem}>
              <Text style={[styles.statNumber, { color: '#F59E0B' }]}>98%</Text>
              <Text style={[styles.statLabel, { color: theme.textSecondary }]}>
                {currentLanguage === 'fr' ? 'Satisfaction' : 'Fahafaham-po'}
              </Text>
            </View>
          </View>
        </View>

        {/* Actions rapides */}
        <View style={styles.quickActions}>
          <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>
            {currentLanguage === 'fr' ? 'Actions rapides' : 'Hetsika haingana'}
          </Text>
          
          <View style={styles.actionsRow}>
            <TouchableOpacity 
              style={[styles.actionCard, { backgroundColor: '#3B82F6' }]}
              onPress={onNavigateToVote}
            >
              <Ionicons name="ballot" size={24} color="#FFFFFF" />
              <Text style={styles.actionText}>
                {currentLanguage === 'fr' ? 'Voter' : 'Hifidy'}
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={[styles.actionCard, { backgroundColor: '#10B981' }]}>
              <Ionicons name="bar-chart" size={24} color="#FFFFFF" />
              <Text style={styles.actionText}>
                {currentLanguage === 'fr' ? 'Résultats' : 'Valiny'}
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={[styles.actionCard, { backgroundColor: '#F59E0B' }]}>
              <Ionicons name="help-circle" size={24} color="#FFFFFF" />
              <Text style={styles.actionText}>
                {currentLanguage === 'fr' ? 'Aide' : 'Fanampiana'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Section informative sur Madagascar */}
        <View style={[styles.infoSection, { backgroundColor: theme.cardBackground }]}>
          <View style={styles.madagascarHeader}>
            <View style={[styles.flagColors, styles.flagRed]} />
            <View style={[styles.flagColors, styles.flagWhite]} />
            <View style={[styles.flagColors, styles.flagGreen]} />
            <Text style={[styles.madagascarTitle, { color: theme.textPrimary }]}>
              {currentLanguage === 'fr' ? 'Madagascar Démocratique' : 'Madagasikara Demokratika'}
            </Text>
          </View>
          
          <Text style={[styles.madagascarText, { color: theme.textSecondary }]}>
            {currentLanguage === 'fr' 
              ? 'Ensemble, construisons l\'avenir de notre île rouge avec des élections transparentes et sécurisées.'
              : 'Miaraka, mangandro ny hoavin\'ny nosy mena amin\'ny fifidianana mazava sy azo antoka.'
            }
          </Text>
          
          <TouchableOpacity style={[styles.learnMoreButton, { borderColor: theme.primaryColor }]}>
            <Text style={[styles.learnMoreText, { color: theme.primaryColor }]}>
              {currentLanguage === 'fr' ? 'En savoir plus' : 'Hahafantatra bebe kokoa'}
            </Text>
            <Ionicons name="chevron-forward" size={16} color={theme.primaryColor} />
          </TouchableOpacity>
        </View>

        {/* Section urgente/notifications */}
        <View style={[styles.urgentSection, { backgroundColor: '#FEF3C7' }]}>
          <View style={styles.urgentHeader}>
            <Ionicons name="warning" size={20} color="#D97706" />
            <Text style={[styles.urgentTitle, { color: '#92400E' }]}>
              {currentLanguage === 'fr' ? 'Élection en cours !' : 'Misy fifidianana mandeha !'}
            </Text>
          </View>
          <Text style={[styles.urgentText, { color: '#78350F' }]}>
            {currentLanguage === 'fr' 
              ? 'L\'élection présidentielle est ouverte. Ne manquez pas votre chance de voter !'
              : 'Misokatra ny fifidianana filoham-pirenena. Aza adino ny fahafahana hifidy !'
            }
          </Text>
          <TouchableOpacity 
            style={[styles.urgentButton, { backgroundColor: '#D97706' }]}
            onPress={onNavigateToVote}
          >
            <Text style={styles.urgentButtonText}>
              {currentLanguage === 'fr' ? 'Voter maintenant' : 'Hifidy ankehitriny'}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

export default AccueilVote;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  // Header avec contrôles
  header: {
    paddingHorizontal: 20,
    paddingBottom: 10,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  appTitle: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  headerButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  headerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    elevation: 2,
  },
  langText: {
    fontSize: 12,
    fontWeight: 'bold',
    marginLeft: 4,
  },

  // Section Hero
  heroSection: {
    margin: 20,
    borderRadius: 24,
    padding: 28,
    elevation: 8,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
  },
  heroContent: {
    marginBottom: 20,
  },
  heroTitle: {
    fontSize: 28,
    fontWeight: '300',
    lineHeight: 32,
  },
  heroTitleAccent: {
    fontSize: 32,
    fontWeight: 'bold',
    marginVertical: 8,
    lineHeight: 36,
  },
  heroSubtitle: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 24,
  },
  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    paddingHorizontal: 32,
    borderRadius: 30,
    elevation: 6,
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginHorizontal: 12,
  },
  heroAnimation: {
    width: 150,
    height: 150,
    alignSelf: 'center',
  },

  // Barre de recherche
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    marginVertical: 16,
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },
  searchInput: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
    fontWeight: "500",
  },

  // Section des fonctionnalités
  featuresSection: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
  },
  featuresGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  featureCard: {
    width: '48%',
    padding: 20,
    borderRadius: 20,
    alignItems: 'center',
    marginBottom: 16,
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },
  featureIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 4,
  },
  featureSubtitle: {
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 18,
  },

  // Section statistiques
  statsSection: {
    marginHorizontal: 20,
    marginBottom: 24,
    borderRadius: 20,
    padding: 24,
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },
  statsTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  statLabel: {
    fontSize: 12,
    marginTop: 4,
    textAlign: 'center',
    fontWeight: '600',
  },

  // Actions rapides
  quickActions: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionCard: {
    width: '30%',
    aspectRatio: 1,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 6,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
  },
  actionText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
    marginTop: 8,
    textAlign: 'center',
  },

  // Section Madagascar
  infoSection: {
    marginHorizontal: 20,
    marginBottom: 24,
    borderRadius: 20,
    padding: 24,
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },
  madagascarHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  flagColors: {
    width: 8,
    height: 24,
    marginRight: 4,
  },
  flagRed: { backgroundColor: '#DC2626' },
  flagWhite: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E5E7EB' },
  flagGreen: { backgroundColor: '#059669' },
  madagascarTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 12,
  },
  madagascarText: {
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 16,
  },
  learnMoreButton: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 2,
  },
  learnMoreText: {
    fontSize: 14,
    fontWeight: '600',
    marginRight: 4,
  },

  // Section urgente
  urgentSection: {
    marginHorizontal: 20,
    marginBottom: 24,
    borderRadius: 20,
    padding: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#D97706',
  },
  urgentHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  urgentTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  urgentText: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 16,
  },
  urgentButton: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 20,
    alignItems: 'center',
    alignSelf: 'flex-start',
  },
  urgentButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
});