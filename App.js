import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Provider } from 'react-redux';
import { Platform } from 'react-native';
import { store } from './src/redux/store';
import Home from './src/views/Home';
import Detail from './src/views/Detail';
import Favorites from './src/views/Favorites';
import About from './src/views/About';

const Stack = createNativeStackNavigator();

const App = () => {
  console.log('App renderizada y de dispositivo:', Platform.OS);
  return (
    <Provider store={store}>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Home">
          <Stack.Screen name="Home" component={Home} options={{ title: 'Inicio' }} />
          <Stack.Screen name="Detail" component={Detail} options={{ title: 'Detalles' }} />
          <Stack.Screen name="Favorites" component={Favorites} options={{ title: 'Favoritos' }} />
          <Stack.Screen name="About" component={About} options={{ title: 'Acerca de' }} />
        </Stack.Navigator>
      </NavigationContainer>
    </Provider>
  ); 
};
export default App;