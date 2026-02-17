import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, ActivityIndicator, Button, TouchableOpacity, ScrollView } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { setPlaces, setLoading, setError, setSearchQuery, setSelectedLocations } from '../redux/placesSlice';
import { fetchPlaces } from '../services/api';
import { globalStyles } from '../styles/globalStyles';
import PlaceCard from '../components/PlaceCard';
import SearchBar from '../components/SearchBar';

const Home = ({ navigation }) => {
  const dispatch = useDispatch();
  const { places, loading, error, searchQuery, selectedLocations, availableLocations } = useSelector(state => state.places);

  const loadPlaces = async (query = '', locations = selectedLocations) => {
    dispatch(setLoading(true));
    const data = await fetchPlaces(query, locations, 'attraction', 100);
    dispatch(setPlaces(data));
    if (data.length === 0) dispatch(setError('No se encontraron lugares'));
  };

  useEffect(() => {
    loadPlaces('', selectedLocations);
  }, []);

  const handleSearch = () => {
    loadPlaces(searchQuery, selectedLocations);
  };

  const toggleLocation = (location) => {
    const updated = selectedLocations.includes(location)
      ? selectedLocations.filter(l => l !== location)
      : [...selectedLocations, location];
    
    if (updated.length > 0) {
      dispatch(setSelectedLocations(updated));
      loadPlaces(searchQuery, updated);
    }
  };

  return (
    <View style={globalStyles.container}>
      <Text style={globalStyles.title}>Lugares Turísticos</Text>
      
      {/* Filtrador de ciudades */}
      <Text style={{ ...globalStyles.cardText, marginVertical: 10, fontWeight: 'bold' }}>Selecciona ciudades:</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 10, flexGrow: 0 }}>
        {availableLocations.map((location, index) => (
          <TouchableOpacity
            key={`${location}-${index}`}
            onPress={() => toggleLocation(location)}
            style={{
              paddingHorizontal: 12,
              paddingVertical: 6,
              marginRight: 8,
              borderRadius: 20,
              backgroundColor: selectedLocations.includes(location) ? '#355DA8' : '#E0E0E0',
              borderWidth: 1,
              borderColor: '#355DA8',
              justifyContent: 'center',
            }}
          >
            <Text style={{ color: selectedLocations.includes(location) ? '#FFF' : '#000', fontSize: 14 }}>
              {location}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <SearchBar
        value={searchQuery}
        onChange={(text) => dispatch(setSearchQuery(text))}
        onSearch={handleSearch}
      />
      
      <Text style={{ ...globalStyles.cardText, marginVertical: 5 }}>Total: {places.length} lugares</Text>
      
      {loading ? (
        <ActivityIndicator size="large" color="#355DA8" />
      ) : error ? (
        <Text style={globalStyles.errorText}>{error}</Text>
      ) : (
        <FlatList
          data={places}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <PlaceCard
              place={item}
              onPress={() => navigation.navigate('Detail', { place: item })}
            />
          )}
        />
      )}
      <TouchableOpacity style={globalStyles.button} onPress={() => navigation.navigate('Favorites')}>
        <Text style={globalStyles.buttonText}>Ver Favoritos</Text>
      </TouchableOpacity>
      <TouchableOpacity style={globalStyles.button} onPress={() => navigation.navigate('About')}>
        <Text style={globalStyles.buttonText}>Acerca de</Text>
      </TouchableOpacity>
    </View>
  );
};

export default Home;