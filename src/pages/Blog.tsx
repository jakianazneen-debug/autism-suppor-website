import { Calendar, User, ArrowRight } from 'lucide-react';

export default function Blog() {
  const articles = [
    {
      title: 'অটিজম সচেতনতা মাস: প্রতিটি শিশু বিশেষ',
      author: 'ডাঃ সারা খান',
      date: '১৫ এপ্রিল, ২০২৪',
      category: 'সচেতনতা',
      excerpt: 'অটিজম সচেতনতা মাস আমাদের কথা বলার এবং ভুল ধারণা দূর করার সময়। প্রতিটি অটিস্টিক শিশু অনন্য এবং সম্মানের যোগ্য...',
      bgColor: 'from-blue-50 to-cyan-50'
    },
    {
      title: 'প্যারেন্টিং অটিস্টিক শিশু: আত্ম-যত্নের গুরুত্ব',
      author: 'রীমা ডাস',
      date: '১২ এপ্রিল, ২০২৪',
      category: 'প্যারেন্টিং',
      excerpt: 'আমরা আমাদের সন্তানের যত্নে এত মনোনিবেশ করি যে নিজেদের যত্ন নিই না। এই নিবন্ধে আমরা কথা বলি কিভাবে নিজের যত্ন নিতে হয়...',
      bgColor: 'from-pink-50 to-red-50'
    },
    {
      title: 'স্পিচ থেরাপি: কিভাবে এটি যোগাযোগে সহায়তা করে',
      author: 'লীনা পট্টনায়ক',
      date: '৮ এপ্রিল, ২০২৪',
      category: 'থেরাপি',
      excerpt: 'বক্তৃতা থেরাপি অটিস্টিক শিশুদের যোগাযোগ দক্ষতা উন্নত করতে কীভাবে সাহায্য করে সে সম্পর্কে জানুন...',
      bgColor: 'from-green-50 to-emerald-50'
    },
    {
      title: 'স্কুলের জন্য প্রস্তুত করা: একটি ধাপে ধাপে গাইড',
      author: 'প্রিয়া শর্মা',
      date: '৫ এপ্রিল, ২০২৪',
      category: 'শিক্ষা',
      excerpt: 'আপনার অটিস্টিক শিশুকে স্কুলের জন্য প্রস্তুত করা চ্যালেঞ্জিং হতে পারে। এখানে একটি ধাপে ধাপে গাইড রয়েছে...',
      bgColor: 'from-yellow-50 to-orange-50'
    },
    {
      title: 'মেলটাউন ম্যানেজমেন্ট: কার্যকর কৌশল',
      author: 'ডাঃ রাজ ভট্টাচার্য',
      date: '২ এপ্রিল, ২০২৪',
      category: 'আচরণ',
      excerpt: 'মেলটাউন অটিজমের একটি সাধারণ অংশ। এখানে আমরা শেয়ার করি কীভাবে সেগুলি কার্যকরভাবে পরিচালনা করতে হয়...',
      bgColor: 'from-purple-50 to-blue-50'
    },
    {
      title: 'সামাজিক গল্প কীভাবে সামাজিক দক্ষতা শেখায়',
      author: 'আয়শা খাতুন',
      date: '২৯ মার্চ, ২০২৪',
      category: 'সামাজিক দক্ষতা',
      excerpt: 'সামাজিক গল্প অটিস্টিক শিশুদের জটিল সামাজিক পরিস্থিতি বুঝতে একটি কার্যকর হাতিয়ার...',
      bgColor: 'from-red-50 to-pink-50'
    }
  ];

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-5xl font-bold text-purple-900 mb-12">অটিজম ব্লগ এবং নিবন্ধ</h1>

      <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-8 rounded-2xl mb-12">
        <h2 className="text-2xl font-bold text-purple-900 mb-4">সর্বশেষ নিবন্ধ এবং টিপস</h2>
        <p className="text-lg text-gray-700 mb-6">
          অটিজম সম্পর্কে জানুন, প্যারেন্টিং টিপস পান এবং সম্প্রদায়ের গল্প পড়ুন।
        </p>

        <div className="flex gap-4">
          <input
            type="text"
            placeholder="নিবন্ধ খুঁজুন..."
            className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-600 outline-none"
          />
          <button className="bg-purple-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-purple-700">
            খুঁজুন
          </button>
        </div>
      </div>

      {/* Category Filter */}
      <div className="mb-8 flex gap-3 flex-wrap">
        <button className="bg-purple-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-purple-700">সব</button>
        <button className="bg-white text-purple-600 border-2 border-purple-600 px-6 py-2 rounded-lg font-bold hover:bg-purple-50">সচেতনতা</button>
        <button className="bg-white text-blue-600 border-2 border-blue-600 px-6 py-2 rounded-lg font-bold hover:bg-blue-50">প্যারেন্টিং</button>
        <button className="bg-white text-green-600 border-2 border-green-600 px-6 py-2 rounded-lg font-bold hover:bg-green-50">থেরাপি</button>
      </div>

      {/* Articles Grid */}
      <div className="grid md:grid-cols-2 gap-8 mb-12">
        {articles.map((article, index) => (
          <div
            key={index}
            className={`bg-gradient-to-br ${article.bgColor} p-8 rounded-2xl shadow-lg hover:shadow-xl transition cursor-pointer`}
          >
            <div className="flex items-center gap-2 mb-3">
              <span className="bg-purple-600 text-white px-3 py-1 rounded-full text-sm font-bold">
                {article.category}
              </span>
            </div>

            <h3 className="text-xl font-bold text-gray-900 mb-4">{article.title}</h3>

            <p className="text-gray-700 mb-6">{article.excerpt}</p>

            <div className="space-y-3 mb-6 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <User size={16} />
                <span>{article.author}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar size={16} />
                <span>{article.date}</span>
              </div>
            </div>

            <button className="flex items-center gap-2 text-purple-600 font-bold hover:gap-4 transition">
              আরও পড়ুন <ArrowRight size={20} />
            </button>
          </div>
        ))}
      </div>

      {/* Featured Article */}
      <section className="bg-white p-8 rounded-2xl mb-12 shadow-lg border-4 border-purple-200">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-gradient-to-br from-purple-100 to-blue-100 p-8 rounded-lg flex items-center justify-center">
            <div className="text-8xl">⭐</div>
          </div>
          <div>
            <span className="bg-purple-600 text-white px-3 py-1 rounded-full text-sm font-bold">বৈশিষ্ট্যযুক্ত</span>
            <h3 className="text-3xl font-bold text-purple-900 mt-4 mb-4">
              অটিজম সম্পর্কে শীর্ষ ১০ মিথ্যা এবং সত্য
            </h3>
            <p className="text-lg text-gray-700 mb-6">
              অটিজম সম্পর্কে অনেক ভুল ধারণা এবং পৌরাণিক কাহিনী রয়েছে। এই নিবন্ধে আমরা সবচেয়ে সাধারণ মিথ্যাগুলি ভেঙে দিই এবং সত্য উন্মোচন করি।
            </p>
            <p className="text-sm text-gray-600 mb-6">লেখক: ডাঃ সারা খান | প্রকাশিত: ১৫ এপ্রিল, ২০২৪</p>
            <button className="flex items-center gap-2 bg-purple-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-purple-700">
              সম্পূর্ণ নিবন্ধ পড়ুন <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="bg-gradient-to-r from-purple-600 to-blue-600 text-white p-8 rounded-2xl">
        <h2 className="text-3xl font-bold mb-4">নিউজলেটার সাবস্ক্রাইব করুন</h2>
        <p className="text-lg mb-6">
          সর্বশেষ নিবন্ধ, টিপস এবং সম্প্রদায়ের খবর সরাসরি আপনার ইনবক্সে পান।
        </p>
        <div className="flex gap-3">
          <input
            type="email"
            placeholder="আপনার ইমেইল"
            className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none"
          />
          <button className="bg-white text-purple-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-100">
            সাবস্ক্রাইব করুন
          </button>
        </div>
      </section>
    </div>
  );
}