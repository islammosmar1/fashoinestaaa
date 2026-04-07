import { Heart } from "lucide-react";

const BrandStory = () => {
  return (
    <section className="py-20 md:py-28 bg-background overflow-hidden" dir="rtl">
      <div className="max-w-[1600px] mx-auto px-4 md:px-8">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          {/* Text */}
          <div className="order-2 md:order-1">
            <span className="text-gold text-sm font-semibold tracking-widest uppercase font-cairo">قصتنا</span>
            <h2 className="font-playfair text-3xl md:text-5xl font-bold text-foreground mt-2 mb-6 leading-tight">
              حيث تلتقي الأناقة<br />
              <span className="text-gradient-gold">بالذوق الفلسطيني</span>
            </h2>
            <div className="w-20 h-0.5 bg-gradient-to-l from-gold to-primary mb-8 rounded-full" />
            <p className="text-muted-foreground leading-[1.9] mb-6 font-cairo text-base">
              وُلدت <strong className="text-foreground">فاشينيستا</strong> من حلم بسيط: أن تجد كل امرأة فلسطينية
              الفستان الذي يعكس شخصيتها وأناقتها. بدأنا رحلتنا بشغف حقيقي لصناعة الجمال،
              وعملنا على جمع أفخم الأقمشة وأحدث التصاميم العالمية مع لمسة فلسطينية أصيلة.
            </p>
            <p className="text-muted-foreground leading-[1.9] mb-8 font-cairo text-base">
              اليوم، نفخر بأن نكون الوجهة الأولى للمرأة التي تبحث عن التميز. سواء كنتِ تبحثين عن فستان زفاف أحلامك
              أو فستان سهرة لمناسبة خاصة، فأنتِ في المكان الصحيح.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6">
              <div className="text-center md:text-right">
                <span className="text-3xl md:text-4xl font-bold text-gradient-gold font-playfair">500+</span>
                <p className="text-muted-foreground text-sm font-cairo mt-1">فستان متاح</p>
              </div>
              <div className="text-center md:text-right">
                <span className="text-3xl md:text-4xl font-bold text-gradient-gold font-playfair">2000+</span>
                <p className="text-muted-foreground text-sm font-cairo mt-1">عميلة سعيدة</p>
              </div>
              <div className="text-center md:text-right">
                <span className="text-3xl md:text-4xl font-bold text-gradient-gold font-playfair">5</span>
                <p className="text-muted-foreground text-sm font-cairo mt-1">سنوات خبرة</p>
              </div>
            </div>
          </div>

          {/* Visual */}
          <div className="order-1 md:order-2 relative">
            <div className="relative">
              <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-luxury">
               
              </div>
              {/* Floating card */}
              <div className="absolute -bottom-6 -left-6 md:-left-10 bg-card rounded-2xl p-5 shadow-luxury animate-float max-w-[200px]">
                <div className="flex items-center gap-2 mb-2">
                  <Heart className="w-5 h-5 text-primary fill-primary" />
                  <span className="font-bold text-foreground font-cairo text-sm">صُنع بحب</span>
                </div>
                <p className="text-muted-foreground text-xs font-cairo">
                  من فلسطين إلى كل امرأة تبحث عن الأناقة
                </p>
              </div>
              {/* Decorative */}
              <div className="absolute -top-4 -right-4 w-24 h-24 rounded-full bg-gold-light/50 blur-2xl" />
              <div className="absolute -bottom-4 -right-4 w-32 h-32 rounded-full bg-pink-light/50 blur-2xl" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BrandStory;
