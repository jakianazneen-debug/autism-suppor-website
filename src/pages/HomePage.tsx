import { ArrowRight, Heart } from 'lucide-react';

export default function HomePage({ setCurrentPage }: { setCurrentPage: (page: string) => void }) {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-100 via-blue-50 to-pink-50 py-20 rounded-3xl mb-12">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl font-bold text-purple-900 mb-6">
                অটিজম সচেতনতা ও সহায়তা
              </h1>
              <p className="text-lg text-gray-700 mb-8">
                শেখা, থেরাপি এবং সম্প্রদায়ের মাধ্যমে অটিস্টিক শিশুদের সমর্থন করুন
              </p>
              <div className="flex gap-4 flex-wrap">
                <button
                  onClick={() => setCurrentPage('about')}
                  className="bg-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-purple-700 flex items-center gap-2"
                >
                  অটিজম সম্পর্কে জানুন <ArrowRight size={20} />
                </button>
                <button
                  onClick={() => setCurrentPage('therapy')}
                  className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 flex items-center gap-2"
                >
                  সহায়তা খুঁজুন <Heart size={20} />
                </button>
              </div>
            </div>
            <div className="text-center">
              <div className="bg-white p-12 rounded-3xl shadow-lg">
                <div className="text-9xl mb-4">🧩</div>
                <p className="text-2xl font-bold text-purple-900">প্রতিটি শিশু অনন্য এবং বিশেষ</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-20 bg-white rounded-3xl mb-12">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-purple-900 mb-16">আমাদের প্রধান সেবা</h2>
          <div className="grid md:grid-cols-4 gap-8">
            <button 
              onClick={() => setCurrentPage('parents')}
              className="bg-gradient-to-br from-pink-50 to-red-50 p-8 rounded-2xl hover:shadow-lg transition text-left"
            >
              <div className="text-5xl mb-4">👨‍👩‍👧</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">পিতামাতাদের জন্য</h3>
              <p className="text-gray-600">প্যারেন্টিং টিপস এবং দৈনিক নির্দেশিকা</p>
            </button>

            <button 
              onClick={() => setCurrentPage('teachers')}
              className="bg-gradient-to-br from-blue-50 to-cyan-50 p-8 rounded-2xl hover:shadow-lg transition text-left"
            >
              <div className="text-5xl mb-4">👩‍🏫</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">শিক্ষকদের জন্য</h3>
              <p className="text-gray-600">ক্লাসরুম কৌশল এবং অন্তর্ভুক্তিমূলক শিক্ষা</p>
            </button>

            <button 
              onClick={() => setCurrentPage('activities')}
              className="bg-gradient-to-br from-yellow-50 to-orange-50 p-8 rounded-2xl hover:shadow-lg transition text-left"
            >
              <div className="text-5xl mb-4">🎨</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">শেখার ক্রিয়াকলাপ</h3>
              <p className="text-gray-600">শিশুদের জন্য মজাদার খেলা এবং কার্যক্রম</p>
            </button>

            <button 
              onClick={() => setCurrentPage('tools')}
              className="bg-gradient-to-br from-green-50 to-emerald-50 p-8 rounded-2xl hover:shadow-lg transition text-left"
            >
              <div className="text-5xl mb-4">🛠️</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">বিশেষ সরঞ্জাম</h3>
              <p className="text-gray-600">শান্ত করার সরঞ্জাম এবং সময়সূচী</p>
            </button>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-20 bg-purple-900 text-white rounded-3xl mb-12">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-12 text-center">
            <div>
              <div className="text-5xl font-bold mb-2">১০০+</div>
              <p className="text-xl">শিক্ষামূলক সংস্থান</p>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">৫০+</div>
              <p className="text-xl">থেরাপি গাইড এবং টিপস</p>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">১০,০০০+</div>
              <p className="text-xl">সহায়ক পিতামাতা</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-3xl">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-8">আজই শুরু করুন</h2>
          <p className="text-xl mb-8">আপনার যাত্রার অংশ হন এবং আমাদের সম্প্রদায়ে যোগ দিন</p>
          <div className="flex gap-4 justify-center flex-wrap">
            <button 
              onClick={() => setCurrentPage('resources')}
              className="bg-white text-purple-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100"
            >
              সংস্থান ডাউনলোড করুন
            </button>
            <button 
              onClick={() => setCurrentPage('community')}
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-purple-600"
            >
              সম্প্রদায়ে যোগ দিন
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}