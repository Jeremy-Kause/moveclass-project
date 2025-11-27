"use client"

import { Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export default function TrailerButton({ videos }) {
  // Cari video yang tipenya "Trailer" dan dari "YouTube"
  const trailer = videos?.find(
    (vid) => vid.type === "Trailer" && vid.site === "YouTube"
  );

  // Jika tidak ada trailer, tombol dimatikan
  if (!trailer) {
    return (
      <Button disabled size="lg" className="bg-zinc-800 text-zinc-500 rounded-full px-8 h-12">
         <Play className="w-5 h-5 mr-2" /> Trailer Tidak Tersedia
      </Button>
    );
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button 
            size="lg" 
            className="bg-white text-black hover:bg-zinc-200 font-bold rounded-full px-8 h-12 text-lg shadow-[0_0_20px_rgba(255,255,255,0.3)] transition-transform hover:scale-105"
        >
            <Play className="w-5 h-5 mr-2 fill-black" /> Tonton Trailer
        </Button>
      </DialogTrigger>
      
      {/* Isi Popup Video */}
      <DialogContent className="bg-zinc-950 border-zinc-800 sm:max-w-[800px] p-0 overflow-hidden">
        <DialogHeader className="sr-only"> {/* sr-only untuk aksesibilitas tapi hidden */}
            <DialogTitle>Trailer Video</DialogTitle>
        </DialogHeader>
        <div className="relative aspect-video w-full">
            <iframe
                width="100%"
                height="100%"
                src={`https://www.youtube.com/embed/${trailer.key}?autoplay=1`}
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
            ></iframe>
        </div>
      </DialogContent>
    </Dialog>
  );
}