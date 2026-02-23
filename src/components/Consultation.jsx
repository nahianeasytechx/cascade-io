import React from 'react'

// Consultation CTA
const Consultation = () => (
<>
<div className="bg-background pb-5">
      <section className=" mb-12 relative overflow-hidden">
    <div className="absolute inset-0 bg-red-600/5 blur-3xl"></div>
    <div className="max-w-6xl mx-auto px-4 text-center relative z-10">
      <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900 dark:text-white">
        শুরু করুন একটি <span className="text-red-600 dark:text-blue-400">ফ্রি কনসালটেশন</span>
      </h2>
      <p className="text-gray-600 dark:text-gray-300 text-lg mb-12 max-w-3xl mx-auto">কোনো কমিটমেন্ট ছাড়াই দেখুন আমরা আপনার ব্যবসায় কীভাবে ভ্যালু যোগ করতে পারি</p>
      <div className="bg-white/80 dark:bg-gray-800/80 p-10 rounded-2xl border border-gray-200 dark:border-gray-600 shadow-xl max-w-2xl mx-auto relative backdrop-blur-md">
        <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-cyan-700 dark:bg-cyan-500 text-white dark:text-black text-sm font-bold px-6 py-2 rounded-full uppercase tracking-wider shadow-lg">সীমিত সংখ্যক স্লট</div>
        <h4 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 mt-2">১০০% ফ্রি, কোনো হিডেন চার্জ নেই</h4>
        <div className="w-16 h-1 bg-red-600 mx-auto mb-6"></div>
        <p className="text-gray-700 dark:text-gray-300 mb-8 leading-relaxed">আমরা শুধুমাত্র সিরিয়াস এন্টারপ্রেনারদের সাথে কাজ করি যারা তাদের ব্যবসা নেক্সট লেভেলে নিতে চান।</p>
        <div data-aos="fade-down" data-aos-delay="300" className="flex justify-center mb-6">
          <a href="#form" className="rounded-lg bg-red-600 dark:bg-blue-400 w-full md:w-auto px-10 py-4 text-lg text-white tracking-wide "> বুক করুন এখনই</a>
        </div>
        <p className="text-gray-500 text-xs uppercase font-semibold text-foreground">প্রতি সপ্তাহে মাত্র ৫টি স্লট</p>
      </div>
    </div>
  </section>
</div>
</>
);

export default Consultation