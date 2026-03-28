import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function AutismCenters() {
  const centers = [
    {
      name: 'বঙ্গীয় অটিজম কেয়ার সেন্টার',
      location: 'ঢাকা, বাংলাদেশ',
      phone: '+880 1700-123456',
      email: 'info@bengaliautismcare.com',
      services: ['বক্তৃতা থেরাপি', 'ব্যবসায়িক থেরাপি', 'আচরণগত থেরাপি'],
      hours: 'সোমবার-শুক্রবার: ৯:০০ AM - ৬:০০ PM'
    },
    {
      name: 'শিশু বিকাশ কেন্দ্র',
      location: 'চট্টগ্রাম, বাংলাদেশ',
      phone: '+880 1700-234567',
      email: 'contact@childdev.com',
      services: ['সংবেদনশীল থেরাপি', 'শিক্ষাগত মূল্যায়ন', 'পরিবার পরামর্শ'],
      hours: 'সোমবার-শনিবার: ৮:০০ AM - ৭:০০ PM'
    },
    {
      name: 'স্পেশাল নিডস স্টাডি সেন্টার',
      location: 'সিলেট, বাংলাদেশ',
      phone: '+880 1700-345678',
      email: 'support@specialneeds.com',
      services: ['স্পিচ থেরাপি', 'একাডেমিক সমর্থন', 'সামাজিক দক্ষতা প্রশিক্ষণ'],
      hours: 'মঙ্গলবার-রবিবার: ১০:০০ AM - ৫:০০ PM'
    },
    {
      name: 'নিউরোডেভেলপমেন্ট ক্লিনিক',
      location: 'খুলনা, বাংলাদেশ',
      phone: '+880 1700-456789',
      email: 'clinic@neurodev.com',
      services: ['বহুবিষয়ক মূল্যায়ন', 'চিকিৎসা পরামর্শ', 'থেরাপি সমন্বয়'],
      hours: 'সপ্তাহে ৬ দিন: ৯:০০ AM - ৪:০০ PM'
    }
  ];

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-5xl font-bold text-purple-900 mb-12">অটিজম কেন্দ্র এবং থেরাপিস্ট খুঁজুন</h1>

      <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-8 rounded-2xl mb-12">
        <h2 className="text-2xl font-bold text-purple-900 mb-4">আপনার কাছাকাছি কেন্দ্র খুঁজুন</h2>
        <p className="text-lg text-gray-700 mb-6">
          আমাদের সম্পূর্ণ তালিকায় থেরাপি এবং সহায়তা সেবা প্রদানকারী অটিজম কেন্দ্র রয়েছে।
        </p>
        
        <div className="flex gap-4 mb-6">
          <input
            type="text"
            placeholder="শহর বা এলাকা খুঁজুন..."
            className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-600 outline-none"
          />
          <button className="bg-purple-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-purple-700">
            খুঁজুন
          </button>
        </div>

        <div className="flex gap-4 flex-wrap">
          <button className="bg-white text-purple-600 border-2 border-purple-600 px-6 py-2 rounded-lg font-bold hover:bg-purple-50">
            সমস্ত কেন্দ্র দেখুন
          </button>
          <button className="bg-white text-blue-600 border-2 border-blue-600 px-6 py-2 rounded-lg font-bold hover:bg-blue-50">
            আমার কাছাকাছি (20km)
          </button>
        </div>
      </div>

      {/* Centers Grid */}
      <div className="space-y-6 mb-12">
        {centers.map((center, index) => (
          <div key={index} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-2xl font-bold text-purple-900 mb-6">{center.name}</h3>
                
                <div className="space-y-4 mb-6">
                  <div className="flex gap-3">
                    <MapPin className="text-red-600 flex-shrink-0" size={24} />
                    <div>
                      <p className="font-bold text-gray-800">অবস্থান</p>
                      <p className="text-gray-600">{center.location}</p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Phone className="text-blue-600 flex-shrink-0" size={24} />
                    <div>
                      <p className="font-bold text-gray-800">ফোন</p>
                      <p className="text-gray-600">{center.phone}</p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Mail className="text-green-600 flex-shrink-0" size={24} />
                    <div>
                      <p className="font-bold text-gray-800">ইমেইল</p>
                      <p className="text-gray-600">{center.email}</p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Clock className="text-orange-600 flex-shrink-0" size={24} />
                    <div>
                      <p className="font-bold text-gray-800">কার্যসময়</p>
                      <p className="text-gray-600">{center.hours}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-bold text-lg text-gray-900 mb-4">সেবা প্রদান করে:</h4>
                <div className="space-y-2 mb-6">
                  {center.services.map((service, serviceIndex) => (
                    <div key={serviceIndex} className="bg-gradient-to-r from-purple-50 to-blue-50 p-3 rounded-lg">
                      <p className="text-gray-800 font-semibold">✓ {service}</p>
                    </div>
                  ))}
                </div>
                
                <div className="flex gap-3">
                  <button className="flex-1 bg-purple-600 text-white py-2 px-4 rounded-lg font-bold hover:bg-purple-700">
                    আরও তথ্য
                  </button>
                  <button className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg font-bold hover:bg-blue-700">
                    যোগাযোগ করুন
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* How to Choose */}
      <section className="bg-white p-8 rounded-2xl shadow-lg">
        <h2 className="text-3xl font-bold text-purple-900 mb-8">সঠিক কেন্দ্র কীভাবে বেছে নেবেন</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-blue-50 p-6 rounded-lg">
            <div className="text-4xl mb-3">🏢</div>
            <h3 className="font-bold text-lg text-blue-900 mb-2">অভিজ্ঞতা এবং যোগ্যতা</h3>
            <p className="text-gray-700">নিশ্চিত করুন যে কেন্দ্রটি অটিজম সম্পর্কে প্রমাণ-ভিত্তিক পদ্ধতি ব্যবহার করে এবং যোগ্য থেরাপিস্ট রয়েছে।</p>
          </div>

          <div className="bg-green-50 p-6 rounded-lg">
            <div className="text-4xl mb-3">👨‍👩‍👧</div>
            <h3 className="font-bold text-lg text-green-900 mb-2">পারিবারিক সম্পৃক্ততা</h3>
            <p className="text-gray-700">এমন কেন্দ্র খুঁজুন যা পিতামাতা প্রশিক্ষণ এবং পরামর্শ প্রদান করে।</p>
          </div>

          <div className="bg-yellow-50 p-6 rounded-lg">
            <div className="text-4xl mb-3">📍</div>
            <h3 className="font-bold text-lg text-yellow-900 mb-2">অবস্থান এবং সুবিধা</h3>
            <p className="text-gray-700">আপনার বাড়ির কাছে একটি কেন্দ্র বেছে নিন যা নমনীয় সময়সূচী প্রদান করে।</p>
          </div>
        </div>
      </section>
    </div>
  );
}