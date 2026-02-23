import React from "react";
import BannerImg from "../assets/Banner.png"
const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-background">
      <div className="container mx-auto px-6 py-10 lg:py-20 xl:py-24 grid lg:grid-cols-2 gap-16 items-center">
        {/* LEFT CONTENT */}
        <div className="">
          {/* Heading */}
          <h1  data-aos="fade-up" className=" text-center md:text-start text-4xl sm:text-3xl md:text-5xl xl:text-6xl font-bold leading-tight text-foreground">
            আপনার ব্যবসার <br /> <span className="text-red-500">লস কমান</span>, <br />
            <span className="text-blue-400">প্রফিট বাড়ান </span> ডেটা দিয়ে
          </h1>

          {/* Description */}
          <p data-aos="fade-up"  data-aos-delay="100" className="mt-6 max-w-lg text-sm md:text-base text-center md:text-start leading-tight text-foreground">
            স্মার্ট এনালিটিক্স দিয়ে SME ব্যবসায় সাসটেইনেবল গ্রোথ<br />
          </p>

          {/* CTA */}
          {/* <div className="flex justify-center md:justify-start">
            <button className="mt-8 px-6 py-3 rounded-lg bg-blue-500 text-white text-lg hover:bg-blue-600 transition">
              Get Started
            </button>
          </div> */}
        </div>

        {/* RIGHT IMAGE */}
        <div className="relative">
          {/* Decorative waves */}
          <div className="absolute -top-10 right-0 opacity-70">
            <svg width="120" height="60" viewBox="0 0 120 60" fill="none">
              {[...Array(5)].map((_, i) => (
                <path
                  key={i}
                  d={`M0 ${10 + i * 10} Q20 ${5 + i * 10} 40 ${
                    10 + i * 10
                  } T80 ${10 + i * 10} T120 ${10 + i * 10}`}
                  stroke="white"
                  strokeOpacity="0.3"
                  strokeWidth="2"
                />
              ))}
            </svg>
          </div>

          {/* Image card */}
          <div  data-aos="fade-up"  data-aos-delay="300"  className="relative rounded-3xl overflow-hidden shadow-xl">
            <img
              src={BannerImg}
              alt="Professional"
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </div>

      {/* Floating CTA */}
      {/* <button className="hidden md:flex fixed bottom-8 z-100 right-8 px-5 py-3 rounded-lg bg-blue-500 text-white shadow-lg hover:bg-blue-600">
        Book Now
      </button> */}
    </section>
  );
};

export default Hero;
