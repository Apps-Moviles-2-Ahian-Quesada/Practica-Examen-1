import React from 'react';
import { View, Text } from 'react-native';
import { globalStyles } from '../styles/globalStyles';

const About = () => {
  return (
    <View style={globalStyles.container}>
      <Text style={globalStyles.title}>Acerca de la App</Text>
      <Text style={globalStyles.cardText}>Estudiante: Ahian Danier Quesada Guadamuz</Text>
      <Text style={globalStyles.cardText}>Curso: ITI-721 - Desarrollo de Aplicaciones para Dispositivos Móviles II</Text>
      <Text style={globalStyles.cardText}>Profesor: Jorge Ruiz (york)</Text>
      <Text style={globalStyles.cardText}>Fecha: 16 de febrero de 2026</Text>
      <Text style={globalStyles.cardText}>Universidad: Universidad Técnica Nacional</Text>
      <Text style={globalStyles.cardText}>Sede: Pacífico</Text>
      {/* Si es grupal, agrega miembros aquí */}
    </View>
  );
};

export default About;