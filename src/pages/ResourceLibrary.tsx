import { Download, FileText, Printer, BookOpen } from 'lucide-react';

export default function ResourceLibrary() {
  const resources = [
    {
      title: 'মুদ্রণযোগ্য ওয়ার্কশিট',
      description: 'বাড়ি এবং স্কুলের জন্য শিক্ষামূলক ওয়ার্কশিট',
      icon: Printer,
      items: [
        'রঙ এবং সংখ্যা শেখার পাতা',
        'আকৃতি স্বীকৃতি কার্যকলাপ',
        'আবেগ সনাক্তকরণ পত্র',
        'মিনি-প্রজেক্ট টেমপ্লেট'
      ],
      bgColor: 'from-yellow-50 to-orange-50'
    },
    {
      title: 'ভিজ্যুয়াল শিডিউল কার্ড',
      description: 'দৈনিক রুটিন এবং সময়সূচী পরিচালনা করুন',
      icon: FileText,
      items: [
        'দৈনিক রুটিন কার্ড',
        'সময় রূপান্তর সতর্কতা',
        'সিকোয়েন্সিং কার্ড',
        'সময় নির্দেশ ভিজ্যুয়াল'
      ],
      bgColor: 'from-blue-50 to-cyan-50'
    },
    {
      title: 'যোগাযোগ কার্ড',
      description: 'অ-মৌখিক যোগাযোগ সমর্থন',
      icon: BookOpen,
      items: [
        'প্রয়োজন প্রকাশ কার্ড',
        'আবেগ যোগাযোগ বোর্ড',
        'হ্যাঁ/না চার্ট',
        'পছন্দ পত্র'
      ],
      bgColor: 'from-green-50 to-emerald-50'
    },
    {
      title: 'অটিজম গাইড PDF',
      description: 'বিস্তারিত তথ্য এবং টিপস গাইড',
      icon: Download,
      items: [
        'শুরু করার গাইড',
        'পিতামাতার হ্যান্ডবুক',
        'শিক্ষক সম্পদ গাইড',
        'অটিজম মিথ্যা বনাম সত্য'
      ],
      bgColor: 'from-purple-50 to-pink-50'
    }
  ];

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-5xl font-bold text-purple-900 mb-12">সংস্থান লাইব্রেরি</h1>

      <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-8 rounded-2xl mb-12">
        <h2 className="text-2xl font-bold text-purple-900 mb-4">বিনামূল্যে ডাউনলোডযোগ্য সংস্থান</h2>
        <p className="text-lg text-gray-700">
          আমাদের সম্পূর্ণ সংস্থান লাইব্রেরিতে অটিস্টিক শিশুদের সমর্থন করার জন্য প্রয়োজনীয় সবকিছু রয়েছে।
        </p>
      </div>

      {/* Resources Grid */}
      <div className="grid md:grid-cols-2 gap-8 mb-12">
        {resources.map((resource, index) => {
          const IconComponent = resource.icon;
          return (
            <div
              key={index}
              className={`bg-gradient-to-br ${resource.bgColor} p-8 rounded-2xl shadow-lg`}
            >
              <div className="flex items-center gap-4 mb-6">
                <IconComponent className="text-purple-600" size={40} />
                <h3 className="text-2xl font-bold text-gray-900">{resource.title}</h3>
              </div>
              <p className="text-gray-700 mb-6 font-semibold">{resource.description}</p>
              <div className="bg-white/60 p-4 rounded-lg space-y-2">
                {resource.items.map((item, itemIndex) => (
                  <div key={itemIndex} className="flex items-center gap-2 text-gray-700">
                    <span className="text-blue-600 font-bold">📄</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <button className="mt-6 w-full bg-purple-600 text-white py-2 px-4 rounded-lg font-bold hover:bg-purple-700 transition flex items-center justify-center gap-2">
                <Download size={20} />
                ডাউনলোড করুন
              </button>
            </div>
          );
        })}
      </div>

      {/* Featured Resources */}
      <section className="bg-white p-8 rounded-2xl mb-12 shadow-lg">
        <h2 className="text-3xl font-bold text-purple-900 mb-8">বিশেষ সংস্থান সংগ্রহ</h2>
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-red-50 to-orange-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg text-red-900 mb-2">🎯 স্কুল রেডিনেস গাইড</h3>
            <p className="text-gray-700 mb-4">আপনার অটিস্টিক শিশুকে স্কুলের জন্য প্রস্তুত করতে সম্পূর্ণ গাইড।</p>
            <button className="bg-red-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-red-700">ডাউনলোড</button>
          </div>

          <div className="bg-gradient-to-r from-green-50 to-teal-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg text-green-900 mb-2">🎨 সৃজনশীল শিল্পকলা প্যাক</h3>
            <p className="text-gray-700 mb-4">৫০+ রঙ করার পাতা এবং শিল্প টেমপ্লেট।</p>
            <button className="bg-green-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-green-700">ডাউনলোড</button>
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg text-blue-900 mb-2">🧠 সামাজিক গল্প সংগ্রহ</h3>
            <p className="text-gray-700 mb-4">সামাজিক পরিস্থিতি এবং আচরণ প্রত্যাশা শেখার জন্য ২০টি সামাজিক গল্প।</p>
            <button className="bg-blue-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-blue-700">ডাউনলোড</button>
          </div>

          <div className="bg-gradient-to-r from-yellow-50 to-orange-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg text-yellow-900 mb-2">🎯 থেরাপি হোম প্রোগ্রাম</h3>
            <p className="text-gray-700 mb-4">থেরাপিস্টদের দ্বারা সুপারিশকৃত বাড়িতে অনুশীলনের জন্য ক্রিয়াকলাপ।</p>
            <button className="bg-yellow-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-yellow-700">ডাউনলোড</button>
          </div>
        </div>
      </section>

      {/* How to Use Section */}
      <section className="bg-white p-8 rounded-2xl shadow-lg">
        <h2 className="text-3xl font-bold text-purple-900 mb-8">এই সংস্থানগুলি কীভাবে ব্যবহার করবেন</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-blue-50 p-6 rounded-lg">
            <div className="text-4xl mb-3">1️⃣</div>
            <h3 className="font-bold text-lg text-blue-900 mb-2">ডাউনলোড করুন</h3>
            <p className="text-gray-700">প্রয়োজনীয় সংস্থান ডাউনলোড করুন এবং সংরক্ষণ করুন।</p>
          </div>
          <div className="bg-green-50 p-6 rounded-lg">
            <div className="text-4xl mb-3">2️⃣</div>
            <h3 className="font-bold text-lg text-green-900 mb-2">মুদ্রণ করুন</h3>
            <p className="text-gray-700">কার্ড এবং ওয়ার্কশিট রঙিন মুদ্রণ করুন।</p>
          </div>
          <div className="bg-yellow-50 p-6 rounded-lg">
            <div className="text-4xl mb-3">3️⃣</div>
            <h3 className="font-bold text-lg text-yellow-900 mb-2">ব্যবহার করুন</h3>
            <p className="text-gray-700">প্রতিদিন শিক্ষা এবং বিকাশে ব্যবহার করুন।</p>
          </div>
        </div>
      </section>

      {/* Tips Section */}
      <section className="mt-8 bg-gradient-to-r from-purple-100 to-pink-100 p-8 rounded-2xl">
        <h2 className="text-2xl font-bold text-purple-900 mb-4">💡 দরকারী টিপস</h2>
        <ul className="space-y-3 text-gray-800">
          <li>✨ কার্ডগুলি ল্যামিনেট করুন দীর্ঘস্থায়িত্বের জন্য</li>
          <li>✨ একটি বাক্সে সংগঠিত রাখুন সহজ অ্যাক্সেসের জন্য</li>
          <li>✨ নিয়মিত পুনরাবৃত্তি দক্ষতা শিখতে</li>
          <li>✨ আপনার শিশুর আগ্রহ অনুসারে কাস্টমাইজ করুন</li>
          <li>✨ অন্যান্য শিশু এবং শিক্ষকদের সাথে শেয়ার করুন</li>
        </ul>
      </section>
    </div>
  );
}