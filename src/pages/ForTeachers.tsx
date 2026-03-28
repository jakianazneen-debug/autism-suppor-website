import { BookOpen, Users, Lightbulb, CheckCircle } from 'lucide-react';

export default function ForTeachers() {
  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-5xl font-bold text-purple-900 mb-12">শিক্ষকদের জন্য অন্তর্ভুক্তিমূলক শিক্ষা গাইড</h1>

      {/* Classroom Strategies */}
      <section className="bg-white p-8 rounded-2xl mb-8 shadow-lg">
        <div className="flex items-center gap-3 mb-6">
          <BookOpen className="text-blue-600" size={32} />
          <h2 className="text-3xl font-bold text-purple-900">ক্লাসরুম কৌশল</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-blue-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg text-blue-900 mb-3">📋 স্পষ্ট প্রত্যাশা সেট করুন</h3>
            <ul className="text-gray-700 space-y-2">
              <li>• সিলেবাস এবং নিয়ম স্পষ্টভাবে উপস্থাপন করুন</li>
              <li>• ভিজ্যুয়াল সময়সূচী ব্যবহার করুন</li>
              <li>• পরিবর্তনগুলি আগে থেকে জানান</li>
              <li>• ধারাবাহিক দৈনিক রুটিন বজায় রাখুন</li>
            </ul>
          </div>

          <div className="bg-green-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg text-green-900 mb-3">🎯 নমনীয় শেখার পদ্ধতি</h3>
            <ul className="text-gray-700 space-y-2">
              <li>• একাধিক শেখার শৈলী প্রদান করুন</li>
              <li>• অডিও, ভিজ্যুয়াল এবং গতিশীল উপাদান ব্যবহার করুন</li>
              <li>• অতিরিক্ত সময় দিন প্রক্রিয়াকরণ এবং প্রতিক্রিয়া জন্য</li>
              <li>• ভাঙা কাজকে ছোট অংশে বিভক্ত করুন</li>
            </ul>
          </div>

          <div className="bg-yellow-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg text-yellow-900 mb-3">🌍 সংবেদনশীল পরিবেশ তৈরি করুন</h3>
            <ul className="text-gray-700 space-y-2">
              <li>• উজ্জ্বল আলো কমান বা সামঞ্জস্য করুন</li>
              <li>• পটভূমি শব্দ কমান</li>
              <li>• একটি শান্ত কোণ প্রদান করুন</li>
              <li>• সংবেদনশীল উপকরণ যেমন ফিজেট প্রদান করুন</li>
            </ul>
          </div>

          <div className="bg-purple-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg text-purple-900 mb-3">💬 স্পষ্ট যোগাযোগ ব্যবহার করুন</h3>
            <ul className="text-gray-700 space-y-2">
              <li>• সরাসরি, নির্দিষ্ট নির্দেশ দিন</li>
              <li>• সংক্ষিপ্ত বাক্য ব্যবহার করুন</li>
              <li>• বৈচিত্র্যময় বা সারকাস্টিক ভাষা এড়ান</li>
              <li>• ভিজ্যুয়াল সহায়তা প্রদান করুন</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Inclusive Teaching Tips */}
      <section className="bg-white p-8 rounded-2xl mb-8 shadow-lg">
        <div className="flex items-center gap-3 mb-6">
          <Users className="text-green-600" size={32} />
          <h2 className="text-3xl font-bold text-purple-900">অন্তর্ভুক্তিমূলক শিক্ষা টিপস</h2>
        </div>
        <div className="space-y-4">
          <div className="bg-gradient-to-r from-pink-50 to-red-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg text-red-900 mb-2">👥 বন্ধুত্ব এবং সামাজিক সংযোগ উৎসাহিত করুন</h3>
            <p className="text-gray-700">জুটি বা ছোট গ্রুপ কাজ নিয়োজিত করুন যেখানে অটিস্টিক শিক্ষার্থীরা সামাজিক দক্ষতা অনুশীলন করতে পারে। পিয়ার নেতৃত্ব মডেল নিয়োগ করুন।</p>
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg text-blue-900 mb-2">🎨 আগ্রহ-চালিত শেখা ব্যবহার করুন</h3>
            <p className="text-gray-700">অটিস্টিক শিক্ষার্থীরা গভীর আগ্রহ রাখে। এই স্বার্থগুলিকে শেখার সুযোগে রূপান্তরিত করুন। তাদের প্যাশন লাভ করা একটি শক্তিশালী প্রেরণা।</p>
          </div>

          <div className="bg-gradient-to-r from-yellow-50 to-orange-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg text-orange-900 mb-2">🏆 শক্তি এবং অর্জন স্বীকার করুন</h3>
            <p className="text-gray-700">নিয়মিত প্রতিক্রিয়া এবং স্বীকৃতি প্রদান করুন। ছোট অর্জনগুলি উদযাপন করুন। এটি আত্মবিশ্বাস এবং অনুপ্রেরণা তৈরি করে।</p>
          </div>

          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg text-green-900 mb-2">🤝 পরিবার এবং বিশেষজ্ঞদের সাথে যোগাযোগ করুন</h3>
            <p className="text-gray-700">পিতামাতা এবং থেরাপিস্টদের সাথে নিয়মিত যোগাযোগ করুন। কী কাজ করে এবং কী কাজ করে না তা শেয়ার করুন। একটি সমন্বিত পদ্ধতি সেরা ফলাফল প্রদান করে।</p>
          </div>

          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg text-purple-900 mb-2">📊 অগ্রগতি ট্র্যাক এবং সামঞ্জস্য করুন</h3>
            <p className="text-gray-700">প্রতিটি শিক্ষার্থীর অগ্রগতি ট্র্যাক করুন এবং প্রয়োজন অনুযায়ী কৌশল সামঞ্জস্য করুন। নমনীয় থাকুন এবং পদ্ধতি পরিবর্তন করতে ভয় পাবেন না।</p>
          </div>
        </div>
      </section>

      {/* Activity Ideas */}
      <section className="bg-white p-8 rounded-2xl mb-8 shadow-lg">
        <div className="flex items-center gap-3 mb-6">
          <Lightbulb className="text-yellow-600" size={32} />
          <h2 className="text-3xl font-bold text-purple-900">ক্লাসরুম কার্যকলাপের ধারণা</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-blue-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg text-blue-900 mb-3">🎭 সামাজিক গল্প এবং রোল প্লে</h3>
            <p className="text-gray-700 mb-3">সামাজিক দক্ষতা শেখান বিশেষ পরিস্থিতির গল্পের মাধ্যমে এবং নিরাপদ রোল-প্লে অনুশীলন ব্যবহার করে।</p>
            <ul className="text-gray-600 space-y-1">
              <li>• "বন্ধু নির্বাচন করা"</li>
              <li>• "প্রবেশাধিকার চাওয়া"</li>
              <li>• "আবেগ সনাক্ত করা"</li>
            </ul>
          </div>

          <div className="bg-green-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg text-green-900 mb-3">🎨 সংবেদনশীল শেখা কার্যকলাপ</h3>
            <p className="text-gray-700 mb-3">একাধিক ইন্দ্রিয়কে জড়িত করে এমন কার্যকলাপ তৈরি করুন।</p>
            <ul className="text-gray-600 space-y-1">
              <li>• সংবেদনশীল বিনস</li>
              <li>• টেক্সচার ম্যাটিং</li>
              <li>• গন্ধ এবং স্বাদ অন্বেষণ</li>
            </ul>
          </div>

          <div className="bg-yellow-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg text-yellow-900 mb-3">📚 বিশেষ আগ্রহ প্রকল্প</h3>
            <p className="text-gray-700 mb-3">শিক্ষার্থীদের আগ্রহে ফোকাস করা প্রকল্পে কাজ করতে দিন।</p>
            <ul className="text-gray-600 space-y-1">
              <li>• প্রিয় বিষয়ে গবেষণা</li>
              <li>• সৃজনশীল উপস্থাপনা তৈরি করা</li>
              <li>• দক্ষতা এবং জ্ঞান প্রদর্শন</li>
            </ul>
          </div>

          <div className="bg-purple-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg text-purple-900 mb-3">🌍 মাল্টি-মোডাল শেখা</h3>
            <p className="text-gray-700 mb-3">একাধিক শেখার পদ্ধতি সমর্থন করে এমন কার্যকলাপ।</p>
            <ul className="text-gray-600 space-y-1">
              <li>• প্রযুক্তি-ভিত্তিক শেখা</li>
              <li>• ব্যবহারিক অভিজ্ঞতা</li>
              <li>• হাতে-কলমে শেখা</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Behavior Support */}
      <section className="bg-white p-8 rounded-2xl shadow-lg">
        <div className="flex items-center gap-3 mb-6">
          <CheckCircle className="text-green-600" size={32} />
          <h2 className="text-3xl font-bold text-purple-900">আচরণ সহায়তা কৌশল</h2>
        </div>
        <div className="space-y-4">
          <div className="bg-gradient-to-r from-red-50 to-orange-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg text-red-900 mb-2">🎯 ইতিবাচক শক্তিবৃদ্ধি ব্যবহার করুন</h3>
            <p className="text-gray-700">ভাল আচরণ স্বীকার করুন এবং পুরস্কৃত করুন। শাস্তির চেয়ে ইতিবাচক শক্তিবৃদ্ধি অত্যন্ত কার্যকর এবং সম্মানজনক।</p>
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg text-blue-900 mb-2">📋 সামঞ্জস্যপূর্ণ রুটিন এবং সংকেত</h3>
            <p className="text-gray-700">পূর্বাভাসযোগ্যতা প্রদান করুন। সময় সীমাবদ্ধতার জন্য সতর্কতা এবং চাক্ষুষ সংকেত ব্যবহার করুন।</p>
          </div>

          <div className="bg-gradient-to-r from-yellow-50 to-orange-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg text-orange-900 mb-2">💭 শান্তিপূর্ণ স্থান অ্যাক্সেস প্রদান করুন</h3>
            <p className="text-gray-700">শিক্ষার্থীদের অভিভূত হলে "ব্রেক আউট" নেওয়ার অনুমতি দিন। এটি আত্ম-নিয়ন্ত্রণ এবং আবেগ ব্যবস্থাপনা শেখায়।</p>
          </div>

          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg text-green-900 mb-2">🔍 ট্রিগার এবং ফাংশন সনাক্ত করুন</h3>
            <p className="text-gray-700">কী আচরণ ট্রিগার করে তা বুঝুন এবং ট্রিগারগুলি সম্বোধন করুন। প্রায়ই এটি মনোযোগ, সংবেদনশীল ইনপুট বা পরিবর্তনের জন্য।</p>
          </div>

          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg text-purple-900 mb-2">👂 সক্রিয়ভাবে শুনুন এবং সহানুভূতি দেখান</h3>
            <p className="text-gray-700">শিক্ষার্থীর দৃষ্টিকোণ বোঝার চেষ্টা করুন। তাদের অনুভূতি বৈধ, এমনকি যদি আচরণ অগ্রহণযোগ্য হয়।</p>
          </div>
        </div>
      </section>
    </div>
  );
}