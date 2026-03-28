import { Heart, MessageSquare, Zap, Music } from 'lucide-react';

export default function TherapySupport() {
  const therapies = [
    {
      title: 'বক্তৃতা থেরাপি',
      icon: MessageSquare,
      color: 'from-blue-50 to-cyan-50',
      description: 'যোগাযোগ এবং ভাষা দক্ষতা উন্নয়ন',
      benefits: [
        'উচ্চারণ এবং স্পষ্টতা উন্নত করে',
        'শব্দভাণ্ডার বিস্তৃত করে',
        'সামাজিক যোগাযোগ দক্ষতা শেখায়',
        'শোনা এবং বোঝার ক্ষমতা বৃদ্ধি করে'
      ]
    },
    {
      title: 'ব্যবসায়িক থেরাপি',
      icon: Heart,
      color: 'from-green-50 to-emerald-50',
      description: 'দৈনন্দিন জীবনের দক্ষতা এবং স্বাধীনতা',
      benefits: [
        'সূক্ষ্ম মোটর দক্ষতা উন্নয়ন',
        'দৈনন্দিন কাজকর্ম শেখা',
        'স্ব-যত্ন দক্ষতা উন্নতি',
        'সংবেদনশীল সংবেদনশীলতা পরিচালনা'
      ]
    },
    {
      title: 'আচরণগত থেরাপি (ABA)',
      icon: Zap,
      color: 'from-yellow-50 to-orange-50',
      description: 'আচরণ পরিবর্তন এবং দক্ষতা উন্নয়ন',
      benefits: [
        'ইতিবাচক আচরণ উৎসাহিত করে',
        'চ্যালেঞ্জিং আচরণ হ্রাস করে',
        'নতুন দক্ষতা শেখায়',
        'আত্মবিশ্বাস এবং স্বাধীনতা তৈরি করে'
      ]
    },
    {
      title: 'সংবেদনশীল থেরাপি',
      icon: Music,
      color: 'from-purple-50 to-pink-50',
      description: 'সংবেদনশীল প্রক্রিয়াকরণ উন্নয়ন',
      benefits: [
        'সংবেদনশীল সংবেদনশীলতা পরিচালনা',
        'মোটর পরিকল্পনা উন্নত করে',
        'ভারসাম্য এবং সমন্বয় উন্নতি',
        'চাপ এবং উদ্বেগ হ্রাস করে'
      ]
    }
  ];

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-5xl font-bold text-purple-900 mb-12">থেরাপি এবং সহায়তা গাইড</h1>

      <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-8 rounded-2xl mb-12">
        <h2 className="text-2xl font-bold text-purple-900 mb-4">বিভিন্ন ধরনের থেরাপি এবং তাদের সুবিধা</h2>
        <p className="text-lg text-gray-700">
          প্রতিটি অটিস্টিক শিশুর অনন্য চাহিদা রয়েছে। এখানে বিভিন্ন ধরনের থেরাপি রয়েছে যা সাহায্য করতে পারে:
        </p>
      </div>

      {/* Therapies Grid */}
      <div className="grid md:grid-cols-2 gap-8 mb-12">
        {therapies.map((therapy, index) => {
          const IconComponent = therapy.icon;
          return (
            <div
              key={index}
              className={`bg-gradient-to-br ${therapy.color} p-8 rounded-2xl shadow-lg hover:shadow-xl transition`}
            >
              <div className="flex items-center gap-4 mb-6">
                <IconComponent className="text-purple-600" size={40} />
                <h3 className="text-2xl font-bold text-gray-900">{therapy.title}</h3>
              </div>
              <p className="text-gray-700 mb-6 font-semibold">{therapy.description}</p>
              <div className="bg-white/60 p-4 rounded-lg">
                <h4 className="font-bold text-gray-900 mb-3">✨ সুবিধা:</h4>
                <ul className="space-y-2">
                  {therapy.benefits.map((benefit, benefitIndex) => (
                    <li key={benefitIndex} className="flex items-start gap-2 text-gray-700">
                      <span className="text-green-600 font-bold">✓</span>
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>

      {/* Additional Therapies */}
      <section className="bg-white p-8 rounded-2xl mb-12 shadow-lg">
        <h2 className="text-3xl font-bold text-purple-900 mb-8">অন্যান্য সহায়ক থেরাপি</h2>
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-pink-50 to-red-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg text-red-900 mb-2">🎨 শিল্প থেরাপি</h3>
            <p className="text-gray-700">সৃজনশীল স্ব-প্রকাশ এবং আবেগ প্রক্রিয়াকরণ সহায়তা করে। শিল্প মাধ্যমে শিশুরা তাদের অনুভূতি যোগাযোগ করতে পারে।</p>
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg text-blue-900 mb-2">🎵 সঙ্গীত থেরাপি</h3>
            <p className="text-gray-700">সঙ্গীত যোগাযোগ, আবেগ নিয়ন্ত্রণ এবং সামাজিক দক্ষতা উন্নয়নে সহায়তা করে। সঙ্গীত অনেক অটিস্টিক শিশুকে গভীরভাবে সংযুক্ত করে।</p>
          </div>

          <div className="bg-gradient-to-r from-green-50 to-cyan-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg text-green-900 mb-2">🐴 ঘোড়া-সহায়ক থেরাপি (ইকুইথেরাপি)</h3>
            <p className="text-gray-700">প্রাণীদের সাথে মিথস্ক্রিয়া মোটর দক্ষতা, ভারসাম্য এবং মানসিক স্বাস্থ্য উন্নয়নে সহায়তা করে।</p>
          </div>

          <div className="bg-gradient-to-r from-yellow-50 to-orange-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg text-orange-900 mb-2">🐶 প্রাণী-সহায়ক থেরাপি</h3>
            <p className="text-gray-700">পোষা প্রাণীদের সাথে কাজ করা সামাজিক দক্ষতা, দায়বদ্ধতা এবং আবেগজনক সমর্থন উন্নত করে।</p>
          </div>

          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg text-purple-900 mb-2">🧘 মাইন্ডফুলনেস এবং যোগ</h3>
            <p className="text-gray-700">শিশুদের উদ্বেগ পরিচালনা করতে, ফোকাস উন্নত করতে এবং আত্ম-সচেতনতা বিকাশে সহায়তা করে।</p>
          </div>
        </div>
      </section>

      {/* Finding Right Therapist */}
      <section className="bg-white p-8 rounded-2xl mb-12 shadow-lg">
        <h2 className="text-3xl font-bold text-purple-900 mb-8">সঠিক থেরাপিস্ট খুঁজে পাওয়া</h2>
        <div className="space-y-4">
          <div className="bg-blue-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg text-blue-900 mb-2">✓ যোগ্যতা এবং অভিজ্ঞতা পরীক্ষা করুন</h3>
            <p className="text-gray-700">থেরাপিস্টের অটিজম এবং তাদের পদ্ধতি সম্পর্কে যথাযথ প্রশিক্ষণ এবং অভিজ্ঞতা রয়েছে কিনা তা নিশ্চিত করুন।</p>
          </div>

          <div className="bg-green-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg text-green-900 mb-2">✓ সম্মান এবং স্বীকৃতি পদ্ধতি খুঁজুন</h3>
            <p className="text-gray-700">"প্রতিকার" করার চেয়ে অটিজমকে স্বাভাবিক বৈচিত্র্য হিসাবে গ্রহণ করে এমন থেরাপিস্ট বেছে নিন।</p>
          </div>

          <div className="bg-yellow-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg text-yellow-900 mb-2">✓ আপনার শিশুর সাথে খাপ খান</h3>
            <p className="text-gray-700">নিশ্চিত করুন যে আপনার শিশু থেরাপিস্টের সাথে পছন্দ করে এবং একটি ভাল সম্পর্ক তৈরি হয়।</p>
          </div>

          <div className="bg-purple-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg text-purple-900 mb-2">✓ পিতামাতা সম্পৃক্ততা এবং সহযোগিতা</h3>
            <p className="text-gray-700">সর্বোত্তম থেরাপিস্টরা পিতামাতাদের সাথে ঘনিষ্ঠভাবে কাজ করে এবং বাড়িতে অনুশীলনের পরামর্শ প্রদান করে।</p>
          </div>

          <div className="bg-red-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg text-red-900 mb-2">✓ স্বচ্ছতা এবং দক্ষতা</h3>
            <p className="text-gray-700">থেরাপিস্ট তাদের পদ্ধতি, লক্ষ্য এবং অগ্রগতি সম্পর্কে স্পষ্ট হওয়া উচিত।</p>
          </div>
        </div>
      </section>

      {/* Self-Care for Parents */}
      <section className="bg-gradient-to-r from-pink-100 to-purple-100 p-8 rounded-2xl shadow-lg">
        <h2 className="text-3xl font-bold text-purple-900 mb-8">পিতামাতাদের জন্য আত্ম-যত্ন</h2>
        <p className="text-lg text-gray-700 mb-6">
          আপনার সন্তানের যত্ন নেওয়া গুরুত্বপূর্ণ, কিন্তু আপনার নিজের যত্ন নেওয়াও সমান গুরুত্বপূর্ণ।
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-white/60 p-4 rounded-lg">
            <p className="text-gray-800">💚 নিয়মিত ব্রেক নিন</p>
          </div>
          <div className="bg-white/60 p-4 rounded-lg">
            <p className="text-gray-800">💚 সহায়তা দল খুঁজুন</p>
          </div>
          <div className="bg-white/60 p-4 rounded-lg">
            <p className="text-gray-800">💚 নিজের জন্য কার্যকলাপ বজায় রাখুন</p>
          </div>
          <div className="bg-white/60 p-4 rounded-lg">
            <p className="text-gray-800">💚 থেরাপি বা পরামর্শ বিবেচনা করুন</p>
          </div>
          <div className="bg-white/60 p-4 rounded-lg">
            <p className="text-gray-800">💚 অন্যান্য পিতামাতাদের সাথে সংযোগ করুন</p>
          </div>
          <div className="bg-white/60 p-4 rounded-lg">
            <p className="text-gray-800">💚 বাস্তবসম্মত প্রত্যাশা নির্ধারণ করুন</p>
          </div>
        </div>
      </section>
    </div>
  );
}