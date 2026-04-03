import { Code, Palette, TrendingUp, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";

const programs = [
  {
    icon: <Code className="w-8 h-8" />,
    title: "Web Development",
    description: "Full-stack development dengan React, Node.js, dan teknologi modern lainnya.",
    color: "blue",
    duration: "12 Minggu",
    level: "Beginner - Advanced",
  },
  {
    icon: <Palette className="w-8 h-8" />,
    title: "UI/UX Design",
    description: "Desain pengalaman pengguna yang menarik dengan Figma dan prinsip design thinking.",
    color: "purple",
    duration: "8 Minggu",
    level: "All Levels",
  },
  {
    icon: <TrendingUp className="w-8 h-8" />,
    title: "Digital Marketing",
    description: "Strategi pemasaran digital, SEO, SEM, dan social media marketing.",
    color: "green",
    duration: "10 Minggu",
    level: "Beginner - Intermediate",
  },
  {
    icon: <Shield className="w-8 h-8" />,
    title: "Cyber Security",
    description: "Keamanan siber, ethical hacking, dan proteksi sistem informasi.",
    color: "red",
    duration: "14 Minggu",
    level: "Intermediate - Advanced",
  },
];

export function ProgramsSection() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Program Kami
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Pilih program yang sesuai dengan tujuan karir Anda dan mulai perjalanan belajar hari ini.
            </p>
          </div>
          
          {/* Programs Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {programs.map((program, index) => (
              <ProgramCard key={index} {...program} />
            ))}
          </div>
          
          {/* CTA */}
          <div className="text-center mt-12">
            <Button size="lg" variant="outline">
              Lihat Semua Program
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

interface ProgramCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  color: string;
  duration: string;
  level: string;
}

function ProgramCard({ icon, title, description, color, duration, level }: ProgramCardProps) {
  const colorClasses: Record<string, string> = {
    blue: "bg-blue-50 text-blue-600 group-hover:bg-blue-100",
    purple: "bg-purple-50 text-purple-600 group-hover:bg-purple-100",
    green: "bg-green-50 text-green-600 group-hover:bg-green-100",
    red: "bg-red-50 text-red-600 group-hover:bg-red-100",
  };
  
  return (
    <div className="group bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100">
      <div className={`inline-flex p-4 rounded-xl mb-6 ${colorClasses[color]} transition-colors`}>
        {icon}
      </div>
      
      <h3 className="text-2xl font-bold text-gray-900 mb-3">{title}</h3>
      <p className="text-gray-600 mb-6 leading-relaxed">{description}</p>
      
      <div className="flex items-center gap-4 mb-6">
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {duration}
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
          </svg>
          {level}
        </div>
      </div>
      
      <Button variant="outline" className="w-full group-hover:bg-gray-50">
        Pelajari Lebih Lanjut
      </Button>
    </div>
  );
}
