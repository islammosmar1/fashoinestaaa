import { Search, CalendarDays, CreditCard, Truck, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import featuredImg from "@/assets/featured-dresses.jpg";

const steps = [
  { icon: Search, title: "اختاري", desc: "تصفحي مجموعتنا الواسعة من الفساتين الفاخرة", num: "01" },
  { icon: CalendarDays, title: "حددي الموعد", desc: "اختاري تاريخ المناسبة المطلوب", num: "02" },
  { icon: CreditCard, title: "ادفعي", desc: "خيارات دفع آمنة ومتعددة تناسبك", num: "03" },
  { icon: Truck, title: "استلمي", desc: "توصيل أو استلام من المتجر مباشرة", num: "04" },
];

const RentalHighlight = () => {
  return (
    <section className="py-20 md:py-28 bg-gradient-dark text-primary-foreground relative overflow-hidden" id="rent">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-primary/5 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-gold/5 blur-3xl" />

      <div className="max-w-[1600px] mx-auto px-4 md:px-8 relative">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div className="relative">
            <div className="rounded-3xl overflow-hidden shadow-luxury">
              <img
                src={featuredImg}
                alt="فساتين للإيجار"
                loading="lazy"
                width={1200}
                height={800}
                className="w-full object-cover aspect-[4/5]"
              />
            </div>
            {/* Discount badge */}
            <div className="absolute -bottom-5 -right-5 w-28 h-28 bg-gradient-gold rounded-2xl flex items-center justify-center shadow-gold rotate-3 hover:rotate-0 transition-transform duration-300">
              <div className="text-center text-accent-foreground">
                <span className="text-3xl font-bold block font-playfair">50%</span>
                <span className="text-xs font-cairo font-semibold">خصم</span>
              </div>
            </div>
          </div>

          {/* Content */}
          <div dir="rtl">
            <span className="text-gold text-sm font-semibold tracking-widest uppercase font-cairo">خدمة حصرية</span>
            <h2 className="font-playfair text-3xl md:text-5xl font-bold mt-2 mb-6 leading-tight">
              استأجري فستان<br />
              <span className="text-gradient-gold">أحلامكِ</span>
            </h2>
            <p className="text-primary-foreground/60 mb-10 leading-[1.9] font-cairo text-base max-w-lg">
              لا داعي لشراء فستان ترتدينه مرة واحدة. استأجري أفخم الفساتين بأسعار معقولة
              واستمتعي بإطلالة ساحرة في كل مناسبة. خدمة احترافية من البداية للنهاية.
            </p>

            {/* Steps */}
            <div className="grid grid-cols-2 gap-4 mb-10">
              {steps.map((step, idx) => (
                <div
                  key={idx}
                  className="bg-primary-foreground/5 backdrop-blur-sm rounded-2xl p-5 border border-primary-foreground/10 hover:border-gold/30 hover:bg-primary-foreground/10 transition-all duration-300 group"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-gold/30 text-2xl font-bold font-playfair">{step.num}</span>
                    <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center group-hover:bg-gold/20 transition-colors">
                      <step.icon className="w-5 h-5 text-gold" />
                    </div>
                  </div>
                  <h4 className="font-bold text-primary-foreground text-sm font-cairo mb-1">{step.title}</h4>
                  <p className="text-primary-foreground/50 text-xs font-cairo leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>

            <Link
              to="/shop?category=إيجار"
              className="inline-flex items-center gap-2 bg-gradient-gold text-accent-foreground font-bold px-8 py-3.5 rounded-full shadow-gold hover:opacity-90 transition-all font-cairo text-sm"
            >
              تصفحي فساتين الإيجار
              <ArrowLeft className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RentalHighlight;
