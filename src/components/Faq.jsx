import React from 'react'
import AccordionItem from './AccordionItem';

const Faq = () => {
  const faqs = [
    { q: "এই সার্ভিস কি সব ধরনের ব্যবসার জন্য?", a: "না, আমরা মূলত কাজ করি SME (Small & Medium Enterprise) যারা মাসিক ৫ লাখ+ রেভিনিউ করে। স্টার্টআপদের জন্য আলাদা প্যাকেজ আছে।" },
    { q: "কনসালটেশন কতদিন লাগবে?", a: "প্রথম সেশন ১ ঘণ্টা। এরপর যদি আমরা একসাথে কাজ করি, তাহলে সাধারণত ৩০-৯০ দিনের একটি এনগেজমেন্ট হয়।" },
    { q: "খরচ কেমন হবে?", a: "প্রথম কনসালটেশন সম্পূর্ণ ফ্রি। পরবর্তী সার্ভিসের জন্য আপনার ব্যবসার সাইজ এবং প্রয়োজন অনুযায়ী কাস্টম প্রাইসিং।" }
  ];

  return (
<div className="bg-background py-5 lg:py-20" id='faq'>
        <section className="max-w-5xl mx-auto px-4 lg:mt-20">
      <h2 className="text-3xl font-bold text-center lg:text-start text-cyan-700 dark:text-cyan-400 mb-8">সচরাচর জিজ্ঞাসিত প্রশ্ন</h2>
      <div className="space-y-3">
        {faqs.map((faq, i) => <AccordionItem key={i} title={faq.q}>{faq.a}</AccordionItem>)}
      </div>
    </section>
</div>
  );
};

export default Faq;