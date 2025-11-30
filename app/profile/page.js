"use client"

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowLeft, LogOut, ChevronRight, UserCog, CreditCard, ShieldQuestion, Globe } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function ProfilePage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  // LOGIC LOGOUT
  const handleLogout = () => {
    setIsLoading(true);
    setTimeout(() => {
        document.cookie = "isLoggedIn=; max-age=0; path=/";
        router.push("/login"); 
        router.refresh(); 
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-white selection:text-black flex flex-col">
      
      {/* NAVBAR: Clean & Industrial */}
      <nav className="px-6 py-6 flex items-center justify-between border-b border-zinc-900 bg-black/50 backdrop-blur-md sticky top-0 z-50">
        <Link href="/">
            <Button variant="ghost" className="hover:bg-zinc-900 text-zinc-400 hover:text-white transition-colors p-0">
                <ArrowLeft className="w-5 h-5 mr-2" />
                <span className="font-medium">Kembali</span>
            </Button>
        </Link>
      </nav>

      <div className="flex-1 w-full max-w-lg mx-auto px-6 py-10 flex flex-col justify-between">
        
        {/* BAGIAN ATAS: Info Profil Simpel */}
        <div>
            <div className="flex flex-col items-center mb-10">
                {/* Foto dengan Border Putih Tipis */}
                <div className="relative mb-6 group">
                    <div className="w-28 h-28 rounded-full overflow-hidden border border-zinc-700 p-1 group-hover:border-white transition-colors duration-500">
                        <div className="w-full h-full rounded-full overflow-hidden relative">
                            <Image 
                                src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200&auto=format&fit=crop" 
                                alt="Profile" 
                                width={120}
                                height={120}
                                className="object-cover w-full h-full grayscale group-hover:grayscale-0 transition-all duration-500"
                            />
                        </div>
                    </div>
                    {/* Status Badge Minimalis */}
                    <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-white text-black text-[10px] font-bold px-2 py-0.5 rounded-full border border-black">
                        PRO
                    </div>
                </div>

                <h1 className="text-2xl font-bold tracking-tight mb-1">Zekkey</h1>
                <p className="text-zinc-500 text-sm font-mono">71241163 • Member</p>
            </div>

            {/* LIST MENU (Terstruktur) */}
            <div className="space-y-4">
                <p className="text-xs text-zinc-600 font-bold uppercase tracking-widest ml-1 mb-2">Akun</p>
                
                <div className="bg-zinc-900/30 border border-zinc-800 rounded-xl overflow-hidden divide-y divide-zinc-800/50">
                    <MenuRow icon={UserCog} label="Edit Profil" />
                    <MenuRow icon={CreditCard} label="Langganan" subLabel="Premium Aktif" />
                    <MenuRow icon={Globe} label="Bahasa Aplikasi" subLabel="Indonesia" />
                </div>

                <p className="text-xs text-zinc-600 font-bold uppercase tracking-widest ml-1 mb-2 mt-6">Lainnya</p>
                
                <div className="bg-zinc-900/30 border border-zinc-800 rounded-xl overflow-hidden divide-y divide-zinc-800/50">
                    <MenuRow icon={ShieldQuestion} label="Bantuan & Dukungan" />
                </div>
            </div>
        </div>

        {/* BAGIAN BAWAH: Tombol Keluar */}
        <div className="mt-10 mb-4">
            <Button 
                onClick={handleLogout} 
                disabled={isLoading}
                variant="outline"
                className="w-full h-12 bg-transparent border-zinc-800 text-zinc-400 hover:text-red-500 hover:bg-zinc-900/50 hover:border-red-900/30 transition-all duration-300 font-medium"
            >
                {isLoading ? "Memproses..." : (
                    <div className="flex items-center gap-2">
                        <LogOut className="w-4 h-4" /> Keluar
                    </div>
                )}
            </Button>
            <div className="text-center mt-6">
                <p className="text-[10px] text-zinc-700 font-mono">
                    MOVCLASS SYSTEM © 2024
                </p>
            </div>
        </div>

      </div>
    </div>
  );
}

// Sub-Component untuk Baris Menu biar kodenya rapi
function MenuRow({ icon: Icon, label, subLabel }) {
    return (
        <div className="flex items-center justify-between p-4 cursor-pointer hover:bg-white/5 transition-colors group">
            <div className="flex items-center gap-4">
                <Icon className="w-5 h-5 text-zinc-400 group-hover:text-white transition-colors" />
                <div>
                    <div className="text-sm font-medium text-zinc-200 group-hover:text-white transition-colors">{label}</div>
                    {subLabel && <div className="text-xs text-zinc-500">{subLabel}</div>}
                </div>
            </div>
            <ChevronRight className="w-4 h-4 text-zinc-700 group-hover:text-zinc-400 transition-colors" />
        </div>
    )
}