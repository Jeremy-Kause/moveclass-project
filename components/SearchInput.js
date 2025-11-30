"use client"

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

export default function SearchInput() {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const handleSearch = (e) => {
    e.preventDefault(); // Mencegah reload halaman
    if (!query) return; // Kalau kosong, diam saja
    
    // Pindah ke halaman search dengan membawa kata kunci
    router.push(`/search?q=${encodeURIComponent(query)}`);
  };

  return (
    <form onSubmit={handleSearch} className="relative hidden md:block">
      <Search className="absolute left-3 top-2.5 h-4 w-4 text-zinc-400" />
      <Input 
        type="text"
        placeholder="Cari film..." 
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="pl-10 bg-zinc-900 border-zinc-800 text-zinc-200 w-[250px] h-9 rounded-full focus-visible:ring-zinc-500 placeholder:text-zinc-500" 
      />
    </form>
  );
}