import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { musicasL } from '../../dados/bdLe';
import { musicasR } from '../../dados/bdRhafa';
import Card from '../../components/card';

export default function HomeScreen({ route, navigation }) {
  const { dono } = route.params;

  const musicas = [...musicasL, ...musicasR];
  const musicasFiltradas = musicas.filter(m => m.dono === dono);

  // Mapeamento de gradientes por playlist (dono)
  const gradientMap = {
    Rhafa: ['#c793f7', '#8b5cff', '#642cf0ff'],
    'Lê': ['#ff92b3', '#ff6a97', '#f03a71ff'],
  };

  const gradientColors = gradientMap[dono];
  const fallbackColor = '#d4f0f8';

  // Se houver gradiente definido para esse dono, renderiza LinearGradient
  if (gradientColors) {
    return (
      <LinearGradient colors={gradientColors} style={styles.background}>
        <View style={styles.view}>
          <Text style={styles.title}>Playlist da {dono}</Text>

          <FlatList
            data={musicasFiltradas}
            keyExtractor={item => item.codigo}
            renderItem={({ item }) => (
              <Card
                nome={item.nome}
                artista={item.artista}
                album={item.album}
                lancamento={item.lancamento}
                imagem={item.imagem}
                onPress={() => navigation.navigate('Details', { musica: item })}
              />
            )}
          />
        </View>
      </LinearGradient>
    );
  }

  // Fallback: cor sólida
  const bgColor = fallbackColor;

  return (
    <View style={[styles.view, { backgroundColor: bgColor }] }>
      <Text style={styles.title}>Playlist da {dono}</Text>

      <FlatList
        data={musicasFiltradas}
        keyExtractor={item => item.codigo}
        renderItem={({ item }) => (
          <Card
            nome={item.nome}
            artista={item.artista}
            album={item.album}
            lancamento={item.lancamento}
            imagem={item.imagem}
            onPress={() => navigation.navigate('Details', { musica: item })}
          />
        )}
      />
    </View>
  );
}



const styles = StyleSheet.create({
  view: {
    flex: 1,
    padding: 50,
    alignItems: 'center'
  },
  title: {
    fontSize: 24,
    fontFamily: 'FredokaOne_400Regular', // fonte 
    marginBottom: 30,
    color: '#000000ff',
    textAlign: 'center'
  },
  image: {
    width: 140,
    height: 140,
    borderRadius: 70,
    marginBottom: 10,
  },
  cardText: {
    fontSize: 18,
    fontFamily: 'FredokaOne_400Regular', // aplica a fonte também no texto dos cards
    textAlign: 'center',
    color: '#fff8ecff',
  },
  background: {
    flex: 1,
  },
});
