import { Star, User, Briefcase } from "lucide-react";

export default function Brands() {
  return (
    <>
      <section className="bg-background flex justify-center">
        <div className="w-full bg-blue-300 dark:bg-blue-950">
          {" "}
          <div
            className="container mx-auto px-8 flex justify-center gap-4 lg:gap-14 text-center py-5 "
          >
            {/* ITEM 1 */}
            <div
            data-aos="fade-up"  data-aos-delay="100"  className="flex items-center" style={{ animationDelay: "0.1s" }} >
              <h3
                className="md:text-xl font-bold text-foreground " >Daraz</h3>
            </div>

            {/* ITEM 2 */}
            <div  data-aos="fade-up"  data-aos-delay="200"  className="flex  items-center ">
              <h3 className=" md:text-xl font-bold text-foreground">Food Panda</h3>
            </div>
            {/* ITEM 3 */}
            <div  data-aos="fade-up"  data-aos-delay="300" className="flex  items-center ">
              <h3 className="md:text-xl  font-bold  text-foreground  animate-[floatText_3s_ease-in-out_infinite] ">  {" "}Chaldal</h3>
            </div>
            {/* ITEM 4 */}
            <div
             data-aos="fade-up"  data-aos-delay="400"  className="flex items-center"  style={{ animationDelay: "0.5s" }}>
              <h3 className="md:text-xl  font-bold  text-foreground  animate-[floatText_3s_ease-in-out_infinite] ">{" "}Pathao</h3>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-background ">
        <h3  data-aos="fade-up"  data-aos-delay="400"  className=" py-5 bg-blue-400 dark:bg-gray-800/50 text-foreground text-center font-bold  ">
          TRUSTED BY LEADING BRANDS{" "}
        </h3>
      </section>
    </>
  );
}
