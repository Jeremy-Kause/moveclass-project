import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Star, Calendar, Clock } from "lucide-react";
// Import Card dari Shadcn
import { Card, CardContent } from "@/components/ui/card";
import TrailerButton from "@/components/TrailerButton"; 
import WatchlistButton from "@/components/WatchlistButton";

// --- KOMPONEN KARTU FILM SERUPA ---
const SimilarMovieCard = ({ movie }) => {
    const imageUrl = movie.poster_path 
      ? `${process.env.NEXT_PUBLIC_TMDB_IMAGE_URL}/w500${movie.poster_path}`
      : "https://placehold.co/500x750?text=No+Image"; 

    return (
      <Link href={`/movie/${movie.id}`} className="group h-full block">
        <Card className="h-full bg-zinc-900 border-zinc-800 overflow-hidden hover:border-zinc-600 transition-all duration-300 shadow-md hover:shadow-xl hover:shadow-black/50 group-hover:-translate-y-1 rounded-xl">
            <div className="relative aspect-[2/3] w-full overflow-hidden">
                <Image 
                    src={imageUrl} 
                    alt={movie.title} 
                    fill 
                    sizes="(max-width: 768px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
                <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-md px-1.5 py-0.5 rounded text-[10px] font-bold text-yellow-500 border border-white/10 shadow-sm">
                    ★ {movie.vote_average?.toFixed(1)}
                </div>
            </div>
            <CardContent className="p-3 flex flex-col justify-between">
                <h3 className="text-zinc-100 text-sm font-semibold line-clamp-1 leading-tight group-hover:text-white transition-colors" title={movie.title}>
                    {movie.title}
                </h3>
                <div className="flex justify-between items-center mt-2 pt-2 border-t border-zinc-800">
                     <span className="text-xs text-zinc-500">{(movie.release_date || "").split("-")[0]}</span>
                     <span className="text-[10px] text-zinc-400 bg-zinc-800 px-1.5 py-0.5 rounded uppercase tracking-wider">Movie</span>
                </div>
            </CardContent>
        </Card>
      </Link>
    );
};

// --- FETCH FUNCTIONS ---
async function getMovieDetail(id) {
  const apiKey = process.env.NEXT_PUBLIC_TMDB_API_KEY;
  const baseUrl = process.env.NEXT_PUBLIC_TMDB_BASE_URL;
  try {
    const res = await fetch(`${baseUrl}/movie/${id}?api_key=${apiKey}&language=en-US&append_to_response=credits,videos`, { next: { revalidate: 3600 } });
    if (!res.ok) return null;
    return res.json();
  } catch (error) { return null; }
}

async function getRecommendations(id) {
    const apiKey = process.env.NEXT_PUBLIC_TMDB_API_KEY;
    const baseUrl = process.env.NEXT_PUBLIC_TMDB_BASE_URL;
    try {
      const res = await fetch(`${baseUrl}/movie/${id}/recommendations?api_key=${apiKey}&language=en-US&page=1`, { next: { revalidate: 3600 } });
      const data = await res.json();
      return data.results || [];
    } catch (error) { return []; }
}

export default async function MovieDetailPage({ params }) {
  const resolvedParams = await params;
  const id = resolvedParams.id; 

  const [movie, recommendations] = await Promise.all([
      getMovieDetail(id),
      getRecommendations(id)
  ]);

  if (!movie) {
    return (
        <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center text-white">
            <h1 className="text-4xl font-bold mb-4">404</h1>
            <p className="text-zinc-400 mb-6">Film tidak ditemukan.</p>
            <Link href="/"><Button>Kembali ke Home</Button></Link>
        </div>
    );
  }

  const hours = Math.floor(movie.runtime / 60);
  const minutes = movie.runtime % 60;
  const cast = movie.credits?.cast?.slice(0, 20) || []; 
  const videos = movie.videos?.results || [];
  const validRecommendations = recommendations.filter(m => m.poster_path).slice(0, 20);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 pb-20 selection:bg-red-900 selection:text-white font-sans">
      
      <nav className="absolute top-0 w-full z-50 p-6">
        <Link href="/">
            <Button variant="outline" className="bg-black/50 border-zinc-700 text-white hover:bg-white hover:text-black backdrop-blur-md rounded-full gap-2 transition-all pl-3 pr-5">
                <ArrowLeft className="w-4 h-4" /> Kembali
            </Button>
        </Link>
      </nav>

      <div className="relative w-full h-[65vh] md:h-[80vh]">
        <Image src={`${process.env.NEXT_PUBLIC_TMDB_IMAGE_URL}/original${movie.backdrop_path}`} alt={movie.title} fill className="object-cover opacity-60" priority />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-black/30" />
      </div>

      <div className="container mx-auto px-6 -mt-48 md:-mt-80 relative z-10">
        <div className="flex flex-col md:flex-row gap-8 items-end mb-16"> 
            <div className="hidden md:block shrink-0">
                <div className="relative w-[300px] h-[450px] rounded-xl overflow-hidden shadow-2xl border-4 border-zinc-900/80 ring-1 ring-white/10">
                    <Image src={`${process.env.NEXT_PUBLIC_TMDB_IMAGE_URL}/w500${movie.poster_path}`} alt={movie.title} fill className="object-cover"/>
                </div>
            </div>
            <div className="flex-1 space-y-6 pb-4">
                <h1 className="text-4xl md:text-7xl font-extrabold drop-shadow-2xl tracking-tight leading-[0.9]">{movie.title}</h1>
                <div className="flex flex-wrap items-center gap-4 text-zinc-200 text-sm md:text-base font-medium">
                    <div className="flex items-center gap-1.5 bg-white/10 backdrop-blur-sm px-3 py-1 rounded-full border border-white/5"><Calendar className="w-4 h-4 text-zinc-300" /><span>{movie.release_date?.split("-")[0]}</span></div>
                    <div className="flex items-center gap-1.5 bg-white/10 backdrop-blur-sm px-3 py-1 rounded-full border border-white/5"><Clock className="w-4 h-4 text-zinc-300" /><span>{hours}j {minutes}m</span></div>
                    <div className="flex items-center gap-1.5 text-yellow-400 font-bold bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-yellow-500/30"><Star className="w-4 h-4 fill-yellow-500" /><span>{movie.vote_average?.toFixed(1)}</span></div>
                </div>
                <div className="flex flex-wrap gap-2">{movie.genres?.map((g) => (<span key={g.id} className="px-3 py-1 rounded-full border border-zinc-700 bg-zinc-900/50 text-xs text-zinc-300 shadow-sm uppercase tracking-wide">{g.name}</span>))}</div>
                <p className="text-zinc-400 italic mb-3 text-lg opacity-90 font-serif">"{movie.tagline}"</p>
                <p className="text-lg leading-relaxed text-zinc-100 max-w-3xl font-light text-justify">{movie.overview}</p>
                <div className="flex gap-4 pt-6"><TrailerButton videos={videos} /><WatchlistButton movie={movie} /></div>
            </div>
        </div>

        {/* --- BAGIAN PEMERAN UTAMA (FIXED: SEKARANG PAKAI LINK) --- */}
        <div className="mt-16 border-t border-zinc-800/50 pt-10">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2"><div className="w-1 h-6 bg-blue-500 rounded-full"></div>Pemeran Utama</h2>
            <div className="flex overflow-x-auto gap-4 pb-6 scrollbar-hide">
                {cast.map((actor) => (
                    // PERUBAHAN: Menggunakan Link href ke /actor/[id]
                    <Link href={`/actor/${actor.id}`} key={actor.id} className="min-w-[130px] w-[130px] md:min-w-[150px] md:w-[150px] snap-start group cursor-pointer text-center">
                        <div className="relative w-full aspect-[3/4] rounded-lg overflow-hidden mb-3 bg-zinc-900 ring-1 ring-white/10 group-hover:ring-white transition-all duration-300">
                             <Image src={actor.profile_path ? `${process.env.NEXT_PUBLIC_TMDB_IMAGE_URL}/w200${actor.profile_path}` : "https://placehold.co/200x300?text=No+Img"} alt={actor.name} fill className="object-cover group-hover:scale-110 transition-transform duration-500"/>
                        </div>
                        <p className="font-semibold text-sm text-zinc-200 leading-tight group-hover:text-white transition-colors">{actor.name}</p>
                        <p className="text-xs text-zinc-500 truncate mt-0.5">{actor.character}</p>
                    </Link>
                ))}
            </div>
        </div>

        {/* FILM SERUPA */}
        {validRecommendations.length > 0 && (
            <div className="mt-16 border-t border-zinc-800/50 pt-10 pb-10">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                    <div className="w-1 h-6 bg-red-600 rounded-full"></div> 
                    Film Serupa
                </h2>
                <div className="flex overflow-x-auto gap-4 pb-8 scrollbar-hide snap-x snap-mandatory">
                    {validRecommendations.map((rec) => (
                        <div key={rec.id} className="min-w-[160px] w-[160px] md:min-w-[200px] md:w-[200px] snap-start">
                            <SimilarMovieCard movie={rec} />
                        </div>
                    ))}
                </div>
            </div>
        )}

      </div>
    </div>
  );
}