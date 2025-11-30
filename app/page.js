import HomeView from "@/components/HomeView"; 

// 1. Fetch Standard (Popular, Top Rated, dll)
async function getMoviesData(type) {
  const apiKey = process.env.NEXT_PUBLIC_TMDB_API_KEY;
  const baseUrl = process.env.NEXT_PUBLIC_TMDB_BASE_URL;
  
  try {
    const res = await fetch(`${baseUrl}/movie/${type}?api_key=${apiKey}&language=en-US&page=1`, {
        next: { revalidate: 3600 } 
    });
    
    if (!res.ok) throw new Error("Gagal fetch data");
    const data = await res.json();
    return data.results || []; 
  } catch (error) {
    console.error(error);
    return [];
  }
}

// 2. Fetch Spesifik Genre (Action, Horror, dll)
async function getMoviesByGenre(genreId) {
  const apiKey = process.env.NEXT_PUBLIC_TMDB_API_KEY;
  const baseUrl = process.env.NEXT_PUBLIC_TMDB_BASE_URL;
  
  try {
    // Gunakan endpoint 'discover' untuk genre
    const res = await fetch(`${baseUrl}/discover/movie?api_key=${apiKey}&with_genres=${genreId}&language=en-US&sort_by=popularity.desc&page=1`, {
        next: { revalidate: 3600 }
    });
    
    const data = await res.json();
    return data.results || []; 
  } catch (error) {
    console.error(error);
    return [];
  }
}

// 3. Fetch Trending (Beda dengan Popular)
async function getTrendingMovies() {
    const apiKey = process.env.NEXT_PUBLIC_TMDB_API_KEY;
    const baseUrl = process.env.NEXT_PUBLIC_TMDB_BASE_URL;
    try {
      const res = await fetch(`${baseUrl}/trending/movie/week?api_key=${apiKey}&language=en-US`, {
          next: { revalidate: 3600 }
      });
      const data = await res.json();
      return data.results || []; 
    } catch (error) {
      return [];
    }
}

export default async function Page() {
  // Ambil semua data sekaligus (Paralel)
  const [popular, topRated, upcoming, nowPlaying, actionMovies, horrorMovies, trendingMovies] = await Promise.all([
    getMoviesData("popular"),
    getMoviesData("top_rated"),
    getMoviesData("upcoming"),
    getMoviesData("now_playing"),
    getMoviesByGenre(28), // ID 28 = Action
    getMoviesByGenre(27), // ID 27 = Horror
    getTrendingMovies()   // Trending Weekly
  ]);

  // Kirim semua data ke Tampilan
  return (
    <HomeView 
      popular={popular}
      topRated={topRated}
      upcoming={upcoming}
      nowPlaying={nowPlaying}
      // Tambahan Data Baru:
      action={actionMovies}
      horror={horrorMovies}
      trending={trendingMovies}
    />
  );
}