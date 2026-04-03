import { ArrowRight, CheckCircle, Users, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      
      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-8 animate-fade-in">
            <CheckCircle className="w-4 h-4" />
            <span>Platform Pelatihan Terpercaya #1 di Indonesia</span>
          </div>
          
          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight animate-slide-up">
            Tingkatkan Skill Anda untuk{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
              Masa Depan yang Lebih Baik
            </span>
          </h1>
          
          {/* Subheading */}
          <p className="text-xl md:text-2xl text-gray-600 mb-10 max-w-3xl mx-auto animate-slide-up animation-delay-200">
            Bergabunglah dengan ribuan peserta lainnya dan akses pelatihan berkualitas dari mentor industri terbaik.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16 animate-slide-up animation-delay-400">
            <Button size="lg" className="w-full sm:w-auto group">
              Mulai Belajar Sekarang
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button variant="outline" size="lg" className="w-full sm:w-auto">
              Lihat Program
            </Button>
          </div>
          
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-8 border-t border-gray-200 animate-fade-in animation-delay-600">
            <StatItem 
              icon={<Users className="w-6 h-6 text-blue-600" />}
              value="10,000+"
              label="Peserta Aktif"
            />
            <StatItem 
              icon={<TrendingUp className="w-6 h-6 text-green-600" />}
              value="95%"
              label="Tingkat Kelulusan"
            />
            <StatItem 
              icon={<CheckCircle className="w-6 h-6 text-purple-600" />}
              value="50+"
              label="Program Pelatihan"
            />
            <StatItem 
              icon={<Users className="w-6 h-6 text-orange-600" />}
              value="20+"
              label="Mentor Ahli"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

interface StatItemProps {
  icon: React.ReactNode;
  value: string;
  label: string;
}

function StatItem({ icon, value, label }: StatItemProps) {
  return (
    <div className="text-center">
      <div className="flex justify-center mb-3">{icon}</div>
      <div className="text-3xl font-bold text-gray-900 mb-1">{value}</div>
      <div className="text-sm text-gray-600">{label}</div>
    </div>
  );
}
