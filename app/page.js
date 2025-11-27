import HomeView from "@/components/HomeView"; // Kita pindahkan tampilan ke sini

// Fungsi ini jalan di Server (Backend), jadi API Key aman & Cepat
async function getMoviesData(type) {
  const apiKey = process.env.NEXT_PUBLIC_TMDB_API_KEY;
  const baseUrl = process.env.NEXT_PUBLIC_TMDB_BASE_URL;
  
  try {
    // Next.js otomatis nge-cache fetch ini, jadi performanya kencang
    const res = await fetch(`${baseUrl}/movie/${type}?api_key=${apiKey}&language=en-US&page=1`, {
        next: { revalidate: 3600 } // Data diperbarui tiap 1 jam
    });
    
    if (!res.ok) throw new Error("Gagal fetch data");

    const data = await res.json();
    return data.results || []; 
  } catch (error) {
    console.error(error);
    return [];
  }
}

export default async function Page() {
  // Kita fetch data secara paralel biar ngebut
  const popularData = getMoviesData("popular");
  const topRatedData = getMoviesData("top_rated");
  const upcomingData = getMoviesData("upcoming");
  const nowPlayingData = getMoviesData("now_playing");

  // Tunggu semua data selesai diambil
  const [popular, topRated, upcoming, nowPlaying] = await Promise.all([
    popularData, topRatedData, upcomingData, nowPlayingData
  ]);

  // Kirim data yang sudah jadi ke komponen tampilan (Client Component)
  return (
    <HomeView 
      popular={popular}
      topRated={topRated}
      upcoming={upcoming}
      nowPlaying={nowPlaying}
    />
  );
}