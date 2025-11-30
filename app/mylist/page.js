"use client"

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Trash2, Heart } from "lucide-react";

export default function MyListPage() {
  const [movies, setMovies] = useState([]);
  const [mounted, setMounted] = useState(false);

  // 1. Ambil data dari LocalStorage saat halaman dibuka
  useEffect(() => {
    setMounted(true);
    const saved = JSON.parse(localStorage.getItem("watchlist") || "[]");
    setMovies(saved);
  }, []);

  // 2. Fungsi Hapus Film
  const removeMovie = (id) => {
    const updated = movies.filter(m => m.id !== id);
    setMovies(updated);
    localStorage.setItem("watchlist", JSON.stringify(updated));
    // Kirim sinyal update agar tombol di halaman lain berubah
    window.dispatchEvent(new Event("storage"));
  };

  if (!mounted) return null; 

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-red-900 selection:text-white pb-20">
      
        {/* HEADER */}
        <div className="sticky top-0 z-40 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-900 py-4 px-6 md:px-12 flex items-center justify-between">
             <div className="flex items-center gap-4">
                <Link href="/">
                    <Button variant="ghost" size="icon" className="rounded-full text-zinc-400 hover:text-white hover:bg-white/10">
                        <ArrowLeft className="h-6 w-6" />
                    </Button>
                </Link>
                <h1 className="text-xl md:text-2xl font-bold flex items-center gap-2">
                    Daftar Saya 
                    <span className="text-zinc-500 text-sm font-normal">({movies.length})</span>
                </h1>
            </div>
            
            <div className="font-extrabold text-xl tracking-tighter hidden md:block">
                <span className="text-zinc-600">MOV</span>CLASS
            </div>
        </div>

        {/* KONTEN LIST */}
        <div className="container mx-auto px-6 pt-8">
            {movies.length > 0 ? (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-y-8">
                    {movies.map((movie) => {
                        const imageUrl = movie.poster_path 
                          ? `${process.env.NEXT_PUBLIC_TMDB_IMAGE_URL}/w500${movie.poster_path}`
                          : "https://placehold.co/500x750?text=No+Poster";

                        return (
                            <div key={movie.id} className="group relative animate-in fade-in zoom-in duration-300">
                                 {/* KARTU FILM */}
                                 <Link href={`/movie/${movie.id}`} className="block relative aspect-[2/3] w-full rounded-xl overflow-hidden bg-zinc-900 ring-1 ring-white/10 transition-all duration-300 group-hover:ring-2 group-hover:ring-white group-hover:scale-105 group-hover:z-10 shadow-lg">
                                    <Image 
                                        src={imageUrl}
                                        alt={movie.title}
                                        fill
                                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                                 </Link>

                                 {/* INFO DI BAWAH KARTU */}
                                 <div className="mt-3 flex justify-between items-start">
                                    <h3 className="text-sm font-semibold text-zinc-300 truncate w-3/4 group-hover:text-white transition-colors">{movie.title}</h3>
                                    
                                    {/* TOMBOL SAMPAH (Hapus) */}
                                    <button 
                                        onClick={(e) => {
                                            e.preventDefault(); 
                                            removeMovie(movie.id);
                                        }}
                                        className="text-zinc-500 hover:text-red-500 transition-colors"
                                        title="Hapus"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                 </div>
                            </div>
                        );
                    })}
                </div>
            ) : (
                // TAMPILAN JIKA KOSONG
                <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4 animate-in fade-in slide-in-from-bottom-4">
                    <div className="bg-zinc-900/50 p-8 rounded-full mb-6 ring-1 ring-zinc-800">
                        <Heart className="h-12 w-12 text-zinc-700" />
                    </div>
                    <h2 className="text-2xl font-bold mb-2">Belum ada film tersimpan.</h2>
                    <p className="text-zinc-400 mb-8 max-w-md">
                        Klik tombol (+) "Daftar Saya" pada film yang kamu suka untuk menyimpannya di sini.
                    </p>
                    <Link href="/">
                        <Button className="bg-white text-black hover:bg-zinc-200 font-bold px-8 h-12 rounded-full">
                            Mulai Menjelajah
                        </Button>
                    </Link>
                </div>
            )}
        </div>
    </div>
  );
}