import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Calendar, MapPin, User } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

// --- FETCH DATA AKTOR ---
async function getPersonDetail(id) {
  const apiKey = process.env.NEXT_PUBLIC_TMDB_API_KEY;
  const baseUrl = process.env.NEXT_PUBLIC_TMDB_BASE_URL;
  try {
    const res = await fetch(`${baseUrl}/person/${id}?api_key=${apiKey}&language=en-US`, { next: { revalidate: 3600 } });
    if (!res.ok) return null;
    return res.json();
  } catch (error) { return null; }
}

// --- FETCH FILMOGRAFI AKTOR (Film yg dimainkan) ---
async function getPersonCredits(id) {
    const apiKey = process.env.NEXT_PUBLIC_TMDB_API_KEY;
    const baseUrl = process.env.NEXT_PUBLIC_TMDB_BASE_URL;
    try {
      const res = await fetch(`${baseUrl}/person/${id}/movie_credits?api_key=${apiKey}&language=en-US`, { next: { revalidate: 3600 } });
      const data = await res.json();
      // Urutkan berdasarkan popularitas, ambil max 20
      return (data.cast || []).sort((a, b) => b.popularity - a.popularity).slice(0, 20);
    } catch (error) { return []; }
}

// --- SUB-KOMPONEN KARTU FILM KECIL ---
const MiniMovieCard = ({ movie }) => {
    const imageUrl = movie.poster_path 
      ? `${process.env.NEXT_PUBLIC_TMDB_IMAGE_URL}/w300${movie.poster_path}`
      : "https://placehold.co/300x450?text=No+Img"; 

    return (
      <Link href={`/movie/${movie.id}`} className="group block">
        <div className="relative aspect-[2/3] w-full rounded-lg overflow-hidden bg-zinc-900 border border-zinc-800 transition-all duration-300 group-hover:border-zinc-500 group-hover:shadow-lg">
            <Image 
                src={imageUrl} 
                alt={movie.title} 
                fill 
                className="object-cover transition-transform duration-500 group-hover:scale-110 opacity-80 group-hover:opacity-100"
            />
            {/* Rating Kecil */}
            {movie.vote_average > 0 && (
                <div className="absolute top-1 right-1 bg-black/60 backdrop-blur-sm px-1 py-0.5 rounded text-[10px] font-bold text-yellow-500 border border-white/10">
                    ★ {movie.vote_average.toFixed(1)}
                </div>
            )}
        </div>
        <h3 className="mt-2 text-xs font-medium text-zinc-400 group-hover:text-white truncate transition-colors">{movie.title}</h3>
      </Link>
    );
};

export default async function ActorPage({ params }) {
  const resolvedParams = await params;
  const id = resolvedParams.id; 

  const [person, credits] = await Promise.all([
      getPersonDetail(id),
      getPersonCredits(id)
  ]);

  if (!person) {
    return (
        <div className="min-h-screen bg-black text-white flex items-center justify-center">
            <p>Data Aktor Tidak Ditemukan.</p>
        </div>
    );
  }

  // Format Tanggal Lahir & Gender
  const gender = person.gender === 1 ? "Perempuan" : "Laki-laki";
  const profileImg = person.profile_path 
    ? `${process.env.NEXT_PUBLIC_TMDB_IMAGE_URL}/original${person.profile_path}`
    : "https://placehold.co/400x600?text=No+Image";

  return (
    <div className="min-h-screen bg-black text-zinc-100 font-sans selection:bg-white selection:text-black pb-20">
      
      {/* HEADER */}
      <nav className="sticky top-0 z-50 p-6 bg-black/80 backdrop-blur-md border-b border-zinc-900 flex justify-between items-center">
        <Link href="/">
            <Button variant="ghost" size="icon" className="text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-full">
                <ArrowLeft className="w-5 h-5" />
            </Button>
        </Link>
        <span className="text-sm font-mono uppercase tracking-widest text-zinc-500">Actor Profile</span>
        <div className="w-5" /> {/* Spacer */}
      </nav>

      <div className="container mx-auto px-6 mt-10">
        <div className="flex flex-col md:flex-row gap-10 items-start">
            
            {/* KIRI: FOTO & PERSONAL INFO */}
            <div className="w-full md:w-1/3 lg:w-1/4 sticky md:top-28">
                <div className="relative aspect-[3/4] w-full rounded-2xl overflow-hidden border border-zinc-800 shadow-2xl mb-6">
                    <Image src={profileImg} alt={person.name} fill className="object-cover" priority />
                </div>

                <div className="space-y-4">
                    <h1 className="text-3xl md:text-4xl font-black text-white leading-none">{person.name}</h1>
                    
                    <div className="space-y-3 pt-4 border-t border-zinc-800">
                        {person.birthday && (
                            <div className="flex items-center gap-3 text-sm text-zinc-400">
                                <Calendar className="w-4 h-4 text-zinc-600" />
                                <span>{person.birthday}</span>
                            </div>
                        )}
                        {person.place_of_birth && (
                            <div className="flex items-center gap-3 text-sm text-zinc-400">
                                <MapPin className="w-4 h-4 text-zinc-600" />
                                <span>{person.place_of_birth}</span>
                            </div>
                        )}
                        <div className="flex items-center gap-3 text-sm text-zinc-400">
                            <User className="w-4 h-4 text-zinc-600" />
                            <span>{person.known_for_department} • {gender}</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* KANAN: BIOGRAFI & FILMOGRAPHY */}
            <div className="flex-1 w-full">
                {/* BIO */}
                <div className="mb-12">
                    <h2 className="text-xl font-bold mb-4 text-white flex items-center gap-2">
                        <span className="w-1 h-6 bg-white rounded-full"></span> Biografi
                    </h2>
                    <div className="text-zinc-400 leading-relaxed text-sm md:text-base space-y-4 font-light">
                        {person.biography ? (
                            person.biography.split('\n').map((paragraph, index) => (
                                <p key={index}>{paragraph}</p>
                            ))
                        ) : (
                            <p className="italic text-zinc-600">Tidak ada biografi tersedia untuk aktor ini.</p>
                        )}
                    </div>
                </div>

                {/* KNOWN FOR (FILMOGRAPHY) */}
                <div>
                    <h2 className="text-xl font-bold mb-6 text-white flex items-center gap-2">
                        <span className="w-1 h-6 bg-red-600 rounded-full"></span> Dikenal Lewat
                    </h2>
                    
                    <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                        {credits.map((movie) => (
                            <MiniMovieCard key={movie.id} movie={movie} />
                        ))}
                    </div>
                    {credits.length === 0 && <p className="text-zinc-600 text-sm">Belum ada data film.</p>}
                </div>
            </div>

        </div>
      </div>
    </div>
  );
}