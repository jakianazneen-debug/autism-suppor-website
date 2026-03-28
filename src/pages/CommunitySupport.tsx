import { Users, MessageCircle, Heart, Share2 } from 'lucide-react';

export default function CommunitySupport() {
  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-5xl font-bold text-purple-900 mb-12">সম্প্রদায় এবং সহায়তা গোষ্ঠী</h1>

      <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-8 rounded-2xl mb-12">
        <h2 className="text-2xl font-bold text-purple-900 mb-4">একসাথে শক্তিশালী</h2>
        <p className="text-lg text-gray-700">
          আমাদের সম্প্রদায়ে যোগ দিন যেখানে পিতামাতা, শিক্ষক এবং বিশেষজ্ঞরা অভিজ্ঞতা শেয়ার করে এবং একে অপরকে সমর্থন করে।
        </p>
      </div>

      {/* Community Features */}
      <div className="grid md:grid-cols-2 gap-8 mb-12">
        {/* Discussion Forum */}
        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-8 rounded-2xl shadow-lg">
          <div className="flex items-center gap-3 mb-6">
            <MessageCircle className="text-blue-600" size={32} />
            <h3 className="text-2xl font-bold text-gray-900">আলোচনা ফোরাম</h3>
          </div>
          <p className="text-gray-700 mb-6">
            প্রশ্ন জিজ্ঞাসা করুন, অভিজ্ঞতা শেয়ার করুন এবং অন্যান্য পিতামাতাদের থেকে শিখুন।
          </p>
          <div className="space-y-3">
            <div className="bg-white/60 p-4 rounded-lg">
              <p className="font-bold text-gray-800">💬 সাম্প্রতিক আলোচনা</p>
              <p className="text-sm text-gray-600 mt-1">নতুন থেরাপি শুরু করার টিপস - ৫৩টি প্রতিক্রিয়া</p>
            </div>
            <div className="bg-white/60 p-4 rounded-lg">
              <p className="font-bold text-gray-800">💬 স্কুলের প্রস্তুতি</p>
              <p className="text-sm text-gray-600 mt-1">আমার শিশু স্কুলের জন্য প্রস্তুত নয় - ৩৭টি প্রতিক্রিয়া</p>
            </div>
            <div className="bg-white/60 p-4 rounded-lg">
              <p className="font-bold text-gray-800">💬 মেলটাউন কৌশল</p>
              <p className="text-sm text-gray-600 mt-1">কার্যকর মেলটাউন ম্যানেজমেন্ট কৌশল - ৬৫টি প্রতিক্রিয়া</p>
            </div>
          </div>
          <button className="mt-6 w-full bg-blue-600 text-white py-2 px-4 rounded-lg font-bold hover:bg-blue-700">
            ফোরামে যোগ দিন →
          </button>
        </div>

        {/* Q&A Section */}
        <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-8 rounded-2xl shadow-lg">
          <div className="flex items-center gap-3 mb-6">
            <MessageCircle className="text-green-600" size={32} />
            <h3 className="text-2xl font-bold text-gray-900">প্রশ্ন এবং উত্তর</h3>
          </div>
          <p className="text-gray-700 mb-6">
            অটিজম বিশেষজ্ঞদের কাছ থেকে আপনার প্রশ্নের উত্তর পান।
          </p>
          <div className="space-y-3">
            <div className="bg-white/60 p-4 rounded-lg">
              <p className="font-bold text-gray-800">❓ স্পিচ থেরাপি কত সময় লাগে?</p>
              <p className="text-sm text-gray-600 mt-1">প্রতিটি শিশু ভিন্ন, তবে সাধারণত ৬-১২ মাস...</p>
            </div>
            <div className="bg-white/60 p-4 rounded-lg">
              <p className="font-bold text-gray-800">❓ অটিস্টিক শিশু স্কুলে যেতে অস্বীকার করে</p>
              <p className="text-sm text-gray-600 mt-1">এটি সাধারণ। এখানে কিছু কৌশল আছে...</p>
            </div>
            <div className="bg-white/60 p-4 rounded-lg">
              <p className="font-bold text-gray-800">❓ আমার শিশু অন্যদের সাথে খেলতে চায় না</p>
              <p className="text-sm text-gray-600 mt-1">সামাজিক দক্ষতা সময়ের সাথে উন্নত হয়...</p>
            </div>
          </div>
          <button className="mt-6 w-full bg-green-600 text-white py-2 px-4 rounded-lg font-bold hover:bg-green-700">
            Q&A দেখুন →
          </button>
        </div>
      </div>

      {/* Parent Stories */}
      <section className="bg-white p-8 rounded-2xl mb-12 shadow-lg">
        <div className="flex items-center gap-3 mb-8">
          <Heart className="text-red-600" size={32} />
          <h2 className="text-3xl font-bold text-purple-900">পিতামাতার গল্প</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-gradient-to-br from-pink-50 to-red-50 p-8 rounded-2xl hover:shadow-lg transition">
            <div className="flex gap-4 mb-4">
              <div className="text-5xl">👩‍👧</div>
              <div>
                <h3 className="font-bold text-lg text-gray-900">রীমা এর গল্প</h3>
                <p className="text-sm text-gray-600">রিনা, ৭ বছর বয়সী</p>
              </div>
            </div>
            <p className="text-gray-700 mb-4">
              "আমার মেয়ে রিনা ৫ বছর বয়সে অটিজমের নির্ণয় পেয়েছিল। প্রথমে আমরা হতাশ ছিলাম, কিন্তু সঠিক থেরাপি এবং সহায়তার সাথে, তিনি অবিশ্বাস্য অগ্রগতি করেছেন। আজ তিনি স্কুলে ভর্তি এবং তার সঙ্গীরা তাকে ভালোবাসে।"
            </p>
            <p className="text-sm font-bold text-red-600">আরও পড়ুন →</p>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-8 rounded-2xl hover:shadow-lg transition">
            <div className="flex gap-4 mb-4">
              <div className="text-5xl">👨‍👦</div>
              <div>
                <h3 className="font-bold text-lg text-gray-900">রাজীবের গল্প</h3>
                <p className="text-sm text-gray-600">অনিল, ১০ বছর বয়সী</p>
              </div>
            </div>
            <p className="text-gray-700 mb-4">
              "আমার ছেলে অনিল অনেক চ্যালেঞ্জিং ছিল কিন্তু তার একটি অনন্য শক্তি ছিল - সঙ্গীত। আমরা সঙ্গীত থেরাপিতে মনোনিবেশ করেছি এবং এখন তিনি অনেক ভাল আচরণ করে এবং আত্মবিশ্বাসী।"
            </p>
            <p className="text-sm font-bold text-blue-600">আরও পড়ুন →</p>
          </div>

          <div className="bg-gradient-to-br from-yellow-50 to-orange-50 p-8 rounded-2xl hover:shadow-lg transition">
            <div className="flex gap-4 mb-4">
              <div className="text-5xl">👩‍👧‍👦</div>
              <div>
                <h3 className="font-bold text-lg text-gray-900">সুজিতার গল্প</h3>
                <p className="text-sm text-gray-600">দিশা, ৬ বছর বয়সী</p>
              </div>
            </div>
            <p className="text-gray-700 mb-4">
              "সম্প্রদায়ে অন্যান্য পিতামাতাদের সাথে সংযোগ আমার জীবন বদলে দিয়েছে। তারা বুঝে এবং সমর্থন করে। একা না থাকার অনুভূতি অমূল্য।"
            </p>
            <p className="text-sm font-bold text-orange-600">আরও পড়ুন →</p>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-teal-50 p-8 rounded-2xl hover:shadow-lg transition">
            <div className="flex gap-4 mb-4">
              <div className="text-5xl">👨‍👩‍👧</div>
              <div>
                <h3 className="font-bold text-lg text-gray-900">প্রিয়া এবং বিজয়ের গল্প</h3>
                <p className="text-sm text-gray-600">আর্জুন, ৮ বছর বয়সী</p>
              </div>
            </div>
            <p className="text-gray-700 mb-4">
              "আর্জুনের অটিজম আমাদের পরিবারকে আরও শক্তিশালী করেছে। আমরা শিখেছি ধৈর্য, সহানুভূতি এবং নিঃশর্ত ভালোবাসা কী। তিনি আমাদের সবচেয়ে বড় শিক্ষক।"
            </p>
            <p className="text-sm font-bold text-green-600">আরও পড়ুন →</p>
          </div>
        </div>
      </section>

      {/* Support Groups */}
      <section className="bg-white p-8 rounded-2xl mb-12 shadow-lg">
        <div className="flex items-center gap-3 mb-8">
          <Users className="text-purple-600" size={32} />
          <h2 className="text-3xl font-bold text-purple-900">সহায়তা গোষ্ঠী</h2>
        </div>

        <p className="text-lg text-gray-700 mb-8">
          আমাদের সাপ্তাহিক সহায়তা গোষ্ঠীতে যোগ দিন যেখানে পিতামাতা অভিজ্ঞতা শেয়ার করে এবং একে অপরকে সমর্থন করে।
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg text-blue-900 mb-2">📅 সোমবার সন্ধ্যা 6:00 PM</h3>
            <p className="text-gray-700 mb-4">প্রথমবারের পিতামাতার জন্য সহায়তা গোষ্ঠী</p>
            <button className="bg-blue-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-blue-700">যোগ দিন</button>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg text-green-900 mb-2">📅 বুধবার সন্ধ্যা 7:00 PM</h3>
            <p className="text-gray-700 mb-4">অভিজ্ঞ পিতামাতার জন্য সহায়তা গোষ্ঠী</p>
            <button className="bg-green-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-green-700">যোগ দিন</button>
          </div>

          <div className="bg-gradient-to-br from-yellow-50 to-orange-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg text-yellow-900 mb-2">📅 শনিবার সকাল 10:00 AM</h3>
            <p className="text-gray-700 mb-4">বাবাদের জন্য বিশেষ সহায়তা গোষ্ঠী</p>
            <button className="bg-yellow-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-yellow-700">যোগ দিন</button>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg text-purple-900 mb-2">📅 রবিবার দুপুর 2:00 PM</h3>
            <p className="text-gray-700 mb-4">শিক্ষকদের জন্য সহায়তা গোষ্ঠী</p>
            <button className="bg-purple-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-purple-700">যোগ দিন</button>
          </div>
        </div>
      </section>

      {/* Share & Connect */}
      <section className="bg-gradient-to-r from-purple-100 to-blue-100 p-8 rounded-2xl">
        <div className="flex items-center gap-3 mb-6">
          <Share2 className="text-purple-600" size={32} />
          <h2 className="text-2xl font-bold text-purple-900">শেয়ার এবং সংযোগ করুন</h2>
        </div>
        <p className="text-lg text-gray-700 mb-6">
          আপনার গল্প, সফলতা এবং চ্যালেঞ্জ শেয়ার করুন। সম্প্রদায়ে আপনার অভিজ্ঞতা অন্যদের সাহায্য করতে পারে।
        </p>
        <button className="bg-purple-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-purple-700 text-lg">
          আপনার গল্প শেয়ার করুন →
        </button>
      </section>
    </div>
  );
}