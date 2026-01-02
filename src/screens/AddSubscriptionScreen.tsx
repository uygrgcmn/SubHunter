// src/screens/AddSubscriptionScreen.tsx (GÜNCEL - HEM EKLE HEM DÜZENLE)
import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Alert, ScrollView } from 'react-native';
import { TextInput, Button, Text, SegmentedButtons } from 'react-native-paper';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { addSubscription, updateSubscription } from '../database/db';
import { RootStackParamList } from '../navigation/AppNavigator';
import { scheduleSubscriptionNotification } from '../utils/notifications';

// Route tipini tanımlıyoruz (Parametreleri yakalamak için)
type AddScreenRouteProp = RouteProp<RootStackParamList, 'AddSubscription'>;

export const AddSubscriptionScreen = () => {
  const navigation = useNavigation();
  const route = useRoute<AddScreenRouteProp>(); // Gelen parametreyi yakala
  
  // Düzenlenecek veri var mı? (Varsa 'editMode' true olur)
  const subscriptionToEdit = route.params?.subscriptionToEdit;
  const isEditMode = !!subscriptionToEdit;

  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [period, setPeriod] = useState('Monthly');
  const [loading, setLoading] = useState(false);

  // Sayfa açıldığında: Eğer düzenleme modundaysak, kutuları doldur
  useEffect(() => {
    if (subscriptionToEdit) {
      setName(subscriptionToEdit.name);
      setPrice(subscriptionToEdit.price.toString());
      setPeriod(subscriptionToEdit.period);
      navigation.setOptions({ title: 'Aboneliği Düzenle' }); // Başlığı değiştir
    }
  }, [subscriptionToEdit, navigation]);

  const handleSave = async () => {
    if (!name || !price) {
      Alert.alert('Hata', 'Lütfen isim ve fiyat alanlarını doldurun.');
      return;
    }

    setLoading(true);
    try {
     const subData = {
        name,
        price: parseFloat(price.replace(',', '.')),
        currency: 'TRY',
        // HATA BURADAYDI, ŞÖYLE DÜZELTİYORUZ:
        period: period as 'Monthly' | 'Yearly', 
        firstPaymentDate: new Date().toISOString().split('T')[0],
        category: 'General'
      };

      // --- TARİH HESAPLAMA MANTIĞI ---
      // Kullanıcının girdiği başlangıç tarihi
      let nextPaymentDate = new Date(); // Şimdilik bugünü baz alalım
      // Not: Gerçek bir uygulamada "Gelecek ilk ödeme tarihini" hesaplayan algoritma yazarız.
      // Şimdilik MVP için basitçe: "Seçilen tarihten 1 ay sonrası" diyelim.
      
      // Bildirimi gerçekten kur (Fonksiyonumuzu çağırıyoruz)
      // Test edebilmen için şimdilik bugüne +1 gün ekleyip kuralım ki test edebilelim.
      const demoDate = new Date();
      demoDate.setDate(demoDate.getDate() + 2); // 2 gün sonrası (Bildirim 1 gün önce yani yarın gelecek)
      
      await scheduleSubscriptionNotification(name, demoDate);

      if (isEditMode && subscriptionToEdit.id) {
        // --- GÜNCELLEME İŞLEMİ ---
        // Eski ID'yi ve yeni verileri birleştirip gönderiyoruz
        await updateSubscription({ ...subData, id: subscriptionToEdit.id, category: 'General' } as any);
        Alert.alert('Güncellendi', 'Abonelik bilgileri güncellendi.');
      } else {
        // --- YENİ EKLEME İŞLEMİ ---
        await addSubscription(subData);
        Alert.alert('Başarılı', 'Abonelik başarıyla kaydedildi!');
      }
      
      navigation.goBack();
    } catch (error) {
      Alert.alert('Hata', 'İşlem sırasında bir hata oluştu.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text variant="headlineMedium" style={styles.title}>
        {isEditMode ? 'Aboneliği Düzenle' : 'Yeni Abonelik'}
      </Text>

      <TextInput
        label="Abonelik Adı"
        value={name}
        onChangeText={setName}
        mode="outlined"
        style={styles.input}
      />

      <TextInput
        label="Fiyat"
        value={price}
        onChangeText={setPrice}
        keyboardType="numeric"
        mode="outlined"
        right={<TextInput.Affix text="TL" />}
        style={styles.input}
      />

      <Text variant="titleMedium" style={styles.label}>Ödeme Periyodu</Text>
      <SegmentedButtons
        value={period}
        onValueChange={setPeriod}
        buttons={[
          { value: 'Monthly', label: 'Aylık' },
          { value: 'Yearly', label: 'Yıllık' },
        ]}
        style={styles.input}
      />

      <Button 
        mode="contained" 
        onPress={handleSave} 
        loading={loading}
        style={styles.button}
      >
        {isEditMode ? 'Güncelle' : 'Kaydet'}
      </Button>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { padding: 20, flexGrow: 1, backgroundColor: '#fff' },
  title: { marginBottom: 20, textAlign: 'center', fontWeight: 'bold', color: '#6200ee' },
  input: { marginBottom: 15 },
  label: { marginBottom: 10, marginTop: 5 },
  button: { marginTop: 10, paddingVertical: 5 }
});