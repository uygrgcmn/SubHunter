// App.tsx
import React, { useEffect, useState } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider as PaperProvider, ActivityIndicator } from 'react-native-paper';
import { View, Text, StyleSheet } from 'react-native';
import { initDatabase } from './src/database/db'; // Yazdığımız fonksiyonu çağırdık
import { AddSubscriptionScreen } from './src/screens/AddSubscriptionScreen';
import { HomeScreen } from './src/screens/HomeScreen';
import { AppNavigator } from './src/navigation/AppNavigator';
import { registerForPushNotificationsAsync } from './src/utils/notifications'; // YENİ IMPORT
export default function App() {
  const [isDbReady, setIsDbReady] = useState(false); // Veritabanı hazır mı kontrolü

  useEffect(() => {
    // Uygulama açılınca tabloyu oluştur
    initDatabase()
      .then(() => {
        console.log('Veritabanı başlatıldı.');
        setIsDbReady(true); // Yükleme bitti
      })
      .catch((err) => {
        console.error('Veritabanı başlatılamadı:', err);
        
      });

      registerForPushNotificationsAsync();
      
  }, []);

  // Veritabanı hazır olana kadar yükleniyor sembolü (Spinner) göster
  if (!isDbReady) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#6200ee" />
        <Text style={{ marginTop: 10 }}>SubHunter Hazırlanıyor...</Text>
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <PaperProvider>
        {/* Sayfaları Navigator yönetiyor */}
        <AppNavigator />
      </PaperProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'green',
    marginBottom: 10
  }
});