import { AnimationObject } from 'lottie-react-native';

export interface OnboardingData {
  id: number;
  animation: AnimationObject;
  text: string;
  description: string;
  textColor: string;
  backgroundColor: string;
}

const data: OnboardingData[] = [
  {
    id: 1,
    animation: require('../assets/animations/Lottie1.json'),
    text: 'I-fidy',
    description: 'Participez facilement et en toute sécurité à vos élections.', 
    textColor: '#e3e2e7ff',
    backgroundColor: '#d30db89f',
  },
  {
    id: 2,
    animation: require('../assets/animations/Lottie2.json'),
    text: 'Votre Vote, 100% Sécurisé',
    description: 'Toutes vos données sont protégées et confidentielles pour un vote en toute confiance.', 
    textColor: '#1e2169',
    backgroundColor: '#fff',
  },
  {
    id: 3,
    animation: require('../assets/animations/Lottie3.json'),
    text: 'Suivi et résultats instantanés',
    description: 'Recevez les résultats en temps réel et suivez vos votes facilement.', 
    textColor: '#F15937',
    backgroundColor: '#faeb8a',
  },
];

export default data;
