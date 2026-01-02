// src/utils/notifications.ts
import * as Notifications from 'expo-notifications';
import { Alert, Platform } from 'react-native';

// 1. Bildirim Ayarları (GÜNCELLENDİ)
// TypeScript artık shouldShowBanner ve shouldShowList özelliklerini de zorunlu tutuyor.
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true, // Yeni Zorunlu Alan
    shouldShowList: true,   // Yeni Zorunlu Alan
  }),
});

// 2. İzin İsteme Fonksiyonu
export async function registerForPushNotificationsAsync() {
  let token;
  
  const { status: existingStatus } = await Notifications.getPermissionsAsync();
  let finalStatus = existingStatus;

  // Eğer izin verilmemişse, izin iste
  if (existingStatus !== 'granted') {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }

  if (finalStatus !== 'granted') {
    Alert.alert('Hata', 'Bildirim izni verilmediği için hatırlatma yapamayacağız!');
    return;
  }
  
  console.log('✅ Bildirim izni alındı.');
}

// 3. Bildirim Zamanlama Fonksiyonu
export async function scheduleSubscriptionNotification(title: string, paymentDate: Date) {
  // Bildirimi ödeme gününden 1 gün öncesine ayarla
  const triggerDate = new Date(paymentDate);
  triggerDate.setDate(paymentDate.getDate() - 1); // 1 gün geri git
  
  // Eğer tarih geçmişte kaldıysa bildirim kurma
  if (triggerDate.getTime() < Date.now()) {
    console.log('Tarih geçmişte kaldığı için bildirim kurulmadı.');
    return;
  }

  // Bildirimi Kur (GÜNCELLENDİ)
  await Notifications.scheduleNotificationAsync({
    content: {
      title: "Ödeme Hatırlatıcı 💸",
      body: `Yarın ${title} ödemen var! Unutma.`,
      sound: true,
    },
    trigger: {
      // TypeScript artık burada açıkça "Bu bir DATE tetikleyicisidir" dememizi istiyor
      type: Notifications.SchedulableTriggerInputTypes.DATE,
      date: triggerDate, 
    },
  });
  
  console.log(`⏰ Bildirim kuruldu: ${title} için ${triggerDate.toLocaleDateString()}`);
}

// 4. Test İçin: 5 saniye sonraya bildirim kurma
export async function sendTestNotification() {
  await Notifications.scheduleNotificationAsync({
    content: {
      title: "Deneme Bildirimi 🚀",
      body: "Bu bildirim 5 saniye sonra geldi!",
      sound: true,
    },
    trigger: {
      // TypeScript artık burada açıkça "Bu bir ZAMAN ARALIĞI tetikleyicisidir" dememizi istiyor
      type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
      seconds: 5,
      repeats: false,
    },
  });
}