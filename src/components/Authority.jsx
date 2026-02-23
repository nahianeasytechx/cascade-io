import React from "react";
import { CheckCircle } from "lucide-react";
import img1 from "/src/assets/WhatsApp Image 2026-02-22 at 10.38.28 AM.jpeg";
import img2 from "/src/assets/WhatsApp Image 2026-02-22 at 10.36.03 AM.jpeg";
import img3 from "/src/assets/WhatsApp Image 2026-02-22 at 10.35.38 AM.jpeg";

const consultants = [
  {
    src: img1,
    name: "Mehedi H. Jony",
    title: "Founder & CSO, Easy Tech Solutions",
    title2: "Head of IT & Digital Marketing, The Premium Homes Ltd.",
  },
  {
    src: img2,
    name: "Syed Sakib Ahmed ",
    title: "CEO, Storemonk AI",
    title2: "(Ex- 10 Minute School, Agroshift)",
  },
  {
    src: img3,
    name: "Mainul Haque Mahi",
    title: "COO, Stoemonk AI",
    title2: "(Ex- Agroshift, Freshie Farm)",
  },
];

const Authority = () => (
  <div className="bg-background py-5 lg:py-20 overflow-x-hidden">
    <section className="shadow-xl container mx-auto px-4 mb-16" id="about">
      <div className="border border-gray-300 dark:border-gray-700 p-2 md:p-4 rounded-lg mb-8 bg-white dark:bg-gray-800/50">
        <h2 className="text-center text-xl md:text-2xl font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-widest">
          Meet The Consultant
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-8 items-center">
        {/* Image grid: stacks on mobile, 3 columns on md+ */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {consultants.map((item, i) => (
            <div
              key={i}
              className="rounded-xl overflow-hidden shadow-2xl border border-gray-200 dark:border-gray-700 relative"
              style={{ aspectRatio: "3 / 4" }}
            >
              <img
                src={item.src}
                alt={item.name}
                className="w-full h-full object-cover hover:scale-105 transition-all duration-500"
              />
              <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black via-black/60 to-transparent p-3 pt-12">
                <h3 className="text-sm font-bold text-white leading-tight">
                  {item.name}
                </h3>
                {item.title && (
                  <>
                    <p className="text-cyan-400 text-xs font-semibold leading-tight mt-0.5">
                      {item.title}
                    </p>
                    <p className="text-cyan-400 text-xs font-semibold leading-tight mt-0.5">
                      {item.title2}
                    </p>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>

        <div
          data-aos="fade-left"
          data-aos-delay="300"
          className="bg-white dark:bg-gray-800/50 p-8 rounded-xl border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 leading-relaxed shadow-lg"
        >
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            ২০২৬ সালের স্মার্ট বিজনেস মডেলে আপনাকে স্বাগতম
          </h3>
          <p className="mb-4">
            বিগত ৫ বছরে বাংলাদেশের ই-কমার্স ইন্ডাস্ট্রি আমূল বদলে গেছে।
            গতানুগতিক "বুস্ট করলাম আর সেল হলো" মডেলে এখন আর ব্যবসা টেকে না।
          </p>
          <p className="mb-4">
            আমি কাজ করছি বাংলাদেশের <strong>SME মার্কেট</strong> নিয়ে, যেখানে
            ডেটা এবং এনালিটিক্স ব্যবহার করে আমরা লস মেকিং বিজনেসকে প্রফিটেবল
            করছি।
          </p>
          <p className="mb-4">
            আমার লক্ষ্য আপনাকে কোনো "ম্যাজিক ট্রিক" শেখানো নয়, বরং একটি{" "}
            <strong>সাসটেইনেবল বিজনেস ইকোসিস্টেম</strong> তৈরি করে দেয়া, যা
            আপনাকে মানসিক শান্তি (Hishab to Shanti) এনে দেবে।
          </p>
          <ul className="space-y-2 mt-6">
            {[
              "৫+ বছরের ইন্ডাস্ট্রি অভিজ্ঞতা",
              "৫০+ কোটি টাকার পোর্টফোলিও ম্যানেজমেন্ট",
            ].map((cred, i) => (
              <li
                key={i}
                className="flex items-center gap-2 text-gray-800 dark:text-white font-semibold"
              >
                <CheckCircle className="w-5 h-5 text-red-600 dark:text-blue-400" />{" "}
                {cred}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  </div>
);

export default Authority;