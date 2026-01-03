// tmdbClient.js
import axios from 'axios';

// Ideally, store your token in an environment variable (e.g., process.env.TMDB_API_TOKEN)
const TMDB_API_TOKEN = process.env.EXPO_PUBLIC_MOVIE_API_KEY;

const tmdbClient = axios.create({
    baseURL: 'https://api.themoviedb.org/3',
    headers: {
        accept: 'application/json',
        Authorization: `Bearer ${TMDB_API_TOKEN}`,
    },
    params: {
        language: 'en-US', // Default param for all requests
    },
});

export default tmdbClient;