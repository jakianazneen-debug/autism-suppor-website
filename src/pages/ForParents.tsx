import { Heart, BookOpen, MessageCircle, Zap } from 'lucide-react';

export default function ForParents() {
  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-5xl font-bold text-purple-900 mb-12">পিতামাতাদের জন্য সহায়তা গাইড</h1>

      {/* Parenting Tips */}
      <section className="bg-white p-8 rounded-2xl mb-8 shadow-lg">
        <div className="flex items-center gap-3 mb-6">
          <Heart className="text-red-600" size={32} />
          <h2 className="text-3xl font-bold text-purple-900">পিতামাতার টিপস</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-pink-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg text-pink-900 mb-3">ধৈর্য এবং বোঝাপড়া</h3>
            <p className="text-gray-700">আপনার সন্তানের অনন্য উপায় বুঝতে এবং গ্রহণ করতে সময় নিন। তারা ভিন্নভাবে চিন্তা করে এবং দেখে - এটি একটি সমস্যা নয়, এটি একটি বিশেষত্ব।</p>
          </div>

          <div className="bg-blue-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg text-blue-900 mb-3">শক্তিতে ফোকাস করুন</h3>
            <p className="text-gray-700">শুধুমাত্র চ্যালেঞ্জে নয়, আপনার সন্তানের শক্তি এবং প্রতিভায় মনোনিবেশ করুন। এই শক্তিগুলি আত্মবিশ্বাস এবং সাফল্যের দিকে পরিচালিত করতে পারে।</p>
          </div>

          <div className="bg-yellow-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg text-yellow-900 mb-3">রুটিন তৈরি করুন</h3>
            <p className="text-gray-700">অটিস্টিক শিশুরা প্রায়শই রুটিন এবং পূর্বাভাসযোগ্যতা পছন্দ করে। একটি সামঞ্জস্যপূর্ণ দৈনিক রুটিন উদ্বেগ কমায় এবং নিরাপত্তার অনুভূতি তৈরি করে।</p>
          </div>

          <div className="bg-purple-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg text-purple-900 mb-3">আত্ম-যত্ন অগ্রাধিকার</h3>
            <p className="text-gray-700">একজন বাবা-মায়ের নিজের যত্ন নেওয়া গুরুত্বপূর্ণ। আপনার মানসিক স্বাস্থ্য এবং সুখ আপনার সন্তানের জন্য আপনার যত্নের গুণমান সরাসরি প্রভাবিত করে।</p>
          </div>

          <div className="bg-green-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg text-green-900 mb-3">পেশাদার সহায়তা খুঁজুন</h3>
            <p className="text-gray-700">থেরাপিস্ট, মনোবিজ্ঞানী এবং শিক্ষা বিশেষজ্ঞদের সাথে কাজ করুন যারা অটিজম সম্পর্কে সম্মানজনক এবং প্রমাণ-ভিত্তিক সহায়তা প্রদান করে।</p>
          </div>

          <div className="bg-red-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg text-red-900 mb-3">সম্প্রদায়ের সাথে সংযোগ করুন</h3>
            <p className="text-gray-700">অন্য পিতামাতাদের সাথে যোগাযোগ করুন যারা একই পথে আছেন। সমর্থন গোষ্ঠী আবেগজনক সহায়তা এবং ব্যবহারিক পরামর্শ প্রদান করতে পারে।</p>
          </div>
        </div>
      </section>

      {/* Daily Routine Guide */}
      <section className="bg-white p-8 rounded-2xl mb-8 shadow-lg">
        <div className="flex items-center gap-3 mb-6">
          <BookOpen className="text-blue-600" size={32} />
          <h2 className="text-3xl font-bold text-purple-900">দৈনিক রুটিন গাইড</h2>
        </div>
        <div className="space-y-4">
          <div className="bg-gradient-to-r from-yellow-50 to-orange-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg text-orange-900 mb-2">সকাল</h3>
            <ul className="text-gray-700 space-y-2">
              <li>• জেগে ওঠার সময় একই থাকা উচিত</li>
              <li>• ভিজ্যুয়াল শিডিউল ব্যবহার করুন (ছবির তালিকা)</li>
              <li>• সংবেদনশীল প্রয়োজনীয়তা মেটান (শাওয়ার, সংবেদনশীল খেলা)</li>
              <li>• স্কুলের আগে শান্তিপূর্ণ সময় অন্তর্ভুক্ত করুন</li>
            </ul>
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg text-blue-900 mb-2">দুপুর</h3>
            <ul className="text-gray-700 space-y-2">
              <li>• স্কুলের পরে ডাউনটাইম অনুমতি দিন</li>
              <li>• একটি স্বাস্থ্যকর খাবার এবং স্ন্যাক্স দিন</li>
              <li>• স্বার্থের কার্যকলাপে জড়িত হওয়ার অনুমতি দিন</li>
              <li>• হোমওয়ার্ক এবং থেরাপির জন্য নির্ধারিত সময় থাকুক</li>
            </ul>
          </div>

          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg text-purple-900 mb-2">সন্ধ্যা</h3>
            <ul className="text-gray-700 space-y-2">
              <li>• পরিবার সময়ের জন্য একটি শান্ত কার্যকলাপ করুন</li>
              <li>• রাত খাবারের জন্য একই সময় রক্ষা করুন</li>
              <li>• শোবার আগে অতিরঞ্জক ক্রিয়াকলাপ এড়ান</li>
              <li>• একটি শোবার সময় রুটিন প্রতিষ্ঠা করুন</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Communication */}
      <section className="bg-white p-8 rounded-2xl mb-8 shadow-lg">
        <div className="flex items-center gap-3 mb-6">
          <MessageCircle className="text-green-600" size={32} />
          <h2 className="text-3xl font-bold text-purple-900">অটিস্টিক শিশুর সাথে যোগাযোগ করুন</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-green-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg text-green-900 mb-3">কী করবেন ✅</h3>
            <ul className="text-gray-700 space-y-2">
              <li>✓ সহজ, সরাসরি ভাষা ব্যবহার করুন</li>
              <li>✓ পরিষ্কার নির্দেশ দিন</li>
              <li>✓ ভিজ্যুয়াল সহায়তা ব্যবহার করুন</li>
              <li>✓ প্রক্রিয়াকরণ সময় দিন</li>
              <li>✓ তাদের আগ্রহে অংশগ্রহণ করুন</li>
            </ul>
          </div>

          <div className="bg-red-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg text-red-900 mb-3">কী এড়াবেন ❌</h3>
            <ul className="text-gray-700 space-y-2">
              <li>✗ বৈচিত্র্যময় বা সারকাস্টিক ভাষা এড়ান</li>
              <li>✗ অত্যধিক তথ্য এক বারে দেবেন না</li>
              <li>✗ চোখের যোগাযোগ জোর দেবেন না</li>
              <li>✗ তাদের স্বার্থকে খাটো করবেন না</li>
              <li>✗ সংবেদনশীল অতিরিক্ত প্রকাশ এড়ান</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Managing Meltdowns */}
      <section className="bg-white p-8 rounded-2xl shadow-lg">
        <div className="flex items-center gap-3 mb-6">
          <Zap className="text-yellow-600" size={32} />
          <h2 className="text-3xl font-bold text-purple-900">মেলটাউন পরিচালনা করা</h2>
        </div>
        <div className="bg-yellow-50 p-6 rounded-lg mb-6">
          <p className="text-lg text-gray-700 mb-4">
            একটি মেলটাউন হল একটি প্রতিক্রিয়া যখন একজন অটিস্টিক ব্যক্তি সংবেদনশীল বা আবেগময় অতিচাপে থাকে। এটি একটি মন্দা বা আচরণগত সমস্যা নয় - এটি নিয়ন্ত্রণের বাইরে।
          </p>
        </div>

        <div className="space-y-4">
          <div className="bg-gradient-to-r from-purple-50 to-blue-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg text-purple-900 mb-3">📌 পূর্ব-সূচনা চিহ্নগুলি চিনুন</h3>
            <p className="text-gray-700">আপনার শিশু কী প্যাটার্ন প্রদর্শন করে তা শিখুন - চুলের টানা, পুনরাবৃত্তি করা, চেতনা প্রত্যাহার করা। এই চিহ্নগুলি একটি মেলটাউনের সূচনা হতে পারে।</p>
          </div>

          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg text-green-900 mb-3">💡 একটি শান্ত স্থান প্রদান করুন</h3>
            <p className="text-gray-700">কম সংবেদনশীল ইনপুট সহ একটি শান্ত, অন্ধকার স্থান তৈরি করুন - এটি পুনরুদ্ধারের জন্য একটি নিরাপদ জায়গা হতে পারে।</p>
          </div>

          <div className="bg-gradient-to-r from-yellow-50 to-orange-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg text-orange-900 mb-3">🤝 শান্ত থাকুন এবং সমর্থনকারী থাকুন</h3>
            <p className="text-gray-700">আপনার নিজের উত্তেজনা নিয়ন্ত্রণ করুন। আপনার শিশু আপনার আবেগ সংগ্রহ করবে। তাদের মাধ্যমে আছে আসছে তারা জানতে দিন।</p>
          </div>

          <div className="bg-gradient-to-r from-red-50 to-pink-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg text-red-900 mb-3">🛑 শৃঙ্খলার চেয়ে নিরাপত্তা অগ্রাধিকার দিন</h3>
            <p className="text-gray-700">নিরাপত্তা নিশ্চিত করুন এবং স্ব-আঘাত প্রতিরোধ করুন, কিন্তু এই মুহূর্তে শৃঙ্খলা বা পরীক্ষা করবেন না। পরে আলোচনা করা আরও কার্যকর।</p>
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg text-blue-900 mb-3">✨ পরবর্তীতে শিখুন এবং সংযোগ করুন</h3>
            <p className="text-gray-700">যখন শান্ত হয়, ট্রিগারগুলি খুঁজে পেতে এবং ভবিষ্যতের মেলটাউন প্রতিরোধ করতে একসাথে প্রতিফলন করুন। শক্তিশালী সংযোগ তৈরি করুন।</p>
          </div>
        </div>
      </section>
    </div>
  );
}