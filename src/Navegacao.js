import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import WelcomeScreen from './screens/inicio';
import HomeScreen from './screens/home';
import DetailsScreen from './screens/details';

const Stack = createNativeStackNavigator();

export default function Navegacao() {
  return (
    <Stack.Navigator
      initialRouteName="Welcome"
      screenOptions={{
        headerStyle: {
          backgroundColor: '#000000ff', // mesma cor do fundo
          shadowColor: '#000',        // cor da sombra
          shadowOpacity: 0.2,
          shadowRadius: 4,
          elevation: 4,               // sombra 
          borderBottomWidth: 1,       // borda sutil 
          borderBottomColor: '#000000ff', 
        },
        headerTitleStyle: {
          fontFamily: 'FredokaOne_400Regular',
          fontSize: 20,
          color: '#fff8ecff', // mesma cor dos textos
        },
        headerTintColor: '#fff8ecff', // cor dos ícones 
      }}
    >
      <Stack.Screen
        name="Welcome"
        component={WelcomeScreen}
        options={{ title: '' }}
      />
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={({ route }) => ({
          // Usa o param 'dono' passado ao navegar (ex: { dono: 'Rhafa' })
          title: route?.params?.dono ? `Playlist - ${route.params.dono}` : 'Playlist',
        })}
      />
      <Stack.Screen
        name="Details"
        component={DetailsScreen}
        options={({ route }) => ({
          // Se a rota recebeu { musica }, exibe o nome da música no título
          title: route?.params?.musica?.nome ?? 'Detalhes',
        })}
      />
    </Stack.Navigator>
  );
}
