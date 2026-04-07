import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import hero1 from "@/assets/hero-1.jpg";
import hero2 from "@/assets/hero-2.jpg";

const slides = [
  {
    image: hero1,
    subtitle: "تشكيلة ربيع 2026",
    title: "أناقتكِ\nتبدأ من هنا",
    description: "اكتشفي أحدث تشكيلات الفساتين الفاخرة المصممة خصيصاً لكِ",
    cta: "تسوّقي الآن",
    ctaLink: "/shop",
  },
  {
    image: hero2,
    subtitle: "خدمة الإيجار الحصرية",
    title: "استئجار\nالفخامة",
    description: "فساتين راقية للإيجار بأسعار مميزة لكل مناسبة",
    cta: "استعرضي المجموعة",
    ctaLink: "/shop?category=إيجار",
  },
];

const HeroSlider = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-[85vh] md:h-[95vh] overflow-hidden">
      {slides.map((slide, idx) => (
        <div
          key={idx}
          className={`absolute inset-0 transition-all duration-[1500ms] ${
            idx === current ? "opacity-100 scale-100" : "opacity-0 scale-105"
          }`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover"
            width={1920}
            height={1080}
          />
          <div className="absolute inset-0 bg-gradient-hero" />
        </div>
      ))}

      {/* Content */}
      <div className="absolute inset-0 flex items-end pb-20 md:pb-32" dir="rtl">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12 w-full">
          <div className="max-w-2xl">
            {slides.map((slide, idx) => (
              <div
                key={idx}
                className={`transition-all duration-700 ${
                  idx === current ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8 absolute pointer-events-none"
                }`}
              >
                {idx === current && (
                  <>
                    <span className="inline-block text-gold font-cairo text-sm md:text-base font-semibold tracking-widest uppercase mb-4 animate-fade-in">
                      {slide.subtitle}
                    </span>
                    <h1 className="font-playfair text-5xl md:text-7xl lg:text-8xl font-bold text-primary-foreground mb-6 leading-[1.1] whitespace-pre-line animate-fade-in-up" style={{ animationDelay: "0.15s" }}>
                      {slide.title}
                    </h1>
                    <p className="text-lg md:text-xl text-primary-foreground/70 mb-10 font-cairo leading-relaxed animate-fade-in-up max-w-lg" style={{ animationDelay: "0.3s" }}>
                      {slide.description}
                    </p>
                    <div className="flex items-center gap-4 animate-fade-in-up" style={{ animationDelay: "0.45s" }}>
                      <Link to={slide.ctaLink}>
                        <Button
                          size="lg"
                          className="bg-gradient-gold text-accent-foreground font-bold px-10 py-4 text-base shadow-gold hover:opacity-90 transition-all duration-300 h-14 rounded-full"
                        >
                          {slide.cta}
                          <ArrowLeft className="w-5 h-5 mr-2" />
                        </Button>
                      </Link>
                      <Link to="/about">
                        <Button
                          variant="outline"
                          size="lg"
                          className="border-2 border-primary-foreground/30 text-primary-foreground bg-transparent hover:bg-primary-foreground/10 font-semibold px-8 h-14 rounded-full"
                        >
                          قصتنا
                        </Button>
                      </Link>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Navigation arrows */}
      <button
        onClick={() => setCurrent((prev) => (prev - 1 + slides.length) % slides.length)}
        className="absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full glass-effect flex items-center justify-center hover:bg-card/50 transition-all duration-300"
      >
        <ChevronLeft className="w-5 h-5 text-foreground" />
      </button>
      <button
        onClick={() => setCurrent((prev) => (prev + 1) % slides.length)}
        className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full glass-effect flex items-center justify-center hover:bg-card/50 transition-all duration-300"
      >
        <ChevronRight className="w-5 h-5 text-foreground" />
      </button>

      {/* Progress dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrent(idx)}
            className="group relative h-1 transition-all duration-500 rounded-full overflow-hidden"
            style={{ width: idx === current ? "48px" : "16px" }}
          >
            <div className="absolute inset-0 bg-primary-foreground/30 rounded-full" />
            {idx === current && (
              <div className="absolute inset-0 bg-gold rounded-full animate-[shimmer_6s_linear]" />
            )}
          </button>
        ))}
      </div>
    </section>
  );
};

export default HeroSlider;
