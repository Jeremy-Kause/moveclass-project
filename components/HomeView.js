"use client"

import * as React from "react"
import { User, Play, Info, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image"; 
import Link from "next/link"; 
import Autoplay from "embla-carousel-autoplay"
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import SearchInput from "@/components/SearchInput";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

// --- KOMPONEN KARTU FILM ---
const MovieCard = ({ movie }) => {
  const imageUrl = movie.poster_path 
    ? `${process.env.NEXT_PUBLIC_TMDB_IMAGE_URL}/w500${movie.poster_path}`
    : "https://placehold.co/500x750?text=No+Image"; 

  return (
    <div className="p-1 h-full"> 
      <Link href={`/movie/${movie.id}`}>
        <Card className="w-[180px] md:w-[230px] shrink-0 bg-zinc-900/50 border-zinc-800/50 hover:ring-2 hover:ring-zinc-200 transition-all duration-300 cursor-pointer group rounded-xl overflow-hidden shadow-lg backdrop-blur-sm h-full relative">
            <div className="relative h-[270px] md:h-[330px] w-full overflow-hidden">
            <Image 
                src={imageUrl} 
                alt={movie.title} 
                fill 
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-110 group-hover:opacity-80"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
            </div>
            <CardContent className="p-4 bg-transparent relative z-10">
            <h3 className="text-zinc-100 text-sm md:text-base font-semibold truncate group-hover:text-white transition-colors">
                {movie.title}
            </h3>
            <div className="flex justify-between items-center mt-2">
                <span className="text-zinc-400 text-xs md:text-sm">
                    {(movie.release_date || "").split("-")[0]}
                </span>
                <div className="flex items-center gap-1 bg-yellow-500/10 px-2 py-0.5 rounded-md">
                    <span className="text-yellow-500 text-[10px] md:text-xs">★</span>
                    <span className="text-yellow-500 text-[10px] md:text-xs font-bold">
                    {movie.vote_average.toFixed(1)}
                    </span>
                </div>
            </div>
            </CardContent>
        </Card>
      </Link>
    </div>
  );
};

// --- HERO SLIDER ---
const HeroSlider = ({ movies }) => {
    const plugin = React.useRef(
      Autoplay({ delay: 5000, stopOnInteraction: false }) 
    )
  
    if (!movies || movies.length === 0) return null;
    const heroMovies = movies.slice(0, 6);
  
    return (
      <Carousel
        plugins={[plugin.current]}
        className="w-full h-screen relative group bg-black"
        onMouseEnter={plugin.current.stop} 
        onMouseLeave={plugin.current.reset} 
      >
        <CarouselContent>
          {heroMovies.map((movie) => (
            <CarouselItem key={movie.id} className="relative h-screen w-full">
                <div className="absolute inset-0">
                  <Image 
                      src={`${process.env.NEXT_PUBLIC_TMDB_IMAGE_URL}/original${movie.backdrop_path}`}
                      alt={movie.title}
                      fill
                      className="object-cover"
                      priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent" />
                  <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/50 to-transparent" />
                  <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-transparent h-32" />
              </div>
              
              <div className="relative z-20 container mx-auto px-6 h-full flex flex-col justify-center pt-20">
                  <div className="max-w-3xl">
                    <h1 className="text-4xl md:text-7xl lg:text-8xl font-black mb-6 drop-shadow-2xl leading-[0.9] text-white tracking-tighter animate-in fade-in slide-in-from-bottom-8 duration-1000">
                        {movie.title}
                    </h1>
                    
                    <div className="flex items-center gap-4 text-white/90 mb-6 text-sm md:text-base font-medium">
                         <span className="bg-green-600/90 text-white px-2 py-0.5 rounded text-xs font-bold">98% Match</span>
                         <span>{(movie.release_date || "").split("-")[0]}</span>
                         <span className="border border-white/40 px-2 rounded text-xs">HD</span>
                    </div>

                    <p className="text-sm md:text-xl text-zinc-200 mb-10 drop-shadow-md line-clamp-3 md:line-clamp-3 max-w-2xl font-light leading-relaxed animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-200">
                        {movie.overview}
                    </p>
                    
                    <div className="flex gap-4 animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-300">
                            <Link href={`/movie/${movie.id}`}>
                                <Button size="lg" className="h-12 md:h-14 px-8 text-lg bg-white text-black hover:bg-white/90 font-bold rounded-md transition-all hover:scale-105 shadow-xl">
                                    <Play className="h-6 w-6 mr-3 fill-black" /> Putar
                                </Button>
                            </Link>
                        <Button size="lg" variant="secondary" className="h-12 md:h-14 px-8 text-lg bg-zinc-600/70 text-white hover:bg-zinc-600/90 border-none font-bold rounded-md backdrop-blur-md transition-all hover:scale-105">
                            <Info className="h-6 w-6 mr-3" /> Info Selengkapnya
                        </Button>
                    </div>
                  </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>

        <CarouselPrevious className="absolute left-4 md:left-8 h-16 w-16 bg-white/10 hover:bg-white/30 border-none text-white opacity-0 group-hover:opacity-100 transition-all duration-300 backdrop-blur-md" />
        <CarouselNext className="absolute right-4 md:right-8 h-16 w-16 bg-white/10 hover:bg-white/30 border-none text-white opacity-0 group-hover:opacity-100 transition-all duration-300 backdrop-blur-md" />

      </Carousel>
    )
  }
  
const SectionRow = ({ title, movies }) => {
    if (!movies || movies.length === 0) return null;
  
    return (
      <div className="mb-12 pl-6 md:pl-12 pr-6 relative group/section">
        <h2 className="text-zinc-200 text-lg md:text-2xl font-bold mb-4 flex items-center gap-3 hover:text-white transition-colors cursor-pointer">
          {title} <span className="text-xs text-blue-500 hidden group-hover/section:inline-block transition-all duration-300 translate-x-[-10px] group-hover/section:translate-x-0">Lihat Semua &gt;</span>
        </h2>
        <Carousel
          opts={{ align: "start", loop: true, slidesToScroll: 2 }}
          className="w-full"
        >
          <CarouselContent className="-ml-4"> 
            {movies.map((movie) => (
              <CarouselItem key={movie.id} className="pl-4 basis-auto">
                <MovieCard movie={movie} />
              </CarouselItem>
            ))}
          </CarouselContent>
          
          <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 h-12 w-12 rounded-full bg-black/60 border border-white/20 text-white hover:bg-white hover:text-black hover:border-white transition-all z-50 opacity-0 group-hover/section:opacity-100 hover:scale-110" />
          <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 h-12 w-12 rounded-full bg-black/60 border border-white/20 text-white hover:bg-white hover:text-black hover:border-white transition-all z-50 opacity-0 group-hover/section:opacity-100 hover:scale-110" />

        </Carousel>
      </div>
    );
  };

export default function HomeView({ popular, topRated, upcoming, nowPlaying }) {
  const [isScrolled, setIsScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-red-600 selection:text-white">
      
      {/* NAVBAR FIXED */}
      <nav 
        className={`fixed top-0 w-full z-50 flex items-center justify-between px-6 md:px-12 py-4 transition-all duration-500 ${
            isScrolled 
                ? "bg-zinc-950/90 backdrop-blur-md shadow-lg py-3" 
                : "bg-transparent bg-gradient-to-b from-black/80 to-transparent py-5"
        }`}
      >
        <Link href="/"> 
            <h1 className="text-2xl md:text-3xl font-extrabold tracking-tighter cursor-pointer drop-shadow-md">
                <span className="text-zinc-400">MOV</span><span className="text-white">CLASS</span>
            </h1>
        </Link>
        <div className="flex items-center gap-6">
          
          {/* SEARCH */}
          <SearchInput />

          {/* LINK DAFTAR SAYA */}
          <Link 
            href="/mylist" 
            className="hidden md:block text-sm font-bold text-zinc-300 hover:text-white transition-colors"
          >
            Daftar Saya
          </Link>

          {/* 
             ----------------------------------------
             DISINI BAGIAN YANG SAYA UBAH / TAMBAH 
             ----------------------------------------
             Saya membungkus tombol Button User dengan Link ke /profile
          */}
          <Link href="/profile">
            <Button size="icon" variant="ghost" className="text-zinc-200 hover:bg-white/20 hover:text-white rounded-full transition-colors">
                <User className="h-6 w-6" />
            </Button>
          </Link>

        </div>
      </nav>

      {/* HERO SECTION */}
      <HeroSlider movies={popular} />

      {/* LIST FILM */}
      <div className="relative z-20 -mt-32 pb-20 space-y-4">
        <SectionRow title="Sedang Trending" movies={popular} />
        <SectionRow title="Paling Top Rating" movies={topRated} />
        <SectionRow title="Segera Tayang" movies={upcoming} />
        <SectionRow title="Bioskop Sekarang" movies={nowPlaying} />
      </div>
    </div>
  );
}