import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { User } from "lucide-react"; 

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-6 md:px-12 py-5 absolute top-0 w-full z-50">
      
      {/* KIRI: Logo */}
      <div className="flex items-center gap-8">
        <Link href="/" className="text-3xl font-extrabold tracking-tighter cursor-pointer drop-shadow-md">
            <span className="text-zinc-500">MOV</span><span className="text-white">CLASS</span>
        </Link>
        
        {/* MENU TENGAH */}
        <div className="hidden md:flex gap-6">
            <Link href="/" className="text-sm font-medium text-zinc-300 hover:text-white transition-colors">
                Home
            </Link>
            <Link href="/mylist" className="text-sm font-medium text-zinc-300 hover:text-white transition-colors">
                Daftar Saya
            </Link>
        </div>
      </div>

      {/* KANAN: Tombol User -> Profile */}
      <div className="flex gap-4">
        
        {/* INI BAGIAN YANG DITAMBAH: Link ke Profile */}
        <Link href="/profile">
            <Button variant="ghost" size="icon" className="text-white hover:bg-white/10 rounded-full transition-colors">
                <User className="w-6 h-6" />
            </Button>
        </Link>

      </div>
    </nav>
  );
}