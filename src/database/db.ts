// src/database/db.ts
import * as SQLite from 'expo-sqlite';
import { Subscription } from '../models/Subscription';

// Veritabanı adı
const DB_NAME = 'subhunter.db';

// 1. Tabloyu başlatan fonksiyon (Modern Versiyon)
export const initDatabase = async () => {
  try {
    // Veritabanını asenkron olarak açıyoruz
    const db = await SQLite.openDatabaseAsync(DB_NAME);

    // Tablo oluşturma sorgusu (execAsync kullanıyoruz)
    // NOT: Artık 'transaction' karmaşasına gerek yok, execAsync otomatik halleder.
    await db.execAsync(`
      PRAGMA journal_mode = WAL;
      CREATE TABLE IF NOT EXISTS subscriptions (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        price REAL NOT NULL,
        currency TEXT NOT NULL,
        period TEXT NOT NULL,
        firstPaymentDate TEXT NOT NULL,
        category TEXT NOT NULL,
        isActive INTEGER DEFAULT 1
      );
    `);

    console.log('✅ Tablo hazır (Modern SQLite)');
  } catch (error) {
    console.error('❌ Tablo oluşturma hatası:', error);
    throw error; // Hatayı yukarı fırlat ki App.tsx yakalasın
  }
};

// 2. Diğer sayfalarda kullanmak için veritabanı bağlantısını veren yardımcı fonksiyon
export const getDBConnection = async () => {
  const db = await SQLite.openDatabaseAsync(DB_NAME);
  return db;

  
};

// Yeni abonelik ekleme fonksiyonu
export const addSubscription = async (sub: Omit<Subscription, 'id'>) => {
  try {
    const db = await getDBConnection();
    
    // runAsync: Veri ekleme, silme, güncelleme işlemleri için kullanılır.
    const result = await db.runAsync(
      `INSERT INTO subscriptions (name, price, currency, period, firstPaymentDate, category) VALUES (?, ?, ?, ?, ?, ?)`,
      [sub.name, sub.price, sub.currency, sub.period, sub.firstPaymentDate, sub.category]
    );

    console.log('✅ Kayıt eklendi, ID:', result.lastInsertRowId);
    return result.lastInsertRowId; // Eklenen kaydın ID'sini döner
  } catch (error) {
    console.error('❌ Ekleme hatası:', error);
    throw error;
  }
};

export const getSubscriptions = async (): Promise<Subscription[]> => {
  try {
    const db = await getDBConnection();
    // getAllAsync: Tüm satırları çeker
    // <Subscription>: TypeScript'e "dönecek veriler bu tiptedir" diyoruz.
    const allRows = await db.getAllAsync<Subscription>('SELECT * FROM subscriptions ORDER BY id DESC');
    
    return allRows;
  } catch (error) {
    console.error('❌ Veri çekme hatası:', error);
    return []; // Hata olursa boş dizi dön ki uygulama çökmesin
  }
};
export const deleteSubscription = async (id: number) => {
  try {
    const db = await getDBConnection();
    await db.runAsync('DELETE FROM subscriptions WHERE id = ?', [id]);
    console.log(`✅ ID: ${id} silindi.`);
  } catch (error) {
    console.error('❌ Silme hatası:', error);
    throw error;
  }
};
export const updateSubscription = async (sub: Subscription) => {
  try {
    const db = await getDBConnection();
    // ID'ye göre diğer alanları güncelliyoruz
    await db.runAsync(
      `UPDATE subscriptions SET name = ?, price = ?, currency = ?, period = ?, category = ? WHERE id = ?`,
      [sub.name, sub.price, sub.currency, sub.period, sub.category, sub.id!]
    );
    console.log(`✅ ID: ${sub.id} güncellendi.`);
  } catch (error) {
    console.error('❌ Güncelleme hatası:', error);
    throw error;
  }
};
