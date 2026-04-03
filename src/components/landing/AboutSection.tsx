import { Target, Award, Users } from "lucide-react";

export function AboutSection() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Tentang Kami
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Kami berkomitmen untuk menyediakan pelatihan berkualitas tinggi yang membantu Anda mencapai potensi maksimal.
            </p>
          </div>
          
          {/* Features Grid */}
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard
              icon={<Target className="w-8 h-8 text-blue-600" />}
              title="Fokus pada Praktik"
              description="Kurikulum dirancang dengan 80% praktik langsung untuk memastikan Anda siap menghadapi dunia kerja."
            />
            <FeatureCard
              icon={<Award className="w-8 h-8 text-green-600" />}
              title="Sertifikat Terakreditasi"
              description="Dapatkan sertifikat yang diakui industri setelah menyelesaikan program pelatihan."
            />
            <FeatureCard
              icon={<Users className="w-8 h-8 text-purple-600" />}
              title="Komunitas Supportif"
              description="Bergabung dengan komunitas pelajar yang saling mendukung dan berbagi pengetahuan."
            />
          </div>
          
          {/* Additional Info */}
          <div className="mt-16 grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-6">
                Mengapa Memilih NextAkSakarya?
              </h3>
              <ul className="space-y-4">
                <ListItem>Mentor dari industri teknologi terkemuka</ListItem>
                <ListItem>Update kurikulum sesuai kebutuhan industri</ListItem>
                <ListItem>Fleksibilitas belajar online dan offline</ListItem>
                <ListItem>Karir support dan job placement assistance</ListItem>
              </ul>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8">
              <div className="text-center">
                <div className="text-5xl font-bold text-blue-600 mb-2">5+</div>
                <div className="text-gray-600 mb-6">Tahun Pengalaman</div>
                <div className="text-5xl font-bold text-green-600 mb-2">2000+</div>
                <div className="text-gray-600">Alumni Berhasil</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

function FeatureCard({ icon, title, description }: FeatureCardProps) {
  return (
    <div className="group p-8 rounded-2xl border border-gray-100 hover:border-blue-200 hover:shadow-lg transition-all duration-300">
      <div className="mb-6 inline-flex p-3 bg-gray-50 rounded-xl group-hover:bg-blue-50 transition-colors">
        {icon}
      </div>
      <h3 className="text-xl font-semibold text-gray-900 mb-3">{title}</h3>
      <p className="text-gray-600 leading-relaxed">{description}</p>
    </div>
  );
}

function ListItem({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3">
      <svg className="w-6 h-6 text-green-500 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
      </svg>
      <span className="text-gray-700">{children}</span>
    </li>
  );
}
