export default function AutismFriendlyTools() {
  const tools = [
    {
      title: 'আবেগ কার্ড',
      description: 'আপনার অনুভূতি সনাক্ত এবং প্রকাশ করুন',
      emoji: '😊',
      bgColor: 'from-yellow-50 to-orange-50',
      items: ['খুশি', 'দুঃখিত', 'রাগান্বিত', 'ভীত', 'উত্তেজিত', 'ক্লান্ত'],
      character: '👧 সীমা তার অনুভূতি বলছে'
    },
    {
      title: 'ভিজ্যুয়াল সময় শিডিউল',
      description: 'আপনার দিনটি দেখুন এবং জানুন কী আসছে',
      emoji: '⏰',
      bgColor: 'from-blue-50 to-cyan-50',
      items: ['সকাল', 'স্কুল', 'দুপুর খাবার', 'খেলা', 'হোম ওয়ার্ক', 'রাত খাবার'],
      character: '👦 অনিল তার সময়সূচী পরিকল্পনা করছে'
    },
    {
      title: 'শান্তির সরঞ্জাম',
      description: 'শান্ত এবং শিথিল হতে সাহায্যকর জিনিস',
      emoji: '🌿',
      bgColor: 'from-green-50 to-emerald-50',
      items: ['শ্বাস প্রশ্বাসের ব্যায়াম', 'প্রকৃতির শব্দ', 'শান্ত সঙ্গীত', 'মেডিটেশন', 'স্পর্শ উপাদান', 'সুগন্ধ'],
      character: '👧 দিশা শান্তভাবে বসছে'
    },
    {
      title: 'যোগাযোগ বোর্ড',
      description: 'যখন কথা বলা কঠিন হয় তখন যোগাযোগ করুন',
      emoji: '💬',
      bgColor: 'from-purple-50 to-pink-50',
      items: ['আমার প্রয়োজন ...', 'আমি অনুভব করছি ...', 'আমি চাই ...', 'সাহায্য করুন', 'আপনার কথা বুঝলাম না'],
      character: '👦 রোহিত যোগাযোগ বোর্ড ব্যবহার করছে'
    }
  ];

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-5xl font-bold text-purple-900 mb-12">অটিজম-বান্ধব সরঞ্জাম</h1>

      <div className="bg-gradient-to-r from-purple-100 to-blue-100 p-8 rounded-2xl mb-12">
        <h2 className="text-2xl font-bold text-purple-900 mb-4">আমাদের অনন্য সরঞ্জাম এবং বৈশিষ্ট্য</h2>
        <p className="text-lg text-gray-700">
          এই সরঞ্জামগুলি অটিস্টিক শিশুদের জন্য তাদের আবেগ বুঝতে, যোগাযোগ করতে এবং শান্ত থাকতে সাহায্য করার জন্য ডিজাইন করা হয়েছে।
        </p>
      </div>

      {/* Tools Grid */}
      <div className="grid md:grid-cols-2 gap-8 mb-12">
        {tools.map((tool, index) => (
          <div
            key={index}
            className={`bg-gradient-to-br ${tool.bgColor} p-8 rounded-2xl shadow-lg hover:shadow-xl transition`}
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-2xl font-bold text-gray-900">{tool.title}</h3>
                <p className="text-gray-700 font-semibold mt-1">{tool.description}</p>
              </div>
              <div className="text-6xl">{tool.emoji}</div>
            </div>

            {/* Character using the tool */}
            <div className="bg-white/60 p-4 rounded-lg mb-4">
              <p className="text-sm text-gray-600 text-center">{tool.character}</p>
            </div>

            {/* Items */}
            <div className="bg-white/40 p-4 rounded-lg">
              <div className="grid grid-cols-2 gap-2">
                {tool.items.map((item, itemIndex) => (
                  <div key={itemIndex} className="bg-white/70 p-3 rounded text-center text-gray-800 font-semibold text-sm">
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <button className="mt-6 w-full bg-purple-600 text-white py-2 px-4 rounded-lg font-bold hover:bg-purple-700 transition">
              এখনই ব্যবহার করুন →
            </button>
          </div>
        ))}
      </div>

      {/* Interactive Tools Section */}
      <section className="bg-white p-8 rounded-2xl mb-12 shadow-lg">
        <h2 className="text-3xl font-bold text-purple-900 mb-8">ইন্টারেক্টিভ সরঞ্জাম</h2>
        
        {/* Breathing Exercise */}
        <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-8 rounded-2xl mb-8">
          <h3 className="text-2xl font-bold text-purple-900 mb-4">🌬️ শ্বাস-প্রশ্বাসের ব্যায়াম</h3>
          <p className="text-gray-700 mb-6">ধীর, গভীর শ্বাস নিন উদ্বেগ এবং চাপ কমাতে।</p>
          <div className="bg-white p-8 rounded-xl text-center">
            <div className="text-6xl mb-4">⭕</div>
            <p className="text-lg font-bold text-gray-800 mb-6">ধীরে শ্বাস নিন এবং ছাড়ুন</p>
            <div className="space-y-4">
              <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700">
                ১ মিনিট অনুশীলন
              </button>
              <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700">
                ৫ মিনিট অনুশীলন
              </button>
            </div>
          </div>
        </div>

        {/* Calming Sounds */}
        <div className="bg-gradient-to-br from-green-50 to-teal-50 p-8 rounded-2xl mb-8">
          <h3 className="text-2xl font-bold text-green-900 mb-4">🎵 শান্তিপূর্ণ শব্দ</h3>
          <p className="text-gray-700 mb-6">প্রকৃতির শব্দ এবং সঙ্গীত শোনুন শান্তির জন্য।</p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <button className="bg-white p-6 rounded-lg hover:bg-gray-50 text-center">
              <div className="text-4xl mb-2">🌧️</div>
              <p className="font-bold text-gray-800">বৃষ্টি</p>
            </button>
            <button className="bg-white p-6 rounded-lg hover:bg-gray-50 text-center">
              <div className="text-4xl mb-2">🌊</div>
              <p className="font-bold text-gray-800">সমুদ্র</p>
            </button>
            <button className="bg-white p-6 rounded-lg hover:bg-gray-50 text-center">
              <div className="text-4xl mb-2">🌲</div>
              <p className="font-bold text-gray-800">প্রকৃতি</p>
            </button>
            <button className="bg-white p-6 rounded-lg hover:bg-gray-50 text-center">
              <div className="text-4xl mb-2">🎹</div>
              <p className="font-bold text-gray-800">পিয়ানো</p>
            </button>
            <button className="bg-white p-6 rounded-lg hover:bg-gray-50 text-center">
              <div className="text-4xl mb-2">🪕</div>
              <p className="font-bold text-gray-800">সঙ্গীত</p>
            </button>
            <button className="bg-white p-6 rounded-lg hover:bg-gray-50 text-center">
              <div className="text-4xl mb-2">🌈</div>
              <p className="font-bold text-gray-800">অ্যাম্বিয়েন্ট</p>
            </button>
          </div>
        </div>

        {/* Color Mood Tracker */}
        <div className="bg-gradient-to-br from-yellow-50 to-orange-50 p-8 rounded-2xl">
          <h3 className="text-2xl font-bold text-orange-900 mb-4">🎨 রঙ মেজাজ ট্র্যাকার</h3>
          <p className="text-gray-700 mb-6">আপনার মেজাজ রঙ দিয়ে চেক করুন।</p>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
            <button className="bg-green-400 p-6 rounded-lg hover:shadow-lg transition text-center font-bold text-white">খুব ভাল</button>
            <button className="bg-yellow-400 p-6 rounded-lg hover:shadow-lg transition text-center font-bold text-white">ঠিক</button>
            <button className="bg-orange-400 p-6 rounded-lg hover:shadow-lg transition text-center font-bold text-white">উদ্বিগ্ন</button>
            <button className="bg-red-400 p-6 rounded-lg hover:shadow-lg transition text-center font-bold text-white">রাগান্বিত</button>
            <button className="bg-blue-400 p-6 rounded-lg hover:shadow-lg transition text-center font-bold text-white">দুঃখী</button>
            <button className="bg-purple-400 p-6 rounded-lg hover:shadow-lg transition text-center font-bold text-white">ক্লান্ত</button>
          </div>
        </div>
      </section>

      {/* Sensory Activities */}
      <section className="bg-white p-8 rounded-2xl shadow-lg">
        <h2 className="text-3xl font-bold text-purple-900 mb-8">সংবেদনশীল কার্যকলাপ</h2>
        <div className="space-y-4">
          <div className="bg-gradient-to-r from-red-50 to-orange-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg text-red-900 mb-2">🌈 ভিজ্যুয়াল সরঞ্জাম</h3>
            <p className="text-gray-700">রঙিন প্যাটার্ন এবং অ্যানিমেশন দেখুন যা প্রশান্তিপূর্ণ এবং শিথিল।</p>
          </div>

          <div className="bg-gradient-to-r from-green-50 to-teal-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg text-green-900 mb-2">✋ টাচ সরঞ্জাম</h3>
            <p className="text-gray-700">বিভিন্ন টেক্সচার এবং অনুভূতি অন্বেষণ করুন আপনার সংবেদনশীল প্রয়োজন পূরণ করতে।</p>
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg text-blue-900 mb-2">👃 গন্ধ সরঞ্জাম</h3>
            <p className="text-gray-700">আরামদায়ক এবং শান্তিপূর্ণ সুগন্ধ আবিষ্কার করুন।</p>
          </div>

          <div className="bg-gradient-to-r from-yellow-50 to-orange-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg text-yellow-900 mb-2">🎯 গতি সরঞ্জাম</h3>
            <p className="text-gray-700">স্পিনিং, স্যুইং এবং লাফানোর মতো গতি কার্যকলাপ উপভোগ করুন।</p>
          </div>
        </div>
      </section>
    </div>
  );
}