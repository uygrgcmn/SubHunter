// src/screens/HomeScreen.tsx (FİNAL TEMİZ VERSİYON)
import React, { useState, useCallback, useMemo } from 'react';
import { View, FlatList, StyleSheet, Alert } from 'react-native';
import { Text, FAB } from 'react-native-paper';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import { getSubscriptions, deleteSubscription } from '../database/db';
import { Subscription } from '../models/Subscription';
import { SubscriptionItem } from '../components/SubscriptionItem';

type HomeScreenProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;

export const HomeScreen = () => {
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
  const navigation = useNavigation<HomeScreenProp>();

  const loadData = async () => {
    const data = await getSubscriptions();
    setSubscriptions(data);
  };

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  const handleDelete = (id: number) => {
    Alert.alert(
      "Siliniyor",
      "Bu aboneliği silmek istediğine emin misin?",
      [
        { text: "Vazgeç", style: "cancel" },
        { 
          text: "Sil", 
          style: 'destructive',
          onPress: async () => {
            await deleteSubscription(id);
            loadData();
          }
        }
      ]
    );
  };

  // Düzenleme sayfasına yönlendiren fonksiyon
  const handleEdit = (item: Subscription) => {
    navigation.navigate('AddSubscription', { subscriptionToEdit: item });
  };

  const totalMonthlyCost = useMemo(() => {
    return subscriptions.reduce((total, item) => {
      let monthlyPrice = item.price;
      if (item.period === 'Yearly') {
        monthlyPrice = item.price / 12;
      }
      return total + monthlyPrice;
    }, 0);
  }, [subscriptions]);

  return (
    <View style={styles.container}>
      {/* ÜST PANEL (DASHBOARD) */}
      <View style={styles.dashboard}>
        <Text style={styles.dashboardTitle}>Aylık Toplam Gider</Text>
        <Text style={styles.totalAmount}>
          {totalMonthlyCost.toFixed(2)} ₺
        </Text>
        <Text style={styles.subText}>{subscriptions.length} Aktif Abonelik</Text>
      </View>

      {/* LİSTE (Test butonu kaldırıldı) */}
      <FlatList
        data={subscriptions}
        keyExtractor={(item) => item.id?.toString() || Math.random().toString()}
        renderItem={({ item }) => (
          <SubscriptionItem 
            item={item} 
            onDelete={handleDelete} 
            onPress={handleEdit}
          />
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Henüz hiç abonelik yok.</Text>
        }
        contentContainerStyle={{ paddingBottom: 100 }}
      />

      <FAB
        icon="plus"
        style={styles.fab}
        onPress={() => navigation.navigate('AddSubscription')}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  dashboard: {
    backgroundColor: '#6200ee',
    padding: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    alignItems: 'center',
    marginBottom: 10,
    elevation: 4
  },
  dashboardTitle: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 14,
    fontWeight: 'bold',
    textTransform: 'uppercase'
  },
  totalAmount: {
    color: '#fff',
    fontSize: 36,
    fontWeight: 'bold',
    marginVertical: 5
  },
  subText: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 12
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 50,
    color: '#888',
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
    backgroundColor: '#6200ee',
  },
});