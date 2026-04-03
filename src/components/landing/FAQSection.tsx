import { HelpCircle } from "lucide-react";

const faqs = [
  {
    question: "Bagaimana cara mendaftar?",
    answer: "Klik tombol 'Mulai Belajar Sekarang' di halaman ini, lalu ikuti proses registrasi. Anda akan diminta mengisi data diri dan memilih program yang diinginkan.",
  },
  {
    question: "Apakah ada prasyarat untuk mengikuti program?",
    answer: "Setiap program memiliki tingkat kesulitan yang berbeda. Program beginner tidak memerlukan pengalaman sebelumnya, sedangkan intermediate dan advanced membutuhkan dasar tertentu.",
  },
  {
    question: "Berapa biaya pelatihan?",
    answer: "Biaya bervariasi tergantung program. Kami juga menyediakan opsi cicilan dan beasiswa untuk peserta berprestasi. Hubungi tim kami untuk informasi lebih lanjut.",
  },
  {
    question: "Apakah mendapatkan sertifikat setelah lulus?",
    answer: "Ya, semua peserta yang menyelesaikan program dan memenuhi persyaratan akan mendapatkan sertifikat yang diakui industri.",
  },
  {
    question: "Bagaimana format pembelajarannya?",
    answer: "Kami menawarkan fleksibilitas belajar online (live session + recording) dan offline di campus. Anda dapat memilih sesuai kebutuhan.",
  },
];

export function FAQSection() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Pertanyaan Umum
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Temukan jawaban untuk pertanyaan yang sering diajukan tentang program kami.
            </p>
          </div>
          
          {/* FAQ Items */}
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <FAQItem key={index} {...faq} />
            ))}
          </div>
          
          {/* Contact CTA */}
          <div className="text-center mt-12">
            <p className="text-gray-600 mb-4">Masih punya pertanyaan lain?</p>
            <a 
              href="mailto:hello@nextaksakarya.com"
              className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium"
            >
              Hubungi tim support kami
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

interface FAQItemProps {
  question: string;
  answer: string;
}

function FAQItem({ question, answer }: FAQItemProps) {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
      <div className="flex items-start gap-4">
        <HelpCircle className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">{question}</h3>
          <p className="text-gray-600 leading-relaxed">{answer}</p>
        </div>
      </div>
    </div>
  );
}
