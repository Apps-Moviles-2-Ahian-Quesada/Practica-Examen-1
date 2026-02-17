import React from 'react';
import { View, Text, TouchableOpacity, Linking } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { addFavorite, removeFavorite } from '../redux/favoritesSlice';
import { globalStyles } from '../styles/globalStyles';

const Detail = ({ route }) => {
  const { place } = route.params;
  const dispatch = useDispatch();
  const favorites = useSelector(state => state.favorites.favorites);
  const isFavorite = favorites.some(p => p.id === place.id);

  const toggleFavorite = () => {
    if (isFavorite) {
      dispatch(removeFavorite(place.id));
    } else {
      dispatch(addFavorite(place));
    }
  };

  const openWebsite = async () => {
    // Si la API da website, úsalo; sino, un genérico o details
    const url = place.details || 'https://www.google.com/search?q=' + encodeURIComponent(place.name);
    await Linking.openURL(url);
  };

  return (
    <View style={globalStyles.container}>
      <Text style={globalStyles.title}>{place.name}</Text>
      <Text style={globalStyles.cardText}>Descripción: {place.address || 'Sin descripción detallada'}</Text>
      <Text style={globalStyles.cardText}>Dirección: {place.address}</Text>
      <Text style={globalStyles.cardText}>Categoría: {place.category}</Text>
      <Text style={globalStyles.cardText}>Otros: Lat {place.lat}, Lng {place.lng}</Text>
      {/* Agrega 2 más que consideres: ej. teléfono (si API lo da), email (falso) */}
      <Text style={globalStyles.cardText}>Teléfono: No disponible</Text>
      <Text style={globalStyles.cardText}>Email: info@{place.name.toLowerCase().replace(/\s/g, '')}.com</Text>
      <TouchableOpacity style={globalStyles.button} onPress={openWebsite}>
        <Text style={globalStyles.buttonText}>Abrir Sitio Web</Text>
      </TouchableOpacity>
      <TouchableOpacity style={globalStyles.button} onPress={toggleFavorite}>
        <Text style={globalStyles.buttonText}>{isFavorite ? 'Quitar de Favoritos' : 'Agregar a Favoritos'}</Text>
      </TouchableOpacity>
    </View>
  );
};

export default Detail;