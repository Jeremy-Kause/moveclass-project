import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Star, Calendar, Clock } from "lucide-react";
import TrailerButton from "@/components/TrailerButton";

// Fungsi Fetch Detail Film
async function getMovieDetail(id) {
  const apiKey = process.env.NEXT_PUBLIC_TMDB_API_KEY;
  const baseUrl = process.env.NEXT_PUBLIC_TMDB_BASE_URL;
  
  try {
    const res = await fetch(`${baseUrl}/movie/${id}?api_key=${apiKey}&language=en-US&append_to_response=credits,videos`, {
        next: { revalidate: 3600 }
    });

    if (!res.ok) return null;
    return res.json();
  } catch (error) {
    console.error("Error fetching movie:", error);
    return null;
  }
}

export default async function MovieDetailPage({ params }) {
  const resolvedParams = await params;
  const id = resolvedParams.id; 

  const movie = await getMovieDetail(id);

  if (!movie) {
    return (
        <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center text-white">
            <h1 className="text-4xl font-bold mb-4">404</h1>
            <p className="text-zinc-400 mb-6">Film tidak ditemukan.</p>
            <Link href="/">
                <Button>Kembali ke Home</Button>
            </Link>
        </div>
    );
  }

  // Format durasi
  const hours = Math.floor(movie.runtime / 60);
  const minutes = movie.runtime % 60;
  
  // UPDATE 1: Ambil 20 Aktor
  const cast = movie.credits?.cast?.slice(0, 20) || [];
  
  const videos = movie.videos?.results || [];

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 pb-20">
      
      {/* NAVBAR */}
      <nav className="absolute top-0 w-full z-50 p-6">
        <Link href="/">
            <Button variant="outline" className="bg-black/50 border-zinc-700 text-white hover:bg-white hover:text-black backdrop-blur-md rounded-full gap-2 transition-all">
                <ArrowLeft className="w-4 h-4" /> Kembali
            </Button>
        </Link>
      </nav>

      {/* HEADER / BACKDROP */}
      <div className="relative w-full h-[65vh] md:h-[80vh]">
        <Image
            src={`${process.env.NEXT_PUBLIC_TMDB_IMAGE_URL}/original${movie.backdrop_path}`}
            alt={movie.title}
            fill
            className="object-cover opacity-60"
            priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/30 to-black/30" />
      </div>

      {/* KONTEN DETAIL */}
      <div className="container mx-auto px-6 -mt-48 md:-mt-80 relative z-10">
        <div className="flex flex-col md:flex-row gap-8 items-end"> 
            
            {/* POSTER KECIL */}
            <div className="hidden md:block shrink-0">
                <div className="relative w-[300px] h-[450px] rounded-xl overflow-hidden shadow-2xl border-4 border-zinc-900/80">
                    <Image
                        src={`${process.env.NEXT_PUBLIC_TMDB_IMAGE_URL}/w500${movie.poster_path}`}
                        alt={movie.title}
                        fill
                        className="object-cover"
                    />
                </div>
            </div>

            {/* INFO TEXT */}
            <div className="flex-1 space-y-6 pb-4">
                <h1 className="text-4xl md:text-7xl font-extrabold drop-shadow-2xl tracking-tight leading-tight">{movie.title}</h1>
                
                <div className="flex flex-wrap items-center gap-4 text-zinc-200 text-sm md:text-base font-medium drop-shadow-md">
                    <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4 text-zinc-400" />
                        <span>{movie.release_date?.split("-")[0]}</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4 text-zinc-400" />
                        <span>{hours}j {minutes}m</span>
                    </div>
                    <div className="flex items-center gap-1 text-yellow-500 font-bold bg-black/40 backdrop-blur-md px-2 py-0.5 rounded border border-yellow-500/30">
                        <Star className="w-4 h-4 fill-yellow-500" />
                        <span>{movie.vote_average?.toFixed(1)}</span>
                    </div>
                </div>

                <div className="flex flex-wrap gap-2">
                    {movie.genres?.map((g) => (
                        <span key={g.id} className="px-3 py-1 rounded-full border border-zinc-600 bg-black/40 backdrop-blur-sm text-xs text-zinc-200 shadow-sm">
                            {g.name}
                        </span>
                    ))}
                </div>

                <div>
                    <p className="text-zinc-300 italic mb-2 text-lg opacity-80">{movie.tagline}</p>
                    <p className="text-lg leading-relaxed text-zinc-100 max-w-3xl drop-shadow-sm">{movie.overview}</p>
                </div>

                <div className="flex gap-4 pt-4">
                     <TrailerButton videos={videos} />
                </div>
            </div>
        </div>

        {/* CAST SECTION (HORIZONTAL SCROLL) */}
        <div className="mt-16">
            <h2 className="text-2xl font-bold mb-6 border-l-4 border-white pl-4">Pemeran Utama</h2>
            
            {/* 
               UPDATE 2: Layout Horizontal Scroll 
               - flex: Biar berjejer ke samping
               - overflow-x-auto: Biar bisa discroll samping
               - pb-4: Padding bawah biar scrollbar gak nempel
            */}
            <div className="flex overflow-x-auto gap-4 pb-4 scrollbar-hide">
                {cast.map((actor) => (
                    // min-w-[140px]: Kita kunci lebarnya biar gak gepeng saat layar kecil
                    <div key={actor.id} className="min-w-[140px] md:min-w-[160px] bg-zinc-900/50 p-2 rounded-lg text-center hover:bg-zinc-800 transition-colors cursor-pointer group">
                        <div className="relative w-full aspect-square rounded-md overflow-hidden mb-2">
                             <Image
                                src={actor.profile_path 
                                    ? `${process.env.NEXT_PUBLIC_TMDB_IMAGE_URL}/w200${actor.profile_path}`
                                    : "https://placehold.co/200x200?text=No+Image"
                                }
                                alt={actor.name}
                                fill
                                className="object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                        </div>
                        <p className="font-semibold text-sm truncate text-zinc-200">{actor.name}</p>
                        <p className="text-xs text-zinc-500 truncate">{actor.character}</p>
                    </div>
                ))}
            </div>
        </div>
      </div>
    </div>
  );
}