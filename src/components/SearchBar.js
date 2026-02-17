import React from 'react';
import { View, TextInput, Button, TouchableOpacity, Text } from 'react-native';
import { globalStyles } from '../styles/globalStyles';

const SearchBar = ({ value, onChange, onSearch }) => {
  return (
    <View>
      <TextInput
        style={globalStyles.input}
        value={value}
        onChangeText={onChange}
        placeholder="Buscar por nombre o keyword..."
      />
      <TouchableOpacity style={globalStyles.button} onPress={onSearch}>
        <Text style={globalStyles.buttonText}>Buscar</Text>
      </TouchableOpacity>
    </View>
  );
};

export default SearchBar;