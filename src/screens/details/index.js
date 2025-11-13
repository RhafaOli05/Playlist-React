import React, { useState, useEffect } from 'react';
import { View, Text, Image, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import Slider from '@react-native-community/slider'; // import correto do slider
import { Audio } from 'expo-av';
import { Ionicons } from '@expo/vector-icons'; // ícones de play/pause

export default function DetailsScreen({ route }) {
  const { musica } = route.params;
  // obtém dono da música (passado via musica.dono ou por params)
  const dono = musica?.dono || route.params?.dono;
  const [sound, setSound] = useState(null); // guarda o som carregado
  const [isPlaying, setIsPlaying] = useState(false); // controla se está tocando
  const [position, setPosition] = useState(0); // posição atual da música
  const [duration, setDuration] = useState(0); // duração total da música

  const bgColor = dono === 'Rhafa'
    ? '#c793f7ff'
    : dono === 'Lê'
    ? '#ff92b3ff'
    : '#ffffff';

  // Função pra tocar ou pausar a música
  const togglePlayPause = async () => {
    if (!sound) return;
    if (isPlaying) {
      await sound.pauseAsync();
      setIsPlaying(false);
    } else {
      await sound.playAsync();
      setIsPlaying(true);
    }
  };

  // Carrega o som quando o componente monta
  useEffect(() => {
    let soundObj;
    async function loadSound() {
      const { sound } = await Audio.Sound.createAsync(musica.audio);
      soundObj = sound;
      setSound(sound);

      // Atualiza posição e duração em tempo real
      sound.setOnPlaybackStatusUpdate(status => {
        if (status.isLoaded) {
          setPosition(status.positionMillis);
          setDuration(status.durationMillis);
          setIsPlaying(status.isPlaying);
        }
      });
    }

    loadSound();

    // descarrega o som ao sair da tela
    return () => {
      if (soundObj) soundObj.unloadAsync();
    };
  }, []);

  // Muda o tempo da música quando o usuário arrasta o slider
  const handleSeek = async value => {
    if (sound) {
      const seekPosition = value * duration;
      await sound.setPositionAsync(seekPosition);
    }
  };

  // Formata o tempo (minutos:segundos)
  const formatTime = millis => {
    const totalSeconds = millis / 1000;
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = Math.floor(totalSeconds % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: bgColor }} contentContainerStyle={styles.container}>
      {/* imagem do álbum */}
      <Image source={musica.imagem} style={styles.image} />

      {/* informações da música */}
      <Text style={styles.name}>{musica.nome}</Text>
      <Text style={styles.artista}>{musica.artista}</Text>
      <Text style={styles.album}>{musica.album}</Text>

      {/* controle do player */}
      <View style={styles.playerContainer}>
        <View style={styles.controls}>
          {/* botão play/pause */}
          <TouchableOpacity onPress={togglePlayPause}>
            <Ionicons name={isPlaying ? 'pause' : 'play'} size={36} color="#000000ff" />
          </TouchableOpacity>

          {/* tempo atual e total */}
          <Text style={styles.timeText}>
            {formatTime(position)} / {formatTime(duration)}
          </Text>
        </View>

        {/* barra de progresso */}
        <Slider
          style={styles.slider}
          value={duration ? position / duration : 0}
          onSlidingComplete={handleSeek}
          minimumTrackTintColor="rgba(0, 0, 0, 1)"
          maximumTrackTintColor="#82a1adff"
          thumbTintColor="#000000ff"
        />
      </View>

      {/* letra da música */}
      <Text style={styles.letra}>{musica.letra}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, alignItems: 'center', padding: 20 },
  image: { width: 200, height: 200, borderRadius: 10, marginBottom: 15 },
  name: { fontSize: 22, fontWeight: 'bold' },
  artista: { fontSize: 18 },
  album: { fontSize: 16, marginBottom: 15 },
  playerContainer: {
    width: '90%',
    alignItems: 'center',
    marginBottom: 20,
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '80%',
  },
  slider: {
    width: '80%',
    height: 40,
  },
  timeText: {
    fontSize: 14,
  },
  letra: { fontSize: 14, textAlign: 'center' },
});
