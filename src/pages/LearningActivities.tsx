export default function LearningActivities() {
  const activities = [
    {
      title: 'রঙ মেলানো খেলা',
      description: 'বিভিন্ন রঙের বস্তু শনাক্ত এবং মেল করুন',
      emoji: '🎨',
      tips: ['রঙিন বস্তু সংগ্রহ করুন', 'রঙগুলিকে আলাদা করতে শিশুকে সাহায্য করুন', 'প্রতিটি রঙের নাম পুনরাবৃত্তি করুন'],
      bgColor: 'from-red-50 to-orange-50'
    },
    {
      title: 'ধাঁধা কার্যকলাপ',
      description: 'ছবি এবং আকৃতির ধাঁধা সমাধান করুন',
      emoji: '🧩',
      tips: ['সহজ ধাঁধা দিয়ে শুরু করুন', 'প্রয়োজন অনুযায়ী সাহায্য প্রদান করুন', 'সমাপ্ত ছবিতে খুশি করুন'],
      bgColor: 'from-yellow-50 to-orange-50'
    },
    {
      title: 'সংবেদনশীল কার্যকলাপ',
      description: 'বিভিন্ন টেক্সচার এবং উপকরণ অন্বেষণ করুন',
      emoji: '🌈',
      tips: ['নিরাপদ উপাদান ব্যবহার করুন', 'শিশুর পছন্দ পর্যবেক্ষণ করুন', 'বিভিন্ন টেক্সচার অফার করুন'],
      bgColor: 'from-green-50 to-cyan-50'
    },
    {
      title: 'সামাজিক দক্ষতা খেলা',
      description: 'মিথস্ক্রিয়া এবং যোগাযোগ অনুশীলন করুন',
      emoji: '👫',
      tips: ['সহজ পরিস্থিতি দিয়ে শুরু করুন', 'ভূমিকা অভিনয় এবং ভাব অভিনয় করুন', 'প্রতিক্রিয়া প্রদান করুন এবং উৎসাহ দিন'],
      bgColor: 'from-blue-50 to-purple-50'
    },
    {
      title: 'সৃজনশীল শিল্প',
      description: 'আঁকা, স্কেচ এবং শিল্পকর্ম তৈরি করুন',
      emoji: '🖌️',
      tips: ['শিল্প সরবরাহ প্রস্তুত করুন', 'ফলাফলের পরিবর্তে প্রক্রিয়ায় ফোকাস করুন', 'সৃজনশীলতা উদযাপন করুন'],
      bgColor: 'from-pink-50 to-red-50'
    },
    {
      title: 'সঙ্গীত এবং তাল',
      description: 'সঙ্গীত এবং তাল উপভোগ করুন',
      emoji: '🎵',
      tips: ['বিভিন্ন ধরনের সঙ্গীত চেষ্টা করুন', 'বাদ্যযন্ত্র খেলতে উৎসাহিত করুন', 'তাল এবং গতি শিখান'],
      bgColor: 'from-purple-50 to-blue-50'
    },
    {
      title: 'গল্প এবং বই',
      description: 'চিত্রিত গল্প এবং বই পড়া',
      emoji: '📚',
      tips: ['চিত্রযুক্ত বই বেছে নিন', 'সংক্ষিপ্ত গল্প দিয়ে শুরু করুন', 'প্রশ্ন জিজ্ঞাসা করুন এবং অংশগ্রহণ উৎসাহিত করুন'],
      bgColor: 'from-yellow-50 to-green-50'
    },
    {
      title: 'মোটর দক্ষতা অনুশীলন',
      description: 'সূক্ষ্ম এবং স্থূল মোটর দক্ষতা উন্নত করুন',
      emoji: '🏃',
      tips: ['বিভিন্ন ক্রিয়াকলাপ চেষ্টা করুন', 'সমর্থন এবং উৎসাহ প্রদান করুন', 'ক্রমান্বয়ে চ্যালেঞ্জ বৃদ্ধি করুন'],
      bgColor: 'from-green-50 to-teal-50'
    }
  ];

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-5xl font-bold text-purple-900 mb-12">শেখার ক্রিয়াকলাপ 🎨</h1>

      <div className="bg-gradient-to-r from-purple-50 to-blue-50 p-8 rounded-2xl mb-12">
        <h2 className="text-2xl font-bold text-purple-900 mb-4">আমাদের অটিস্টিক বাচ্চাদের জন্য মজাদার শেখার ক্রিয়াকলাপ</h2>
        <p className="text-lg text-gray-700">
          এই কার্যকলাপগুলি শেখা, সংবেদনশীল অন্বেষণ এবং মজার সমন্বয়ে ডিজাইন করা হয়েছে। প্রতিটি শিশু ভিন্ন, তাই তাদের আগ্রহ এবং প্রয়োজন অনুযায়ী সামঞ্জস্য করুন।
        </p>
      </div>

      {/* Character illustrations section */}
      <div className="mb-12 bg-white p-8 rounded-2xl shadow-lg">
        <h2 className="text-2xl font-bold text-purple-900 mb-6">বাচ্চারা এই ক্রিয়াকলাপগুলি করছে 😊</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center bg-yellow-50 p-6 rounded-lg">
            <div className="text-7xl mb-3">👧</div>
            <p className="font-bold text-gray-800">সীমা</p>
            <p className="text-sm text-gray-600">রঙ খেলা পছন্দ করে</p>
          </div>
          <div className="text-center bg-blue-50 p-6 rounded-lg">
            <div className="text-7xl mb-3">👦</div>
            <p className="font-bold text-gray-800">অনিল</p>
            <p className="text-sm text-gray-600">ধাঁধা প্রেমী</p>
          </div>
          <div className="text-center bg-green-50 p-6 rounded-lg">
            <div className="text-7xl mb-3">👧</div>
            <p className="font-bold text-gray-800">দিশা</p>
            <p className="text-sm text-gray-600">শিল্প শিল্পী</p>
          </div>
          <div className="text-center bg-purple-50 p-6 rounded-lg">
            <div className="text-7xl mb-3">👦</div>
            <p className="font-bold text-gray-800">রোহিত</p>
            <p className="text-sm text-gray-600">সঙ্গীত প্রেমী</p>
          </div>
        </div>
      </div>

      {/* Activities Grid */}
      <div className="grid md:grid-cols-2 gap-8">
        {activities.map((activity, index) => (
          <div
            key={index}
            className={`bg-gradient-to-br ${activity.bgColor} p-8 rounded-2xl shadow-lg hover:shadow-xl transition`}
          >
            <div className="text-6xl mb-4">{activity.emoji}</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">{activity.title}</h3>
            <p className="text-gray-700 mb-6 font-semibold">{activity.description}</p>
            
            <div className="bg-white/60 p-4 rounded-lg">
              <h4 className="font-bold text-gray-900 mb-3">💡 টিপস:</h4>
              <ul className="space-y-2">
                {activity.tips.map((tip, tipIndex) => (
                  <li key={tipIndex} className="flex items-start gap-2 text-gray-700">
                    <span className="text-blue-600 font-bold">✓</span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      {/* Benefits Section */}
      <section className="mt-16 bg-white p-8 rounded-2xl shadow-lg">
        <h2 className="text-3xl font-bold text-purple-900 mb-8">এই ক্রিয়াকলাপগুলির উপকার</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-blue-50 p-6 rounded-lg">
            <div className="text-4xl mb-3">🧠</div>
            <h3 className="font-bold text-lg text-blue-900 mb-2">জ্ঞানীয় বিকাশ</h3>
            <p className="text-gray-700">শিশুরা সমস্যা সমাধান, মনোযোগ এবং স্মৃতি শিখে।</p>
          </div>
          <div className="bg-green-50 p-6 rounded-lg">
            <div className="text-4xl mb-3">🤝</div>
            <h3 className="font-bold text-lg text-green-900 mb-2">সামাজিক দক্ষতা</h3>
            <p className="text-gray-700">যোগাযোগ, সহযোগিতা এবং সামাজিক মিথস্ক্রিয়া অনুশীলন করা।</p>
          </div>
          <div className="bg-yellow-50 p-6 rounded-lg">
            <div className="text-4xl mb-3">😌</div>
            <h3 className="font-bold text-lg text-yellow-900 mb-2">আবেগ নিয়ন্ত্রণ</h3>
            <p className="text-gray-700">শিশুরা আত্ম-প্রকাশের স্বাস্থ্যকর উপায় শিখে।</p>
          </div>
        </div>
      </section>

      {/* Encouragement Section */}
      <section className="mt-8 bg-gradient-to-r from-pink-100 to-purple-100 p-8 rounded-2xl">
        <h2 className="text-2xl font-bold text-purple-900 mb-4">মনে রাখবেন ⭐</h2>
        <ul className="space-y-3 text-gray-800">
          <li>✨ কোন সঠিক বা ভুল উপায় নেই - প্রক্রিয়াটি ফলাফলের চেয়ে গুরুত্বপূর্ণ</li>
          <li>✨ প্রতিটি শিশু তাদের নিজস্ব গতিতে শিখে</li>
          <li>✨ মজা এবং আবিষ্কার উৎসাহিত করুন</li>
          <li>✨ ছোট জয় উদযাপন করুন</li>
          <li>✨ যখন প্রয়োজন বিরতি নিতে অনুমতি দিন</li>
        </ul>
      </section>
    </div>
  );
}