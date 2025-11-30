import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Search, Film, Star } from "lucide-react";
import SearchInput from "@/components/SearchInput"; // Kita pakai lagi biar user bisa cari ulang disini

// --- KOMPONEN KARTU PREMIUM ---
const PremiumCard = ({ movie, index }) => {
    const imageUrl = movie.poster_path 
      ? `${process.env.NEXT_PUBLIC_TMDB_IMAGE_URL}/w500${movie.poster_path}`
      : "https://placehold.co/500x750/1a1a1a/666?text=No+Poster"; 

    const year = (movie.release_date || "").split("-")[0];
    const rating = movie.vote_average ? movie.vote_average.toFixed(1) : null;

    return (
      <Link 
        href={`/movie/${movie.id}`} 
        className="group relative block w-full animate-in fade-in slide-in-from-bottom-4 duration-700"
        style={{ animationDelay: `${index * 50}ms`, animationFillMode: 'backwards' }} // Efek muncul bergantian
      >
        <div className="relative aspect-[2/3] w-full overflow-hidden rounded-xl bg-zinc-900 shadow-lg ring-1 ring-white/10 transition-all duration-500 ease-out group-hover:scale-105 group-hover:shadow-[0_0_30px_rgba(255,255,255,0.1)] group-hover:ring-zinc-400 z-0 group-hover:z-10">
            <Image 
                src={imageUrl} 
                alt={movie.title} 
                fill 
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                sizes="(max-width: 768px) 50vw, (max-width: 1200px) 25vw, 20vw"
            />
            
            {/* Gradient Overlay Halus */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300" />
            
            {/* Badge Rating (Glass Effect) */}
            {rating && (
                <div className="absolute top-2 right-2 flex items-center gap-1 bg-black/40 backdrop-blur-md px-2 py-1 rounded-lg border border-white/10 shadow-sm">
                    <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                    <span className="text-[10px] font-bold text-white">{rating}</span>
                </div>
            )}
        </div>

        {/* Info Text */}
        <div className="mt-3 px-1 transition-transform duration-300 group-hover:translate-x-1">
            <h3 className="text-zinc-100 font-bold text-sm md:text-base leading-tight truncate pr-2 group-hover:text-white">
                {movie.title}
            </h3>
            <div className="flex items-center gap-3 mt-1.5">
                <span className="text-xs font-medium text-zinc-500">{year}</span>
                {/* Garis Pembatas Kecil */}
                <div className="h-0.5 w-0.5 rounded-full bg-zinc-600"></div> 
                <span className="text-[10px] uppercase tracking-wider text-zinc-500 border border-zinc-800 px-1.5 rounded-[4px]">
                    Movie
                </span>
            </div>
        </div>
      </Link>
    );
};

// --- LOGIKA FETCHING ---
async function searchMovies(query) {
    const apiKey = process.env.NEXT_PUBLIC_TMDB_API_KEY;
    const baseUrl = process.env.NEXT_PUBLIC_TMDB_BASE_URL;
    
    if (!query) return [];

    try {
        const res = await fetch(`${baseUrl}/search/movie?api_key=${apiKey}&query=${query}&language=en-US&page=1&include_adult=false`, {
            cache: 'no-store' 
        });
        const data = await res.json();
        // Hanya tampilkan yang ada posternya biar rapi (opsional, hapus filter ini kalau mau semua tampil)
        return (data.results || []).filter(m => m.poster_path); 
    } catch (error) {
        console.error(error);
        return [];
    }
}

// --- PAGE UTAMA ---
export default async function SearchPage({ searchParams }) {
    const resolvedSearchParams = await searchParams;
    const query = resolvedSearchParams.q;
    const movies = await searchMovies(query);

    return (
        <div className="min-h-screen bg-zinc-950 text-white font-sans selection:bg-white selection:text-black relative">
            
            {/* Ambient Background Glow (Efek cahaya di belakang) */}
            <div className="fixed top-0 left-0 w-full h-[500px] bg-blue-900/10 blur-[120px] rounded-full pointer-events-none -translate-y-1/2 opacity-50"></div>

            {/* HEADER MODERN (Glassmorphism + Search Bar Integrasi) */}
            <div className="sticky top-0 z-50 w-full border-b border-white/5 bg-zinc-950/80 backdrop-blur-xl supports-[backdrop-filter]:bg-zinc-950/60">
                <div className="container mx-auto px-4 md:px-8 py-4 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                        <Link href="/">
                            <Button variant="ghost" size="icon" className="rounded-full text-zinc-400 hover:text-white hover:bg-white/10">
                                <ArrowLeft className="h-5 w-5" />
                            </Button>
                        </Link>
                        {/* Logo Kecil (Muncul di Mobile) */}
                        <Link href="/" className="md:hidden font-black text-xl tracking-tighter">
                            <span className="text-zinc-500">MOV</span>CLASS
                        </Link>
                    </div>

                    {/* SEARCH INPUT (Di tengah header biar mudah akses) */}
                    <div className="flex-1 max-w-md hidden md:block">
                        <SearchInput /> 
                    </div>

                    {/* Placeholder Kanan (Biar search center) */}
                    <div className="w-10 hidden md:block"></div> 
                </div>
            </div>

            {/* KONTEN UTAMA */}
            <div className="container mx-auto px-4 md:px-8 py-8 relative z-10">
                
                {/* Judul Halaman */}
                <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/5 pb-6">
                    <div>
                        <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest mb-1">Hasil Pencarian</p>
                        <h1 className="text-3xl md:text-5xl font-black text-white tracking-tight">
                            {query}
                        </h1>
                    </div>
                    <div className="text-zinc-400 text-sm font-medium">
                        Ditemukan <span className="text-white font-bold">{movies.length}</span> judul
                    </div>
                </div>

                {/* GRID HASIL */}
                {movies.length > 0 ? (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-x-4 gap-y-10">
                        {movies.map((movie, index) => (
                            <PremiumCard key={movie.id} movie={movie} index={index} />
                        ))}
                    </div>
                ) : (
                    // TAMPILAN KOSONG (Estetik)
                    <div className="flex flex-col items-center justify-center min-h-[50vh] text-center px-4 animate-in fade-in zoom-in duration-500">
                        <div className="relative mb-6">
                            <div className="absolute inset-0 bg-red-500/20 blur-xl rounded-full"></div>
                            <div className="relative bg-zinc-900 p-8 rounded-full ring-1 ring-white/10 shadow-2xl">
                                <Search className="h-12 w-12 text-zinc-500" />
                            </div>
                        </div>
                        <h2 className="text-2xl font-bold text-white mb-2">Tidak ditemukan hasil.</h2>
                        <p className="text-zinc-400 max-w-md text-sm md:text-base">
                            Maaf, kami tidak dapat menemukan film untuk kata kunci <span className="text-white font-semibold">"{query}"</span>. 
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}