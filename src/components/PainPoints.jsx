import React from "react";
import { BarChart3, Users, ShieldCheck } from "lucide-react";
import PhonImg from "../assets/progress-work (1).png";
import SvgIcon from "../assets/line-leyar.svg";
const PainPoints = () => {
  const cards = [
    {
      title: "অস্বচ্ছ হিসাব",
      description:
        "প্রতিদিন কত খরচ, কত আয় - সেটাই পরিষ্কার না। ফলে প্রফিট মার্জিন বুঝতে পারছেন না।",
      Icon: BarChart3,
    },
    {
      title: "ভুল টার্গেট কাস্টমার",
      description: "যারা কিনবে না, তাদের পেছনে মার্কেটিং বাজেট নষ্ট করছেন।",
      Icon: Users,
    },
    {
      title: "কোনো সিস্টেম নেই",
      description:
        "সবকিছু মাথায় রাখার চেষ্টা। কিন্তু ব্যবসা বড় হলে এই মডেল কাজ করে না।",
      Icon: ShieldCheck,
    },
  ];
  return (
    <>
      <div className="bg-background py-5  lg:py-12 overflow-x-hidden">
        <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2">
          <section className="pl-20 hidden lg:block animate-[float_3s_ease-in-out_infinite]">
            <img src={PhonImg} alt="" className="w-120" />
          </section>
          <section
            data-aos="fade-up"
            data-aos-delay="300"
            className="max-w-6xl mx-auto lg:mt-24 px-4 mb-12"
            id="services"
          >
            <h2 className="text-2xl md:text-3xl font-bold text-cyan-700 dark:text-cyan-400 mb-6 border-l-4 border-red-600 pl-4">
              কেন আপনার ব্যবসা লস দিচ্ছে?
            </h2>
            <div data-aos="fade-left"  data-aos-delay="300" className="shadow-xl bg-white dark:bg-gray-800/50 p-6 rounded-lg border border-gray-200 dark:border-gray-700 ">
              <p data-aos="fade-up"  data-aos-delay="400" className="text-gray-700 dark:text-gray-300 leading-relaxed text-lg mb-6">
                বেশিরভাগ ব্যবসায়ী জানেন না তাদের আসল সমস্যা কোথায়। আমরা ডেটা
                দিয়ে দেখিয়ে দিই{" "}
                <span className="font-bold text-gray-900 dark:text-white">
                  কোথায় টাকা লিক হচ্ছে
                </span>{" "}
                এবং কীভাবে সেটা বন্ধ করবেন।
              </p>
              <div className="space-y-4">
                {cards.map(({ title, description, Icon }, i) => (
                  <div key={i} data-aos="fade-left"  data-aos-delay="500"  className=" flex items-start gap-4">
                    <div className="bg-red-50 dark:bg-gray-400/20 p-2 rounded-full mt-1">
                      <Icon className="w-6 h-6 text-red-600 dark:text-blue-400 " />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-gray-900 dark:text-white">
                        {title}
                      </h4>
                      <p className="text-gray-600 dark:text-gray-400">
                        {description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>

      <style>{`
      @keyframes float {
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-20px);
  }
}
      `}</style>
    </>
  );
};

export default PainPoints;
