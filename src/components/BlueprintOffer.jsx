import React from "react";
import { PackageX, TrendingUp, CheckCircle } from "lucide-react";
const BlueprintOffer = () => (
  <>
    <div className="bg-background py-5 lg:py-16">
      <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 ">
        <section className="container mx-auto px-4 flex ">
          <div  className="bg-white dark:bg-gray-800/50 rounded-2xl p-8 md:p-12 border border-gray-200 dark:border-gray-700 shadow-xl relative overflow-hidden">
            <h2 className="text-2xl md:text-4xl font-bold text-center mb-2 text-gray-900 dark:text-white">
              আমাদের{" "}
              <span className="text-red-600 dark:text-blue-400">
                ফ্রি ব্লুপ্রিন্ট
              </span>{" "}
              নিয়ে দেখুন কীভাবে শুরু করবেন
            </h2>
            <p className="text-center text-gray-600 dark:text-gray-300 mb-8 max-w-4xl mx-auto text-base md:text-lg">
              এই ১ ঘণ্টার কনসালটেশনে আমরা আপনার ব্যবসার{" "}
              <strong>বর্তমান অবস্থা এনালাইসিস</strong> করব এবং একটি কাস্টমাইজড
              রোডম্যাপ দিব।
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white dark:bg-black/30 p-6 rounded-xl border border-gray-200 dark:border-gray-600 shadow-sm">
                <PackageX className="w-8 h-8 text-cyan-700 dark:text-cyan-400 mb-3" />
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                  সমস্যা চিহ্নিত করুন
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  আপনার ব্যবসায় কোথায় লিকেজ হচ্ছে সেটা ডেটা দিয়ে দেখান
                </p>
              </div>
              <div className="bg-white dark:bg-black/30 p-6 rounded-xl border border-gray-200 dark:border-gray-600 shadow-sm">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                  সলিউশন পান
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  পরবর্তী ৩০-৯০ দিনে কী করবেন তার স্টেপ বাই স্টেপ প্ল্যান
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className=" px-4 flex justify-end mt-3 lg:mt-0">
          <div className=" w-full bg-white dark:bg-gray-800/50 rounded-2xl p-8 md:p-12 border border-gray-200 dark:border-gray-700 shadow-xl relative overflow-hidden">
          
            <div data-aos="fade-right" data-aos-delay="300" className="mt-8 ">
              <h3 className="text-x md:text-2xl lg:text-3xl text-gray-900 dark:text-white font-bold mb-4">
                এই সেশনে আপনি পাবেন:
              </h3>
              <ul className="inline-block text-left space-y-2 mb-6 text-gray-700 dark:text-gray-300">
                {[
                  "বিজনেস হেলথ চেকআপ রিপোর্ট",
                  "প্রফিট ইমপ্রুভমেন্ট রোডম্যাপ",
                  "কাস্টমাইজড MIS টেমপ্লেট (যদি প্রয়োজন হয়)",
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600" /> {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </div>
    </div>
  </>
);

export default BlueprintOffer;
