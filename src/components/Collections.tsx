import { Link } from "react-router-dom";
import dress1 from "@/assets/dress-1.jpg";
import dress5 from "@/assets/dress-5.jpg";
import dress7 from "@/assets/dress-7.jpg";
import dress8 from "@/assets/dress-8.jpg";
import dress11 from "@/assets/dress-11.jpg";

const collections = [
  { name: "فساتين سهرة", image: dress1, count: 24, link: "/shop?category=سهرة" },
  { name: "فساتين أعراس", image: dress8, count: 18, link: "/shop?category=أعراس" },
  { name: "فساتين حفلات", image: dress5, count: 32, link: "/shop?category=حفلات" },
  { name: "فساتين للإيجار", image: dress11, count: 15, link: "/shop?category=إيجار" },
  { name: "فساتين كاجوال", image: dress7, count: 20, link: "/shop?category=كاجوال" },
];

const Collections = () => {
  return (
    <section className="py-20 md:py-28 bg-gradient-warm" dir="rtl">
      <div className="max-w-[1600px] mx-auto px-4 md:px-8">
        <div className="text-center mb-14">
          <span className="text-gold text-sm font-semibold tracking-widest uppercase font-cairo">تسوقي حسب الفئة</span>
          <h2 className="font-playfair text-3xl md:text-5xl font-bold text-foreground mt-2">
            مجموعاتنا
          </h2>
          <div className="w-20 h-0.5 bg-gradient-to-l from-gold to-primary mx-auto mt-4 rounded-full" />
        </div>

        {/* Bento grid layout */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5 auto-rows-[200px] md:auto-rows-[250px]">
          {collections.map((col, idx) => (
            <Link
              key={col.name}
              to={col.link}
              className={`group relative rounded-2xl overflow-hidden ${
                idx === 0 ? "md:col-span-2 md:row-span-2" : ""
              }`}
            >
              <img
                src={col.image}
                alt={col.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[800ms]"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/20 to-transparent group-hover:from-foreground/80 transition-all duration-500" />
              <div className="absolute bottom-0 right-0 left-0 p-5 md:p-6">
                <h3 className="font-playfair text-lg md:text-xl font-bold text-primary-foreground mb-1 group-hover:translate-y-0 translate-y-1 transition-transform duration-300">
                  {col.name}
                </h3>
                <p className="text-primary-foreground/60 text-sm font-cairo">
                  {col.count} قطعة
                </p>
              </div>
              <div className="absolute top-4 left-4 w-10 h-10 rounded-full bg-card/20 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:rotate-45">
                <span className="text-primary-foreground text-lg">→</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Collections;
