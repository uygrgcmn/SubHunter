// src/navigation/AppNavigator.tsx
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Subscription } from '../models/Subscription';
// Sayfalarımızı import ediyoruz
import { HomeScreen } from '../screens/HomeScreen';
import { AddSubscriptionScreen } from '../screens/AddSubscriptionScreen';

// 1. TypeScript için sayfa listesi tanımı
// Hangi sayfa hangi parametreyi alıyor? (Şimdilik parametre yok, o yüzden undefined)
export type RootStackParamList = {
  Home: undefined;
  // AddSubscription artık isteğe bağlı (undefined olabilir) bir 'subscription' verisi alabilir
  AddSubscription: { subscriptionToEdit?: Subscription } | undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator 
        initialRouteName="Home"
        screenOptions={{
          headerStyle: { backgroundColor: '#6200ee' }, // Üst bar rengi
          headerTintColor: '#fff', // Üst bar yazı rengi
          headerTitleStyle: { fontWeight: 'bold' },
        }}
      >
        <Stack.Screen 
          name="Home" 
          component={HomeScreen} 
          options={{ title: 'Aboneliklerim' }} 
        />
        <Stack.Screen 
          name="AddSubscription" 
          component={AddSubscriptionScreen} 
          options={{ title: 'Yeni Ekle' }} 
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};