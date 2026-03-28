import { BarChart, TrendingUp, Award } from 'lucide-react';

export default function ProgressTracker() {
  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-5xl font-bold text-purple-900 mb-12">অগ্রগতি ট্র্যাকার</h1>

      <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-8 rounded-2xl mb-12">
        <h2 className="text-2xl font-bold text-purple-900 mb-4">আপনার শিশুর উন্নতি ট্র্যাক করুন</h2>
        <p className="text-lg text-gray-700">
          লগইন করে আপনার শিশুর দৈনিক অগ্রগতি, মেজাজ এবং থেরাপি সেশন ট্র্যাক করুন।
        </p>
      </div>

      {/* Login Section */}
      <div className="grid md:grid-cols-2 gap-8 mb-12">
        <div className="bg-white p-8 rounded-2xl shadow-lg">
          <h3 className="text-2xl font-bold text-purple-900 mb-6">লগইন</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-gray-700 font-bold mb-2">ইমেইল</label>
              <input
                type="email"
                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-purple-600 outline-none"
                placeholder="আপনার ইমেইল"
              />
            </div>
            <div>
              <label className="block text-gray-700 font-bold mb-2">পাসওয়ার্ড</label>
              <input
                type="password"
                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-purple-600 outline-none"
                placeholder="আপনার পাসওয়ার্ড"
              />
            </div>
            <button className="w-full bg-purple-600 text-white py-3 rounded-lg font-bold hover:bg-purple-700">
              লগইন করুন
            </button>
            <p className="text-center text-gray-600">
              অ্যাকাউন্ট নেই? <span className="text-purple-600 font-bold cursor-pointer">সাইন আপ করুন</span>
            </p>
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-blue-50 p-8 rounded-2xl shadow-lg">
          <h3 className="text-2xl font-bold text-purple-900 mb-6">ট্র্যাকার বৈশিষ্ট্য</h3>
          <div className="space-y-4">
            <div className="flex gap-3">
              <div className="text-3xl">📊</div>
              <div>
                <h4 className="font-bold text-gray-800">দৈনিক মেজাজ ট্র্যাকার</h4>
                <p className="text-sm text-gray-600">প্রতিদিন আপনার শিশুর মেজাজ রেকর্ড করুন</p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="text-3xl">📈</div>
              <div>
                <h4 className="font-bold text-gray-800">দক্ষতা উন্নয়ন চার্ট</h4>
                <p className="text-sm text-gray-600">নতুন দক্ষতা শেখার অগ্রগতি দেখুন</p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="text-3xl">🎯</div>
              <div>
                <h4 className="font-bold text-gray-800">থেরাপি নোট</h4>
                <p className="text-sm text-gray-600">থেরাপি সেশন এবং প্রতিক্রিয়া রেকর্ড করুন</p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="text-3xl">🏆</div>
              <div>
                <h4 className="font-bold text-gray-800">মাইলস্টোন উদযাপন</h4>
                <p className="text-sm text-gray-600">প্রতিটি জয় উদযাপন এবং ট্র্যাক করুন</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sample Dashboard */}
      <section className="bg-white p-8 rounded-2xl mb-12 shadow-lg">
        <h2 className="text-3xl font-bold text-purple-900 mb-8">নমুনা ড্যাশবোর্ড</h2>
        
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-6 rounded-lg">
            <div className="flex items-center gap-3 mb-4">
              <BarChart className="text-blue-600" size={28} />
              <h3 className="font-bold text-lg text-gray-900">এই সপ্তাহের মেজাজ</h3>
            </div>
            <div className="text-4xl font-bold text-blue-600 mb-2">😊 8.5/10</div>
            <p className="text-gray-600">গড় মেজাজ স্কোর</p>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-6 rounded-lg">
            <div className="flex items-center gap-3 mb-4">
              <TrendingUp className="text-green-600" size={28} />
              <h3 className="font-bold text-lg text-gray-900">দক্ষতা অগ্রগতি</h3>
            </div>
            <div className="text-4xl font-bold text-green-600 mb-2">75%</div>
            <p className="text-gray-600">এই মাসে উন্নতি</p>
          </div>

          <div className="bg-gradient-to-br from-yellow-50 to-orange-50 p-6 rounded-lg">
            <div className="flex items-center gap-3 mb-4">
              <Award className="text-orange-600" size={28} />
              <h3 className="font-bold text-lg text-gray-900">মাইলস্টোন</h3>
            </div>
            <div className="text-4xl font-bold text-orange-600 mb-2">12</div>
            <p className="text-gray-600">এই মাসে অর্জিত</p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-blue-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg text-gray-900 mb-4">🎯 সাম্প্রতিক লক্ষ্য</h3>
            <div className="space-y-3">
              <div className="bg-white p-3 rounded flex justify-between items-center">
                <span className="text-gray-700">স্কুলে থাকা ছাড়া আত্মবিশ্বাসী</span>
                <span className="text-lg">80%</span>
              </div>
              <div className="bg-white p-3 rounded flex justify-between items-center">
                <span className="text-gray-700">নতুন সামাজিক দক্ষতা</span>
                <span className="text-lg">60%</span>
              </div>
              <div className="bg-white p-3 rounded flex justify-between items-center">
                <span className="text-gray-700">আত্ম-নিয়ন্ত্রণ উন্নত করা</span>
                <span className="text-lg">70%</span>
              </div>
            </div>
          </div>

          <div className="bg-green-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg text-gray-900 mb-4">📅 এই সপ্তাহের থেরাপি</h3>
            <div className="space-y-3">
              <div className="bg-white p-3 rounded">
                <p className="font-bold text-gray-800">সোমবার - বক্তৃতা থেরাপি ✓</p>
                <p className="text-sm text-gray-600">ভাল অগ্রগতি, উচ্চারণ উন্নত হচ্ছে</p>
              </div>
              <div className="bg-white p-3 rounded">
                <p className="font-bold text-gray-800">বুধবার - ব্যবসায়িক থেরাপি ✓</p>
                <p className="text-sm text-gray-600">সূক্ষ্ম মোটর দক্ষতা দ্রুত উন্নত হচ্ছে</p>
              </div>
              <div className="bg-white p-3 rounded">
                <p className="font-bold text-gray-800">শুক্রবার - আচরণগত থেরাপি</p>
                <p className="text-sm text-gray-600">পরের সপ্তাহে নির্ধারিত</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How to Use */}
      <section className="bg-white p-8 rounded-2xl shadow-lg">
        <h2 className="text-3xl font-bold text-purple-900 mb-8">ট্র্যাকার কীভাবে ব্যবহার করবেন</h2>
        <div className="space-y-4">
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg text-blue-900 mb-2">1️⃣ প্রতিদিন মেজাজ রেকর্ড করুন</h3>
            <p className="text-gray-700">প্রতিদিন সকাল এবং সন্ধ্যায় আপনার শিশুর মেজাজ রেকর্ড করুন প্যাটার্ন সনাক্ত করতে।</p>
          </div>

          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg text-green-900 mb-2">2️⃣ থেরাপি নোট যোগ করুন</h3>
            <p className="text-gray-700">প্রতিটি থেরাপি সেশনের পরে নোট যোগ করুন এবং অগ্রগতি ট্র্যাক করুন।</p>
          </div>

          <div className="bg-gradient-to-r from-yellow-50 to-orange-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg text-yellow-900 mb-2">3️⃣ দক্ষতা আপডেট করুন</h3>
            <p className="text-gray-700">নতুন দক্ষতা যোগ করুন এবং বিদ্যমান দক্ষতার অগ্রগতি আপডেট করুন।</p>
          </div>

          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg text-purple-900 mb-2">4️⃣ প্রবণতা বিশ্লেষণ করুন</h3>
            <p className="text-gray-700">সাপ্তাহিক এবং মাসিক প্রবণতা দেখুন এবং আপনার থেরাপি পদ্ধতি সামঞ্জস্য করুন।</p>
          </div>
        </div>
      </section>
    </div>
  );
}