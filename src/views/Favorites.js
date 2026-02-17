import React, { useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { loadFavorites, removeFavorite, clearFavorites } from '../redux/favoritesSlice';
import { globalStyles } from '../styles/globalStyles';
import PlaceCard from '../components/PlaceCard';

const Favorites = ({ navigation }) => {
  const dispatch = useDispatch();
  const { favorites } = useSelector(state => state.favorites);

  useEffect(() => {
    dispatch(loadFavorites());
  }, []);

  return (
    <View style={globalStyles.container}>
      <Text style={globalStyles.title}>Mis Favoritos (máx 5)</Text>
      <FlatList
        data={favorites}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View>
            <PlaceCard
              place={item}
              onPress={() => navigation.navigate('Detail', { place: item })}
            />
            <TouchableOpacity style={globalStyles.button} onPress={() => dispatch(removeFavorite(item.id))}>
              <Text style={globalStyles.buttonText}>Remover</Text>
            </TouchableOpacity>
          </View>
        )}
      />
      <TouchableOpacity style={globalStyles.button} onPress={() => dispatch(clearFavorites())}>
        <Text style={globalStyles.buttonText}>Limpiar Todos</Text>
      </TouchableOpacity>
    </View>
  );
};

export default Favorites;