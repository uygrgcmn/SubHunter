// src/components/SubscriptionItem.tsx (GÜNCELLENMİŞ VERSİYON)
import React from 'react';
import { StyleSheet, View, Image } from 'react-native'; // Image import et
import { Card, Avatar, Text, IconButton } from 'react-native-paper';
import { Subscription } from '../models/Subscription';
import { getBrandInfo } from '../utils/brandUtils'; // Yardımcıyı çağır

interface Props {
  item: Subscription;
  onDelete: (id: number) => void;
  onPress: (item: Subscription) => void;
}

export const SubscriptionItem = ({ item, onDelete, onPress }: Props) => {
  // Yardımcı fonksiyondan logo ve renk bilgisini al
  const { logo, color } = getBrandInfo(item.name);

  return (
    <Card style={styles.card} onPress={() => onPress(item)}>
      <Card.Title
        title={item.name}
        titleStyle={{ fontWeight: 'bold' }}
        subtitle={`${item.period === 'Monthly' ? 'Aylık' : 'Yıllık'} • ${item.category}`}
        
        // SOL TARAFI (ICON) AYARLIYORUZ
        left={(props) => (
          logo ? (
            // Eğer logo varsa RESİM göster
            <View style={styles.logoContainer}>
              <Image source={logo} style={styles.logo} resizeMode="contain" />
            </View>
          ) : (
            // Logo yoksa Baş Harfi göster (Ama marka rengiyle!)
            <Avatar.Text 
              {...props} 
              label={item.name.substring(0, 1).toUpperCase()} 
              style={{ backgroundColor: color }} // Markanın rengini kullandık
              color="#fff"
            />
          )
        )}
        
        right={(props) => (
          <View style={styles.rightContainer}>
            <Text style={styles.price}>{item.price} ₺</Text>
            <IconButton
              {...props}
              icon="delete"
              iconColor="#ff5252"
              onPress={() => item.id && onDelete(item.id)}
            />
          </View>
        )}
      />
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    marginVertical: 8,
    marginHorizontal: 16,
    elevation: 2,
    backgroundColor: 'white',
    borderRadius: 12 // Kartları biraz yuvarlatalım, daha modern durur
  },
  rightContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 8
  },
  price: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginRight: 4
  },
  // Yeni Logo Stilleri
  logoContainer: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: 40,
    height: 40,
  }
});