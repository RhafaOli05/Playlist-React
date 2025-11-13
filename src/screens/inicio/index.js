import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet, Platform } from 'react-native';
import AppLoading from 'expo-app-loading';
import { useFonts, FredokaOne_400Regular } from '@expo-google-fonts/fredoka-one';

export default function WelcomeScreen({ navigation }) {
  const [isRhafaHovered, setRhafaHovered] = useState(false);
  const [isLeHovered, setLeHovered] = useState(false);

  // Carrega a fonte
  const [fontsLoaded] = useFonts({
    FredokaOne_400Regular,
  });

  if (!fontsLoaded) {
    return <AppLoading />;
  }

  return (
    <View style={styles.view}>
    <Text style={styles.title}>Escolha uma Playlist</Text>

      <View style={styles.cardsContainer}>

        {/* Card da Rhafa */}
        <TouchableOpacity
          style={[
            styles.cardR,
            isRhafaHovered && { transform: [{ scale: 1.05 }] }
          ]}
          onPress={() => navigation.navigate('Home', { dono: 'Rhafa' })}
          onMouseEnter={() => Platform.OS === 'web' && setRhafaHovered(true)}
          onMouseLeave={() => Platform.OS === 'web' && setRhafaHovered(false)}
        >
         <Text style={styles.cardText}>Playlist da Rhafa</Text>
        </TouchableOpacity>

        {/* Card da Lê */}
        <TouchableOpacity
          style={[
            styles.cardL,
            isLeHovered && { transform: [{ scale: 1.05 }] }
          ]}
          onPress={() => navigation.navigate('Home', { dono: 'Lê' })}
          onMouseEnter={() => Platform.OS === 'web' && setLeHovered(true)}
          onMouseLeave={() => Platform.OS === 'web' && setLeHovered(false)}
        >
          <Text style={styles.cardText}>Playlist da Lê</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  view: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000000ff',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontFamily: 'FredokaOne_400Regular',
    marginBottom: 80,
    color: '#fffffaff',
  },
  cardsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '50%',
  },
  cardL: {
    width: 300,
    height: 250,
    backgroundColor: '#ff6a97ff',
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
    // sombra 
    shadowColor: '#4b4a4aff',           // cor da sombra 
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.8,
    shadowRadius: 5,
    elevation: 25,                    // sombra forte
  },
    cardR: {
    width: 300,
    height: 250,
    backgroundColor: '#a749ffff',
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
    // sombra 
    shadowColor: '#4b4a4aff',           // cor da sombra 
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.8,
    shadowRadius: 5,
    elevation: 25,                    // sombra forte
  },
  image: {
    width: 140,
    height: 140,
    borderRadius: 70,
    marginBottom: 10,
  },
  cardText: {
    fontSize: 18,
    fontFamily: 'FredokaOne_400Regular',
    textAlign: 'center',
    color: '#000000ff',
  },
});
