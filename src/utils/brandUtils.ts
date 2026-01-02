// src/utils/brandUtils.ts
import { ImageSourcePropType } from 'react-native';

// Logoları burada tanımlıyoruz (require ile içeri alıyoruz)
// NOT: Eğer resimleri henüz indirmediysen bu satırlar hata verebilir.
// Resimler yoksa şimdilik bu satırları yorum satırı yapabilirsin.
const LOGOS: { [key: string]: ImageSourcePropType } = {
  spotify: require('../assets/spotify.png'),
  netflix: require('../assets/netflix.png'),
  youtube: require('../assets/youtube.png'),
  amazon: require('../assets/amazon.png'),
  disney: require('../assets/disney.png'),
  // Buraya istediğin kadar ekleyebilirsin: amazon, disney vs.
};

// Marka renklerini de tanımlayalım (Logosu olmayanlar için şık durur)
const COLORS: { [key: string]: string } = {
  spotify: '#1DB954',
  netflix: '#E50914',
  youtube: '#FF0000',
  amazon: '#FF9900',
  default: '#6200ee'
};

export const getBrandInfo = (name: string) => {
  // Girilen ismi küçült ve boşlukları sil (Örn: "Spotify Premium" -> "spotifypremium")
  // Böylece kullanıcı "Spotify" da yazsa "spotify" da yazsa yakalarız.
  const formattedName = name.toLowerCase().replace(/\s/g, '');

  // İsmin içinde 'spotify' geçiyor mu diye kontrol et
  // (Kullanıcı "Spotify Müzik" yazsa bile logosu gelsin diye 'includes' kullanıyoruz)
  let logo = null;
  let color = COLORS.default;

  if (formattedName.includes('spotify')) {
    logo = LOGOS.spotify;
    color = COLORS.spotify;
  } else if (formattedName.includes('netflix')) {
    logo = LOGOS.netflix;
    color = COLORS.netflix;
  } else if (formattedName.includes('youtube')) {
    logo = LOGOS.youtube;
    color = COLORS.youtube;
  }

  return { logo, color };
};