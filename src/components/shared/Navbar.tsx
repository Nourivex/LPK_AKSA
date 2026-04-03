import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center">
              <span className="text-white font-bold text-xl">N</span>
            </div>
            <span className="text-xl font-bold text-gray-900">NextAkSakarya</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#about" className="text-gray-600 hover:text-blue-600 transition-colors font-medium">
              Tentang
            </a>
            <a href="#programs" className="text-gray-600 hover:text-blue-600 transition-colors font-medium">
              Program
            </a>
            <a href="#testimonials" className="text-gray-600 hover:text-blue-600 transition-colors font-medium">
              Testimoni
            </a>
            <a href="#faq" className="text-gray-600 hover:text-blue-600 transition-colors font-medium">
              FAQ
            </a>
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            <Button variant="ghost">Login</Button>
            <Button>Daftar Sekarang</Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-gray-600 hover:text-gray-900"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-100">
            <div className="flex flex-col gap-4">
              <a href="#about" className="text-gray-600 hover:text-blue-600 transition-colors font-medium py-2">
                Tentang
              </a>
              <a href="#programs" className="text-gray-600 hover:text-blue-600 transition-colors font-medium py-2">
                Program
              </a>
              <a href="#testimonials" className="text-gray-600 hover:text-blue-600 transition-colors font-medium py-2">
                Testimoni
              </a>
              <a href="#faq" className="text-gray-600 hover:text-blue-600 transition-colors font-medium py-2">
                FAQ
              </a>
              <div className="flex flex-col gap-2 pt-4 border-t border-gray-100">
                <Button variant="ghost" className="w-full">Login</Button>
                <Button className="w-full">Daftar Sekarang</Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
