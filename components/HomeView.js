"use client"

import * as React from "react"
import { Search, User, Play, Info } from "lucide-react";
import Image from "next/image"; 
import Link from "next/link"; 
import Autoplay from "embla-carousel-autoplay"
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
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
        <Card className="w-[230px] shrink-0 bg-zinc-900/50 border-zinc-800/50 hover:ring-2 hover:ring-zinc-200 transition-all duration-300 cursor-pointer group rounded-xl overflow-hidden shadow-lg backdrop-blur-sm h-full relative">
            <div className="relative h-[330px] w-full overflow-hidden">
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
            <h3 className="text-zinc-100 text-base font-semibold truncate group-hover:text-white transition-colors">
                {movie.title}
            </h3>
            <div className="flex justify-between items-center mt-2">
                <span className="text-zinc-400 text-sm">
                    {(movie.release_date || "").split("-")[0]}
                </span>
                <div className="flex items-center gap-1 bg-yellow-500/10 px-2 py-0.5 rounded-md">
                    <span className="text-yellow-500 text-xs">★</span>
                    <span className="text-yellow-500 text-xs font-bold">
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
      Autoplay({ delay: 5000, stopOnInteraction: true })
    )
  
    if (!movies || movies.length === 0) return null;
    const heroMovies = movies.slice(0, 6);
  
    return (
      <Carousel
        plugins={[plugin.current]}
        className="w-full h-[80vh] relative group"
        onMouseEnter={plugin.current.stop}
        onMouseLeave={plugin.current.reset}
      >
        <CarouselContent>
          {heroMovies.map((movie) => (
            <CarouselItem key={movie.id} className="relative h-[80vh] w-full">
               <div className="absolute inset-0">
                  <Image 
                      src={`${process.env.NEXT_PUBLIC_TMDB_IMAGE_URL}/original${movie.backdrop_path}`}
                      alt={movie.title}
                      fill
                      className="object-cover"
                      priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/60 to-transparent" />
                  <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/40 to-transparent" />
              </div>
              
              <div className="relative z-20 px-6 md:px-12 max-w-4xl mt-20 h-full flex flex-col justify-center pb-20">
                  <h1 className="text-4xl md:text-7xl font-extrabold mb-4 drop-shadow-2xl leading-tight text-white animate-in fade-in slide-in-from-bottom-4 duration-1000">
                      {movie.title}
                  </h1>
                  <p className="text-sm md:text-lg text-zinc-300 mb-8 drop-shadow-md line-clamp-3 md:line-clamp-2 max-w-2xl animate-in fade-in slide-in-from-bottom-5 duration-1000 delay-200">
                      {movie.overview}
                  </p>
                  <div className="flex gap-4 animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-300">
                        <Link href={`/movie/${movie.id}`}>
                            <Button size="lg" className="bg-zinc-100 text-zinc-950 hover:bg-white font-bold text-lg px-8 py-6 rounded-full transition-all hover:scale-105 shadow-lg shadow-white/10">
                                <Play className="h-5 w-5 mr-2 fill-zinc-950" /> Putar Film
                            </Button>
                        </Link>
                      <Button size="lg" variant="outline" className="bg-zinc-900/40 text-white border-zinc-700 hover:bg-zinc-800 hover:border-zinc-500 backdrop-blur-md font-bold text-lg px-8 py-6 rounded-full transition-all hover:scale-105">
                          <Info className="h-5 w-5 mr-2" /> Detail
                      </Button>
                  </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="left-4 opacity-0 group-hover:opacity-100 transition-opacity bg-black/20 border-none text-white h-12 w-12" />
        <CarouselNext className="right-4 opacity-0 group-hover:opacity-100 transition-opacity bg-black/20 border-none text-white h-12 w-12" />
      </Carousel>
    )
  }
  
// --- SECTION ROW ---
const SectionRow = ({ title, movies }) => {
    if (!movies || movies.length === 0) return null;
  
    return (
      <div className="mb-8 pl-6 md:pl-12 pr-6 relative group/section">
        <h2 className="text-white text-xl md:text-2xl font-bold mb-4 flex items-center gap-3">
          <div className="w-1 h-6 bg-zinc-600 rounded-full"></div> 
          {title}
        </h2>
        <Carousel
          opts={{ align: "start", loop: true, slidesToScroll: 4 }}
          className="w-full"
        >
          <CarouselContent className="-ml-4"> 
            {movies.map((movie) => (
              <CarouselItem key={movie.id} className="pl-4 basis-auto">
                <MovieCard movie={movie} />
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="absolute left-2 top-[55%] -translate-y-1/2 z-50 h-12 w-12 bg-black/60 border-zinc-700 text-white hover:bg-zinc-800 hover:text-white opacity-0 group-hover/section:opacity-100 transition-opacity disabled:opacity-0" />
          <CarouselNext className="absolute right-2 top-[55%] -translate-y-1/2 z-50 h-12 w-12 bg-black/60 border-zinc-700 text-white hover:bg-zinc-800 hover:text-white opacity-0 group-hover/section:opacity-100 transition-opacity disabled:opacity-0" />
        </Carousel>
      </div>
    );
  };

// --- VIEW UTAMA ---
export default function HomeView({ popular, topRated, upcoming, nowPlaying }) {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-zinc-700 selection:text-white">
      
      {/* NAVBAR STICKY DENGAN LOGO GAYA LAMA */}
      <nav className="sticky top-0 w-full z-50 flex items-center justify-between px-6 py-4 bg-zinc-950 border-b border-zinc-800 shadow-xl">
        
        {/* LOGO: MOV (Abu) + CLASS (Putih) */}
        <Link href="/">
            <h1 className="text-2xl md:text-3xl font-extrabold tracking-tighter cursor-pointer">
                <span className="text-zinc-400">MOV</span><span className="text-white">CLASS</span>
            </h1>
        </Link>

        <div className="flex items-center gap-4">
          <div className="relative hidden md:block">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-zinc-400" />
            <Input 
              placeholder="Cari film..." 
              className="pl-10 bg-zinc-900 border-zinc-800 text-zinc-200 w-[250px] h-9 rounded-full focus-visible:ring-zinc-500 placeholder:text-zinc-500" 
            />
          </div>
          <Button size="icon" variant="ghost" className="text-zinc-300 hover:bg-zinc-800 hover:text-white rounded-full">
            <User className="h-6 w-6" />
          </Button>
        </div>
      </nav>

      {/* HERO SECTION */}
      <HeroSlider movies={popular} />

      {/* CONTENT ROWS */}
      <div className="relative z-20 -mt-20 pb-20 space-y-8 bg-gradient-to-t from-zinc-950 to-transparent pt-20">
        <SectionRow title="Sedang Trending" movies={popular} />
        <SectionRow title="Paling Top Rating" movies={topRated} />
        <SectionRow title="Segera Tayang" movies={upcoming} />
        <SectionRow title="Bioskop Sekarang" movies={nowPlaying} />
      </div>

    </div>
  );
}