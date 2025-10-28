import axios from 'axios';

const API_BASE_URL = 'https://api.themoviedb.org/3/collection';
const API_KEY = process.env.REACT_APP_TMDB_API_KEY;

export const getCollectionDetails = async (collectionId = 10) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/${collectionId}`, {
      params: { api_key: API_KEY },
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching movie data:', error);
    throw error;
  }
};
