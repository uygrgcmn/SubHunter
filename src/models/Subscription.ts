export interface Subscription {
  id?: number;             // Yeni kayıt eklerken id yok, veritabanı verecek (o yüzden '?')
  name: string;            // Örn: Netflix
  price: number;           // Örn: 149.99
  currency: string;        // Örn: TRY, USD
  period: 'Monthly' | 'Yearly'; // Sadece bu iki değerden biri olabilir
  firstPaymentDate: string;// Tarihleri ISO string (YYYY-AA-GG) olarak tutacağız
  category: string;        // Örn: Eğlence
}