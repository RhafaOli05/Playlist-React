import React, { useRef } from 'react';
import { View, Text, Image, StyleSheet, Dimensions, Animated, Pressable, Platform } from 'react-native';

// Pega a largura da tela
const screenWidth = Dimensions.get('window').width;

export default function Card({ nome, artista, album, lancamento, imagem, onPress }) {
  // Usamos Animated.Value para controlar a escala
  const scale = useRef(new Animated.Value(1)).current;

  const animateTo = (toValue) => {
    Animated.spring(scale, {
      toValue,
      useNativeDriver: true,
      friction: 7,
      tension: 120,
    }).start();
  };

  return (
    <Pressable
      onPress={onPress}
      // onHoverIn / onHoverOut funciona no web (react-native-web) e em plataformas que suportam hover
      onHoverIn={() => animateTo(1.03)}
      onHoverOut={() => animateTo(1)}
      // Fallback para toque (mobile): anima ao pressionar
      onPressIn={() => animateTo(1.03)}
      onPressOut={() => animateTo(1)}
      style={{ alignItems: 'center' }}
    >
      <Animated.View style={[styles.cardContainer, { transform: [{ scale }] }]}> 
        <Image source={imagem} style={styles.image} />
        <View style={styles.textContainer}>
          <Text style={styles.name}>{nome}</Text>
          <Text style={styles.artista}>Artista: {artista}</Text>
          <Text style={styles.album}>Álbum: {album}</Text>
          <Text style={styles.lancamento}>Lançamento: {lancamento}</Text>
        </View>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  cardContainer: { 
    flexDirection: 'row', 
    marginBottom: 15, 
    backgroundColor: '#000000ff', 
    borderRadius: 15, 
    padding: 20, 
  // Pega a largura da tela
    width: screenWidth * 0.6,
    alignItems: 'center',
    color: '#fff8ecff',

    // sombra 
    shadowColor: '#393657ff',   
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.8,         // intensidade da sombra
    shadowRadius: 5,           // espalhamento
    elevation: 15,       
  },
  image: { 
    width: 80, 
    height: 80, 
    borderRadius: 10 
  },

  textContainer: { 
    flex: 1, 
    marginLeft: 10 
  },

  name: { 
    fontSize: 16, 
    fontWeight: 'bold', 
    color: '#fff8ecff', 
    fontFamily: 'Poppins_400Regular' 
  },
  artista: { 
    fontSize: 14, 
    color: '#fff8ecff', 
    fontFamily: 'Poppins_400Regular' 
  },
  album: { 
    fontSize: 14, 
    color: '#fff8ecff', 
    fontFamily: 'Poppins_400Regular' 
  },
  lancamento: { 
    fontSize: 12, 
    color: '#fff8ecff', 
    fontFamily: 'Poppins_400Regular' 
  },
});
