import { Instagram, Facebook, MessageCircle, Mail, MapPin, Phone, CreditCard, Truck } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-foreground text-primary-foreground" id="contact">
      {/* Newsletter */}
      <div className="border-b border-primary-foreground/10">
        <div className="max-w-[1600px] mx-auto px-4 md:px-8 py-14">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6" dir="rtl">
            <div>
              <h3 className="font-playfair text-2xl font-bold mb-2">اشتركي في نشرتنا البريدية</h3>
              <p className="text-primary-foreground/50 font-cairo text-sm">كوني أول من يعلم عن أحدث التشكيلات والعروض الحصرية</p>
            </div>
            <div className="flex gap-2 w-full md:w-auto">
              <input
                type="email"
                placeholder="بريدك الإلكتروني"
                className="bg-primary-foreground/10 border border-primary-foreground/20 rounded-full px-5 py-3 text-sm font-cairo text-primary-foreground placeholder:text-primary-foreground/30 focus:outline-none focus:border-gold w-full md:w-72"
                dir="rtl"
              />
              <button className="bg-gradient-gold text-accent-foreground font-bold px-6 py-3 rounded-full text-sm font-cairo whitespace-nowrap hover:opacity-90 transition-opacity">
                اشتركي
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-[1600px] mx-auto px-4 md:px-8 py-14">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10" dir="rtl">
          {/* Brand */}
          <div>
            <Link to="/" className="font-playfair text-2xl font-bold mb-4 inline-block">
              Fashioni<span className="text-gradient-gold">sta</span>
            </Link>
            <p className="text-primary-foreground/50 text-sm leading-[1.8] font-cairo mb-6">
              وجهتكِ الأولى للفساتين الفاخرة في فلسطين. بيع وإيجار أرقى التصاميم العالمية بلمسة فلسطينية أصيلة.
            </p>
            <div className="flex gap-3">
              {[
                { Icon: Instagram, label: "Instagram" },
                { Icon: Facebook, label: "Facebook" },
                { Icon: MessageCircle, label: "WhatsApp" },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-10 h-10 rounded-xl border border-primary-foreground/15 flex items-center justify-center hover:bg-gold hover:border-gold transition-all duration-300"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-5 font-cairo text-sm">تسوقي</h4>
            <ul className="space-y-3 text-sm text-primary-foreground/50">
              {[
                { label: "جميع الفساتين", href: "/shop" },
                { label: "فساتين سهرة", href: "/shop?category=سهرة" },
                { label: "فساتين أعراس", href: "/shop?category=أعراس" },
                { label: "فساتين للإيجار", href: "/shop?category=إيجار" },
                { label: "العروض الحالية", href: "/shop" },
              ].map((item) => (
                <li key={item.label}>
                  <Link to={item.href} className="hover:text-gold transition-colors duration-200">{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-bold mb-5 font-cairo text-sm">المساعدة</h4>
            <ul className="space-y-3 text-sm text-primary-foreground/50">
              {[
                { label: "من نحن", href: "/about" },
                { label: "سياسة الإرجاع", href: "/return-policy" },
                { label: "جدول المقاسات", href: "/shop" },
                { label: "الأسئلة الشائعة", href: "/about" },
                { label: "كيف أستأجر فستان؟", href: "/shop?category=إيجار" },
              ].map((item) => (
                <li key={item.label}>
                  <Link to={item.href} className="hover:text-gold transition-colors duration-200">{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold mb-5 font-cairo text-sm">تواصلي معنا</h4>
            <ul className="space-y-4 text-sm text-primary-foreground/50">
              <li className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-primary-foreground/5 flex items-center justify-center">
                  <MapPin className="w-4 h-4 text-gold" />
                </div>
                <span className="font-cairo">فلسطين - رام الله</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-primary-foreground/5 flex items-center justify-center">
                  <Phone className="w-4 h-4 text-gold" />
                </div>
                <span dir="ltr">+970 xxx xxx xxxx</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-primary-foreground/5 flex items-center justify-center">
                  <Mail className="w-4 h-4 text-gold" />
                </div>
                <span>info@fashionista.ps</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-primary-foreground/10">
        <div className="max-w-[1600px] mx-auto px-4 md:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-primary-foreground/30 text-xs font-cairo">
            © 2026 Fashionista. جميع الحقوق محفوظة. تصميم{" "}
            <span className="text-gold">Islam Mosmar</span> — فلسطين
          </p>
          <div className="flex items-center gap-4 text-primary-foreground/30">
            <div className="flex items-center gap-1.5 text-xs font-cairo">
              <CreditCard className="w-4 h-4" />
              <span>دفع آمن</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs font-cairo">
              <Truck className="w-4 h-4" />
              <span>شحن سريع</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
