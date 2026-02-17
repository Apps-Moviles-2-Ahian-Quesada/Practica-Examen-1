import axios from 'axios';

const BASE_URL = 'http://tour-pedia.org/api';

export const fetchPlaces = async (keyword = '', locations = ['Barcelona'], category = 'attraction', limit = 100) => {
  try {
    // Convertir a array si es string
    const locationArray = Array.isArray(locations) ? locations : [locations];
    
    // Hacer fetch para cada ciudad
    const allPlaces = [];
    
    for (const location of locationArray) {
      const params = { location, category };
      if (keyword.trim()) {
        params.keyword = keyword.trim().replace(/\s+/g, '+');
      }
      const response = await axios.get(`${BASE_URL}/getPlaces`, { params });
      const places = response.data || [];
      
      // Limitar a 100 lugares por ciudad
      allPlaces.push(...places.slice(0, limit));
    }
    
    return allPlaces;
  } catch (error) {
    console.error('Error fetching places:', error);
    return [];
  }
};