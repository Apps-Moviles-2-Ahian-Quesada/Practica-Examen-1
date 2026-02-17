import { StyleSheet } from 'react-native';

export const globalStyles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    backgroundColor: '#f8f9fa',
  },
  title: {
    fontSize: 25,
    fontWeight: 'bold',
    textAlign: 'center',
    margin: 10,
    color: '#355DA8',  // Azul como en guía
  },
  card: {
    backgroundColor: '#F4CC1B',  // Amarillo como en guía
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#355DA8',
    padding: 8,
    margin: 5,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#000',
  },
  cardText: {
    fontSize: 14,
    textAlign: 'justify',
    marginTop: 5,
  },
  input: {
    backgroundColor: '#DDDDEE',
    borderRadius: 10,
    margin: 3,
    padding: 8,
  },
  button: {
    backgroundColor: '#355DA8',
    borderRadius: 10,
    padding: 8,
    margin: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: '#F4CC1B',
    fontWeight: 'bold',
    fontSize: 15,
  },
  errorText: {
    color: 'red',
    textAlign: 'center',
    margin: 10,
  },
});