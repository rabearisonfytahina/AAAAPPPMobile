import { LanguageProvider } from '../context/LanguageContext';
import { Stack } from 'expo-router';


export default function RootLayout() {
  return (
    <LanguageProvider>
      <Stack screenOptions={{ headerShown: false }} />
    </LanguageProvider>
  );
}
