const TMDB_CONFIG = {
  baseURL: "https://api.themoviedb.org/3",
  headers: {
    accept: "application/json;charset=utf-8",
    Authorization: `Bearer ${process.env.EXPO_PUBLIC_TMDB_READ_ACCESS_TOKEN}`,
  },
};

export const getMovies = async ({ query }: { query: string }) => {
  const endPoint = query
    ? `${TMDB_CONFIG.baseURL}/search/movie?query=${encodeURIComponent(query)}`
    : `${TMDB_CONFIG.baseURL}/movie/popular`;
  try {
    const response = await fetch(endPoint, {
      method: "GET",
      headers: TMDB_CONFIG.headers,
    });
    const data = await response.json();
    return data.results;
  } catch (error) {
    console.error("Error fetching movies:", error);
    if(error instanceof Error){
      throw new Error(error.message);   
    } else {
      throw new Error("An unknown error occurred" + error);
    }
  }
};
