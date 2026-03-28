import { Phone, Mail, MapPin, Send, Heart } from 'lucide-react';

export default function Contact() {
  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-5xl font-bold text-purple-900 mb-12">আমাদের সাথে যোগাযোগ করুন</h1>

      <div className="grid md:grid-cols-2 gap-12 mb-12">
        {/* Contact Information */}
        <div className="space-y-6">
          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <h2 className="text-2xl font-bold text-purple-900 mb-6">আমাদের সাথে সংযোগ করুন</h2>
            
            <div className="space-y-6">
              <div className="flex gap-4">
                <Phone className="text-purple-600 flex-shrink-0 mt-1" size={28} />
                <div>
                  <h3 className="font-bold text-lg text-gray-900">ফোন</h3>
                  <p className="text-gray-600">+880 1700-123456</p>
                  <p className="text-gray-600">সোমবার-শুক্রবার: 9:00 AM - 6:00 PM</p>
                </div>
              </div>

              <div className="flex gap-4">
                <Mail className="text-blue-600 flex-shrink-0 mt-1" size={28} />
                <div>
                  <h3 className="font-bold text-lg text-gray-900">ইমেইল</h3>
                  <p className="text-gray-600">info@autismcarehub.com</p>
                  <p className="text-gray-600">support@autismcarehub.com</p>
                </div>
              </div>

              <div className="flex gap-4">
                <MapPin className="text-red-600 flex-shrink-0 mt-1" size={28} />
                <div>
                  <h3 className="font-bold text-lg text-gray-900">অফিস</h3>
                  <p className="text-gray-600">ঢাকা, বাংলাদেশ</p>
                  <p className="text-gray-600">সপ্তাহে ৬ দিন খোলা</p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Support */}
          <div className="bg-gradient-to-br from-purple-50 to-blue-50 p-8 rounded-2xl">
            <h3 className="font-bold text-lg text-purple-900 mb-4">দ্রুত সহায়তা</h3>
            <div className="space-y-3">
              <button className="w-full bg-purple-600 text-white py-2 px-4 rounded-lg font-bold hover:bg-purple-700 text-left">
                📞 তাৎক্ষণিক সাহায্য চাই
              </button>
              <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg font-bold hover:bg-blue-700 text-left">
                💬 লাইভ চ্যাট
              </button>
              <button className="w-full bg-green-600 text-white py-2 px-4 rounded-lg font-bold hover:bg-green-700 text-left">
                📅 পরামর্শ বুক করুন
              </button>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-white p-8 rounded-2xl shadow-lg">
          <h2 className="text-2xl font-bold text-purple-900 mb-6">আমাদের কাছে বার্তা পাঠান</h2>
          
          <form className="space-y-4">
            <div>
              <label className="block text-gray-700 font-bold mb-2">নাম *</label>
              <input
                type="text"
                placeholder="আপনার নাম"
                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-purple-600 outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-gray-700 font-bold mb-2">ইমেইল *</label>
              <input
                type="email"
                placeholder="আপনার ইমেইল"
                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-purple-600 outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-gray-700 font-bold mb-2">ফোন</label>
              <input
                type="tel"
                placeholder="আপনার ফোন নম্বর"
                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-purple-600 outline-none"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-bold mb-2">বিষয় *</label>
              <select className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-purple-600 outline-none">
                <option>বিষয় নির্বাচন করুন</option>
                <option>সাধারণ প্রশ্ন</option>
                <option>থেরাপি তথ্য</option>
                <option>সম্পদ অনুরোধ</option>
                <option>অংশীদারিত্ব</option>
                <option>অন্যান্য</option>
              </select>
            </div>

            <div>
              <label className="block text-gray-700 font-bold mb-2">বার্তা *</label>
              <textarea
                placeholder="আপনার বার্তা লিখুন"
                rows={5}
                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-purple-600 outline-none"
                required
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-purple-600 text-white py-3 rounded-lg font-bold hover:bg-purple-700 flex items-center justify-center gap-2"
            >
              <Send size={20} />
              বার্তা পাঠান
            </button>
          </form>
        </div>
      </div>

      {/* Helpline Section */}
      <section className="bg-gradient-to-r from-purple-600 to-blue-600 text-white p-8 rounded-2xl mb-12">
        <h2 className="text-3xl font-bold mb-8">জরুরি সহায়তা হটলাইন</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="text-5xl mb-3">🆘</div>
            <p className="text-lg font-bold">সংকটকালীন সহায়তা</p>
            <p className="text-2xl font-bold mt-3">+880 1700-999999</p>
            <p className="text-sm mt-2">২৪/৭ উপলব্ধ</p>
          </div>

          <div className="text-center">
            <div className="text-5xl mb-3">👨‍⚕️</div>
            <p className="text-lg font-bold">চিকিৎসা পরামর্শ</p>
            <p className="text-2xl font-bold mt-3">+880 1700-888888</p>
            <p className="text-sm mt-2">সপ্তাহে ৬ দিন</p>
          </div>

          <div className="text-center">
            <div className="text-5xl mb-3">💬</div>
            <p className="text-lg font-bold">সম্প্রদায় সহায়তা</p>
            <p className="text-2xl font-bold mt-3">+880 1700-777777</p>
            <p className="text-sm mt-2">সোম-শুক্র: 10 AM - 5 PM</p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-white p-8 rounded-2xl shadow-lg mb-12">
        <h2 className="text-3xl font-bold text-purple-900 mb-8">সাধারণ প্রশ্ন এবং উত্তর</h2>
        <div className="space-y-4">
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg text-blue-900 mb-2">❓ প্রথম পরামর্শের জন্য আমার খরচ কত হবে?</h3>
            <p className="text-gray-700">প্রথম পরামর্শ বিনামূল্যে এবং অনলাইন বা অফলাইনে উপলব্ধ।</p>
          </div>

          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg text-green-900 mb-2">❓ আমি কীভাবে আমার শিশুর জন্য থেরাপিস্ট খুঁজে পাব?</h3>
            <p className="text-gray-700">আমরা আমাদের নেটওয়ার্কে প্রত্যয়িত থেরাপিস্টদের রেফার করতে পারি। আমাদের সাথে যোগাযোগ করুন।</p>
          </div>

          <div className="bg-gradient-to-r from-yellow-50 to-orange-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg text-yellow-900 mb-2">❓ অনলাইন থেরাপি উপলব্ধ?</h3>
            <p className="text-gray-700">হ্যাঁ, আমরা সম্পূর্ণ অনলাইন থেরাপি সেশন অফার করি।</p>
          </div>

          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg">
            <h3 className="font-bold text-lg text-purple-900 mb-2">❓ আমি কতজন শিশুর জন্য সহায়তা পেতে পারি?</h3>
            <p className="text-gray-700">আমরা সকল বয়সের অটিস্টিক শিশুদের সহায়তা করি - প্রাক-স্কুল থেকে কিশোর।</p>
          </div>
        </div>
      </section>

      {/* Feedback Section */}
      <section className="bg-gradient-to-r from-pink-100 to-purple-100 p-8 rounded-2xl">
        <div className="flex items-center gap-3 mb-6">
          <Heart className="text-red-600" size={32} />
          <h2 className="text-3xl font-bold text-purple-900">আপনার প্রতিক্রিয়া আমাদের জন্য গুরুত্বপূর্ণ</h2>
        </div>
        <p className="text-lg text-gray-700 mb-6">
          আমরা আমাদের সেবা উন্নত করতে চাই। আপনার অভিজ্ঞতা এবং পরামর্শ শেয়ার করুন।
        </p>
        <button className="bg-purple-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-purple-700">
          প্রতিক্রিয়া প্রদান করুন →
        </button>
      </section>
    </div>
  );
}