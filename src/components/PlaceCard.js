import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { globalStyles } from '../styles/globalStyles';

const PlaceCard = ({ place, onPress }) => {
    console.log ('Renderizando PlaceCard para:', place.name); // Debugging log
  return (
    <TouchableOpacity style={globalStyles.card} onPress={onPress}>
      <Text style={globalStyles.cardTitle}>{place.name}</Text>
      <Text style={globalStyles.cardText}>{place.address || 'Sin dirección'}</Text>
      <Text style={globalStyles.cardText}>Categoría: {place.category}</Text>
    </TouchableOpacity>
  );
};

export default PlaceCard;