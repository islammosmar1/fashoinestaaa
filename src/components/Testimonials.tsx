import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "سارة أحمد",
    location: "رام الله",
    rating: 5,
    text: "تجربة شراء رائعة! الفستان كان أجمل من الصور. الجودة ممتازة والتوصيل سريع جداً. أنصح كل بنت بالتسوق من فاشينيستا.",
    product: "فستان سهرة بورغندي",
  },
  {
    name: "لينا محمد",
    location: "نابلس",
    rating: 5,
    text: "استأجرت فستان لحفل خطوبتي وكان مثالي! الخدمة احترافية والفستان نظيف ومعتنى فيه. سأعود بالتأكيد.",
    product: "فستان مطرز كحلي",
  },
  {
    name: "هبة خالد",
    location: "بيت لحم",
    rating: 5,
    text: "أحب تشكيلتهم المتنوعة. كل مرة بلاقي شي جديد ومميز. الأسعار معقولة مقارنة بالجودة العالية.",
    product: "فستان ذهبي لامع",
  },
  {
    name: "رنا عمر",
    location: "الخليل",
    rating: 4,
    text: "خدمة عملاء ممتازة! ساعدوني أختار المقاس المناسب وكان مظبوط. الفستان وصل بسرعة وبتغليف أنيق.",
    product: "فستان ساتان أزرق",
  },
];

const Testimonials = () => {
  return (
    <section className="py-20 md:py-28 bg-gradient-warm overflow-hidden" dir="rtl">
      <div className="max-w-[1600px] mx-auto px-4 md:px-8">
        <div className="text-center mb-14">
          <span className="text-gold text-sm font-semibold tracking-widest uppercase font-cairo">آراء عميلاتنا</span>
          <h2 className="font-playfair text-3xl md:text-5xl font-bold text-foreground mt-2">
            ماذا قالت عميلاتنا
          </h2>
          <div className="w-20 h-0.5 bg-gradient-to-l from-gold to-primary mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className="bg-card rounded-2xl p-6 shadow-card hover:shadow-luxury transition-all duration-500 hover:-translate-y-1 relative"
            >
              <Quote className="w-8 h-8 text-gold/20 absolute top-4 left-4" />
              
              {/* Rating */}
              <div className="flex items-center gap-0.5 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className={`w-4 h-4 ${i < t.rating ? "fill-gold text-gold" : "text-border"}`} />
                ))}
              </div>

              <p className="text-muted-foreground text-sm leading-[1.8] font-cairo mb-5">
                "{t.text}"
              </p>

              <div className="border-t border-border pt-4">
                <p className="font-bold text-foreground text-sm font-cairo">{t.name}</p>
                <p className="text-muted-foreground text-xs font-cairo">{t.location} • {t.product}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
