import { Truck, Shield, RotateCcw, CreditCard, Headphones, Award } from "lucide-react";

const badges = [
  {
    icon: Truck,
    title: "شحن سريع",
    desc: "توصيل لجميع مدن فلسطين خلال 2-3 أيام",
  },
  {
    icon: Shield,
    title: "دفع آمن",
    desc: "جميع المعاملات مشفرة ومحمية بالكامل",
  },
  {
    icon: RotateCcw,
    title: "إرجاع سهل",
    desc: "سياسة إرجاع مرنة خلال 7 أيام",
  },
  {
    icon: Award,
    title: "جودة مضمونة",
    desc: "أقمشة فاخرة وخياطة احترافية",
  },
  {
    icon: CreditCard,
    title: "خيارات دفع متعددة",
    desc: "نقداً عند الاستلام أو بطاقة ائتمان",
  },
  {
    icon: Headphones,
    title: "دعم متواصل",
    desc: "فريق خدمة عملاء جاهز لمساعدتك",
  },
];

const TrustBadges = () => {
  return (
    <section className="py-16 md:py-20 bg-background border-y border-border" dir="rtl">
      <div className="max-w-[1600px] mx-auto px-4 md:px-8">
        <div className="text-center mb-12">
          <span className="text-gold text-sm font-semibold tracking-widest uppercase font-cairo">لماذا فاشينيستا؟</span>
          <h2 className="font-playfair text-2xl md:text-4xl font-bold text-foreground mt-2">
            تسوق بثقة تامة
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {badges.map((badge, idx) => (
            <div
              key={idx}
              className="text-center group"
            >
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-pink-light to-cream flex items-center justify-center group-hover:shadow-elegant group-hover:scale-110 transition-all duration-300">
                <badge.icon className="w-7 h-7 text-primary" />
              </div>
              <h4 className="font-bold text-foreground text-sm font-cairo mb-1">{badge.title}</h4>
              <p className="text-muted-foreground text-xs font-cairo leading-relaxed">{badge.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustBadges;
