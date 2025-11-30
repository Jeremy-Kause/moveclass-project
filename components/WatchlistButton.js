"use client"

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Plus, Check } from "lucide-react";

export default function WatchlistButton({ movie, type = "normal" }) {
  const [isSaved, setIsSaved] = useState(false);

  // 1. Cek saat loading awal: Film ini udah disimpen belum?
  useEffect(() => {
    const savedMovies = JSON.parse(localStorage.getItem("watchlist") || "[]");
    const exists = savedMovies.some((m) => m.id === movie.id);
    setIsSaved(exists);
  }, [movie.id]);

  // 2. Fungsi Tombol Diklik
  const handleToggle = () => {
    // Ambil data lama
    const savedMovies = JSON.parse(localStorage.getItem("watchlist") || "[]");

    if (isSaved) {
      // KALAU SUDAH ADA -> HAPUS
      const filtered = savedMovies.filter((m) => m.id !== movie.id);
      localStorage.setItem("watchlist", JSON.stringify(filtered));
      setIsSaved(false);
    } else {
      // KALAU BELUM ADA -> TAMBAH
      // Simpan data penting saja biar hemat storage
      const movieToSave = {
        id: movie.id,
        title: movie.title,
        poster_path: movie.poster_path,
        release_date: movie.release_date,
        vote_average: movie.vote_average
      };
      
      savedMovies.push(movieToSave);
      localStorage.setItem("watchlist", JSON.stringify(savedMovies));
      setIsSaved(true);
    }
    
    // Trigger event biar navbar atau halaman lain tau ada perubahan (opsional tapi bagus)
    window.dispatchEvent(new Event("storage"));
  };

  // 3. TAMPILAN (Ada 2 varian: buat Hero dan buat Detail Biasa)
  if (type === "hero") {
    return (
      <Button 
        size="lg" 
        onClick={handleToggle}
        className={`h-12 md:h-14 px-8 text-lg font-bold rounded-md backdrop-blur-md transition-all hover:scale-105 border border-zinc-500
            ${isSaved ? "bg-green-600 text-white border-none hover:bg-green-700" : "bg-black/50 text-white hover:bg-black/70"}
        `}
      >
        {isSaved ? <Check className="h-6 w-6 mr-2" /> : <Plus className="h-6 w-6 mr-2" />}
        {isSaved ? "Tersimpan" : "Daftar Saya"}
      </Button>
    );
  }

  // Tampilan Default (Kecil untuk halaman detail)
  return (
    <Button
      onClick={handleToggle}
      variant="outline"
      className={`rounded-full h-12 px-6 border-zinc-700 hover:text-white transition-all
         ${isSaved ? "bg-green-900/50 text-green-400 border-green-700" : "bg-black/50 text-zinc-300 hover:bg-zinc-800"}
      `}
    >
        {isSaved ? <Check className="w-5 h-5 mr-2" /> : <Plus className="w-5 h-5 mr-2" />}
        {isSaved ? "Di Daftar" : "Daftar Saya"}
    </Button>
  );
}