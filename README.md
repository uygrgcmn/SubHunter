# 📱 SubHunter - Abonelik Takip Uygulaması

![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-07405E?style=for-the-badge&logo=sqlite&logoColor=white)

**SubHunter**, modern dünyada kontrolden çıkan aylık abonelikleri (Netflix, Spotify, Gym vb.) tek bir yerden yönetmenizi sağlayan, harcamalarınızı analiz eden ve ödeme günlerini hatırlatan bir mobil uygulamadır.

## 🚀 Özellikler

- **📊 Maliyet Panosu (Dashboard):** Aylık ve yıllık toplam sabit giderlerinizi anlık hesaplar ve gösterir.
- **🔔 Akıllı Bildirimler:** Ödeme gününden 1 gün önce (veya belirlenen tarihte) yerel bildirim göndererek gecikme faizi ödemenizi engeller.
- **💾 Yerel Veritabanı:** `Expo SQLite` kullanılarak tüm veriler cihazda güvenli bir şekilde saklanır. İnternet bağlantısı gerektirmez.
- **🎨 Otomatik Marka Algılama:** Girilen servis ismine (örn: "Spotify") göre otomatik logo ve tema rengi belirler.
- **✏️ Tam Kontrol (CRUD):** Abonelikler eklenebilir, düzenlenebilir ve silinebilir.
- **📱 Clean UI:** `React Native Paper` ile materyal tasarıma uygun, kullanıcı dostu arayüz.

## 🛠 Kullanılan Teknolojiler (Tech Stack)

Bu proje **Clean Architecture** prensiplerine sadık kalınarak geliştirilmiştir.

* **Framework:** React Native (Expo SDK)
* **Dil:** TypeScript (Tip güvenliği için)
* **Veritabanı:** expo-sqlite (Yerel depolama)
* **Navigasyon:** React Navigation (Native Stack)
* **UI Kütüphanesi:** React Native Paper
* **Bildirimler:** Expo Notifications
* **Build Aracı:** EAS (Expo Application Services)

## 📸 Ekran Görüntüleri

| Ana Sayfa | Ekleme & Düzenleme |
|-----------|--------------------|
| <img src="https://via.placeholder.com/300x600?text=Ana+Sayfa" width="250"> | <img src="https://via.placeholder.com/300x600?text=Ekleme+Ekrani" width="250"> |

## ⚙️ Kurulum ve Çalıştırma

Projeyi yerel ortamınızda çalıştırmak için aşağıdaki adımları izleyin:

1.  **Projeyi Klonlayın:**
    ```bash
    git clone [https://github.com/KULLANICI_ADIN/SubHunter.git](https://github.com/KULLANICI_ADIN/SubHunter.git)
    cd SubHunter
    ```

2.  **Bağımlılıkları Yükleyin:**
    ```bash
    npm install
    ```

3.  **Uygulamayı Başlatın:**
    ```bash
    npx expo start
    ```

4.  **Test Edin:**
    * Açılan QR kodu telefonunuzdaki **Expo Go** uygulaması ile okutun.
    * Veya `a` tuşuna basarak Android Emülatörde çalıştırın.

## 📂 Proje Mimarisi

```text
src/
├── components/      # Tekrar kullanılabilir UI parçaları (Kartlar, Butonlar)
├── screens/         # Uygulama sayfaları (Home, AddSubscription)
├── database/        # SQLite bağlantısı ve SQL sorguları
├── models/          # TypeScript veri tipleri (Interfaces)
├── navigation/      # Sayfa yönlendirme ayarları
├── utils/           # Yardımcı fonksiyonlar (Bildirim, Marka Algılama)
└── theme/           # Renk ve tema ayarları
