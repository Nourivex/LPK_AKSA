import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Ahmad Rizki",
    role: "Frontend Developer",
    company: "Tech Startup",
    image: "AR",
    rating: 5,
    text: "Program Web Development di sini sangat komprehensif. Dari nol sekarang saya sudah bekerja sebagai frontend developer di startup ternama.",
  },
  {
    name: "Siti Nurhaliza",
    role: "UI/UX Designer",
    company: "Digital Agency",
    image: "SN",
    rating: 5,
    text: "Mentornya sangat berpengalaman dan materinya selalu update dengan industri terkini. Highly recommended!",
  },
  {
    name: "Budi Santoso",
    role: "Digital Marketing Specialist",
    company: "E-commerce Company",
    image: "BS",
    rating: 5,
    text: "Belajar digital marketing di sini membuka banyak peluang karir. Sekarang saya menangani campaign untuk brand besar.",
  },
];

export function TestimonialsSection() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Apa Kata Mereka?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Dengar langsung dari alumni kami tentang pengalaman mereka belajar di NextAkSakarya.
            </p>
          </div>
          
          {/* Testimonials Grid */}
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={index} {...testimonial} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

interface TestimonialCardProps {
  name: string;
  role: string;
  company: string;
  image: string;
  rating: number;
  text: string;
}

function TestimonialCard({ name, role, company, image, rating, text }: TestimonialCardProps) {
  return (
    <div className="bg-gray-50 rounded-2xl p-8 hover:shadow-lg transition-shadow duration-300">
      {/* Rating */}
      <div className="flex gap-1 mb-4">
        {[...Array(rating)].map((_, i) => (
          <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
        ))}
      </div>
      
      {/* Text */}
      <p className="text-gray-700 mb-6 leading-relaxed italic">"{text}"</p>
      
      {/* Author */}
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-semibold">
          {image}
        </div>
        <div>
          <div className="font-semibold text-gray-900">{name}</div>
          <div className="text-sm text-gray-600">{role}</div>
          <div className="text-sm text-gray-500">{company}</div>
        </div>
      </div>
    </div>
  );
}
