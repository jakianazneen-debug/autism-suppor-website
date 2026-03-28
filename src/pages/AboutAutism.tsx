import { CheckCircle, AlertCircle } from 'lucide-react';

export default function AboutAutism() {
  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-5xl font-bold text-purple-900 mb-12">অটিজম সম্পর্কে জানুন</h1>

      {/* What is Autism */}
      <section className="bg-white p-8 rounded-2xl mb-8 shadow-lg">
        <h2 className="text-3xl font-bold text-blue-900 mb-6">অটিজম কি?</h2>
        <p className="text-lg text-gray-700 mb-4">
          অটিজম স্পেকট্রাম ডিসঅর্ডার (এএসডি) একটি নিউরোডেভেলপমেন্টাল অবস্থা যা যোগাযোগ, সামাজিক মিথস্ক্রিয়া এবং আচরণকে প্রভাবিত করে। এটি জন্মের সময় থেকে বা প্রাথমিক শৈশবে শুরু হয়।
        </p>
        <p className="text-lg text-gray-700">
          অটিজম একটি "রোগ" নয়, এটি একটি স্বাভাবিক বৈচিত্র্য যা প্রতিটি ব্যক্তির মধ্যে আলাদাভাবে প্রকাশ পায়। প্রতিটি অটিস্টিক ব্যক্তি অনন্য শক্তি এবং চ্যালেঞ্জ সহ আসে।
        </p>
      </section>

      {/* Early Signs */}
      <section className="bg-white p-8 rounded-2xl mb-8 shadow-lg">
        <h2 className="text-3xl font-bold text-blue-900 mb-6">প্রাথমিক লক্ষণ</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-red-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg text-red-900 mb-4">সামাজিক চ্যালেঞ্জ</h3>
            <ul className="space-y-2 text-gray-700">
              <li>• চোখের যোগাযোগ এড়ানো</li>
              <li>• ভাবপ্রকাশ বোঝায় কঠিনতা</li>
              <li>• সামাজিক মিথস্ক্রিয়ায় অসুবিধা</li>
              <li>• একা খেলার পছন্দ</li>
            </ul>
          </div>

          <div className="bg-blue-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg text-blue-900 mb-4">যোগাযোগ চ্যালেঞ্জ</h3>
            <ul className="space-y-2 text-gray-700">
              <li>• বিলম্বিত কথোপকথন</li>
              <li>• পুনরাবৃত্তিমূলক কথা বা ইকোলালিয়া</li>
              <li>• নির্দেশনা বোঝায় কঠিনতা</li>
              <li>• শব্দ ব্যবহারে অপ্রত্যাশিত উপায়</li>
            </ul>
          </div>

          <div className="bg-yellow-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg text-yellow-900 mb-4">আচরণগত বৈশিষ্ট্য</h3>
            <ul className="space-y-2 text-gray-700">
              <li>• পুনরাবৃত্তিমূলক গতিবিধি (উইনিং, স্পিনিং)</li>
              <li>• নিয়মের প্রতি তীব্র মনোযোগ</li>
              <li>• পরিবর্তন সহ্য করতে অসুবিধা</li>
              <li>• বিশেষ আগ্রহে গভীর মনোনিবেশ</li>
            </ul>
          </div>

          <div className="bg-purple-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg text-purple-900 mb-4">সংবেদনশীল সংবেদনশীলতা</h3>
            <ul className="space-y-2 text-gray-700">
              <li>• শব্দের প্রতি অত্যধিক সংবেদনশীল</li>
              <li>• উজ্জ্বল আলো এড়ানো</li>
              <li>• নির্দিষ্ট টেক্সচার পছন্দ</li>
              <li>• স্পর্শে অসহিষ্ণুতা বা অতি-সংবেদনশীলতা</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Myths vs Facts */}
      <section className="bg-white p-8 rounded-2xl mb-8 shadow-lg">
        <h2 className="text-3xl font-bold text-blue-900 mb-6">মিথ্যা বনাম সত্য</h2>
        <div className="space-y-4">
          <div className="bg-red-50 p-6 rounded-lg border-l-4 border-red-600">
            <div className="flex gap-4">
              <AlertCircle className="text-red-600 flex-shrink-0" size={24} />
              <div>
                <h3 className="font-bold text-lg text-red-900">মিথ্যা: অটিজম ভ্যাকসিন দ্বারা সৃষ্ট হয়</h3>
                <p className="text-gray-700">এটি সম্পূর্ণ মিথ্যা। বৈজ্ঞানিক গবেষণা প্রমাণ করে ভ্যাকসিন এবং অটিজমের মধ্যে কোন সংযোগ নেই।</p>
              </div>
            </div>
          </div>

          <div className="bg-green-50 p-6 rounded-lg border-l-4 border-green-600">
            <div className="flex gap-4">
              <CheckCircle className="text-green-600 flex-shrink-0" size={24} />
              <div>
                <h3 className="font-bold text-lg text-green-900">সত্য: অটিজম জীবনভর থাকে কিন্তু পরিচালনাযোগ্য</h3>
                <p className="text-gray-700">সঠিক সহায়তা এবং থেরাপির সাথে, অটিস্টিক ব্যক্তিরা দক্ষতা শিখতে এবং তাদের জীবন সফলভাবে পরিচালনা করতে পারে।</p>
              </div>
            </div>
          </div>

          <div className="bg-red-50 p-6 rounded-lg border-l-4 border-red-600">
            <div className="flex gap-4">
              <AlertCircle className="text-red-600 flex-shrink-0" size={24} />
              <div>
                <h3 className="font-bold text-lg text-red-900">মিথ্যা: অটিজম একটি মানসিক অসুস্থতা</h3>
                <p className="text-gray-700">অটিজম একটি নিউরোডেভেলপমেন্টাল অবস্থা, মানসিক অসুস্থতা নয়। অটিস্টিক ব্যক্তিরা সম্পূর্ণভাবে বুদ্ধিমান এবং সচেতন থাকে।</p>
              </div>
            </div>
          </div>

          <div className="bg-green-50 p-6 rounded-lg border-l-4 border-green-600">
            <div className="flex gap-4">
              <CheckCircle className="text-green-600 flex-shrink-0" size={24} />
              <div>
                <h3 className="font-bold text-lg text-green-900">সত্য: প্রতিটি অটিস্টিক ব্যক্তি আলাদা</h3>
                <p className="text-gray-700">"একজন অটিস্টিক ব্যক্তিকে জানা মানে একজন অটিস্টিক ব্যক্তিকে জানা" - প্রতিটি ব্যক্তি অনন্য চাহিদা এবং শক্তি সহ আসে।</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Autism Spectrum */}
      <section className="bg-white p-8 rounded-2xl shadow-lg">
        <h2 className="text-3xl font-bold text-blue-900 mb-6">অটিজম স্পেকট্রাম ব্যাখ্যা করা</h2>
        <p className="text-lg text-gray-700 mb-6">
          অটিজম একটি "স্পেকট্রাম" যার অর্থ এটি সবার জন্য আলাদাভাবে প্রকাশ পায়। কিছু লোক অত্যন্ত চাহিদাসম্পন্ন অঞ্চলে থাকে যখন অন্যরা তুলনামূলকভাবে স্বাধীন থাকে।
        </p>
        <div className="space-y-4">
          <div className="bg-gradient-to-r from-red-50 to-orange-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg text-red-900 mb-2">উচ্চ সহায়তা চাহিদা</h3>
            <p className="text-gray-700">উল্লেখযোগ্য যোগাযোগ চ্যালেঞ্জ এবং স্ব-যত্নের জন্য নিবিড় সহায়তার প্রয়োজন।</p>
          </div>

          <div className="bg-gradient-to-r from-yellow-50 to-green-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg text-yellow-900 mb-2">মধ্যম সহায়তা চাহিদা</h3>
            <p className="text-gray-700">নির্দিষ্ট ক্ষেত্রে সহায়তা প্রয়োজন কিন্তু অনেক ক্ষেত্রে স্বাধীন।</p>
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg text-blue-900 mb-2">কম সহায়তা চাহিদা</h3>
            <p className="text-gray-700">সূক্ষ্ম চ্যালেঞ্জ যা যত্নে পরিচালনা করা যায় এবং ন্যূনতম চিহ্নিত সমর্থন প্রয়োজন।</p>
          </div>
        </div>
      </section>
    </div>
  );
}