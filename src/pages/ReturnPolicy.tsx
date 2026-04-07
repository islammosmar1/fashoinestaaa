import { RotateCcw, Clock, CheckCircle, XCircle, Package, HelpCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import AnnouncementBar from "@/components/AnnouncementBar";
import Footer from "@/components/Footer";

const ReturnPolicy = () => {
  return (
    <div className="min-h-screen bg-background">
      <AnnouncementBar />
      <Navbar />
      <main className="pt-16 md:pt-20">
        {/* Hero */}
        <section className="py-16 md:py-20 bg-gradient-warm" dir="rtl">
          <div className="max-w-3xl mx-auto px-4 text-center">
            <RotateCcw className="w-12 h-12 text-gold mx-auto mb-4" />
            <h1 className="font-playfair text-4xl md:text-5xl font-bold text-foreground mb-4">
              سياسة الإرجاع والاستبدال
            </h1>
            <p className="text-muted-foreground font-cairo text-lg">رضاكِ هو أولويتنا. نوفر سياسة إرجاع مرنة وسهلة.</p>
          </div>
        </section>

        {/* Content */}
        <section className="py-16 md:py-20 bg-background" dir="rtl">
          <div className="max-w-4xl mx-auto px-4 md:px-8">
            {/* Conditions */}
            <div className="grid md:grid-cols-2 gap-6 mb-16">
              <div className="bg-card rounded-2xl p-6 shadow-card border-r-4 border-accent">
                <div className="flex items-center gap-3 mb-4">
                  <CheckCircle className="w-6 h-6 text-accent" />
                  <h3 className="font-bold text-foreground font-cairo">يمكن الإرجاع في الحالات التالية</h3>
                </div>
                <ul className="space-y-3 text-sm text-muted-foreground font-cairo">
                  <li className="flex items-start gap-2"><span className="text-accent mt-1">✓</span> المنتج لم يُستخدم وبحالته الأصلية</li>
                  <li className="flex items-start gap-2"><span className="text-accent mt-1">✓</span> التغليف الأصلي سليم والبطاقات موجودة</li>
                  <li className="flex items-start gap-2"><span className="text-accent mt-1">✓</span> خلال 7 أيام من تاريخ الاستلام</li>
                  <li className="flex items-start gap-2"><span className="text-accent mt-1">✓</span> مقاس مختلف عن المطلوب</li>
                  <li className="flex items-start gap-2"><span className="text-accent mt-1">✓</span> عيب في التصنيع أو خطأ في الطلب</li>
                </ul>
              </div>

              <div className="bg-card rounded-2xl p-6 shadow-card border-r-4 border-destructive">
                <div className="flex items-center gap-3 mb-4">
                  <XCircle className="w-6 h-6 text-destructive" />
                  <h3 className="font-bold text-foreground font-cairo">لا يمكن الإرجاع في الحالات التالية</h3>
                </div>
                <ul className="space-y-3 text-sm text-muted-foreground font-cairo">
                  <li className="flex items-start gap-2"><span className="text-destructive mt-1">✗</span> الفساتين المستأجرة (لها سياسة خاصة)</li>
                  <li className="flex items-start gap-2"><span className="text-destructive mt-1">✗</span> المنتجات المستخدمة أو المعدّلة</li>
                  <li className="flex items-start gap-2"><span className="text-destructive mt-1">✗</span> بعد مرور 7 أيام من الاستلام</li>
                  <li className="flex items-start gap-2"><span className="text-destructive mt-1">✗</span> المنتجات المخصصة حسب الطلب</li>
                </ul>
              </div>
            </div>

            {/* Steps */}
            <div className="mb-16">
              <h2 className="font-playfair text-2xl font-bold text-foreground mb-8 text-center">خطوات الإرجاع</h2>
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  { icon: HelpCircle, title: "تواصلي معنا", desc: "أرسلي رسالة عبر واتساب أو البريد مع رقم الطلب وسبب الإرجاع" },
                  { icon: Package, title: "أعيدي المنتج", desc: "غلفي المنتج بعناية وأرسليه إلينا أو سنرسل مندوباً لاستلامه" },
                  { icon: Clock, title: "استردي أموالك", desc: "سيتم إرجاع المبلغ خلال 3-5 أيام عمل بنفس طريقة الدفع" },
                ].map((s, i) => (
                  <div key={i} className="text-center bg-gradient-warm rounded-2xl p-8">
                    <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-card flex items-center justify-center shadow-card">
                      <s.icon className="w-6 h-6 text-primary" />
                    </div>
                    <span className="text-gold font-bold text-xl font-playfair mb-2 block">0{i + 1}</span>
                    <h4 className="font-bold text-foreground font-cairo mb-2">{s.title}</h4>
                    <p className="text-muted-foreground text-sm font-cairo leading-relaxed">{s.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Rental Policy */}
            <div className="bg-gradient-dark text-primary-foreground rounded-3xl p-8 md:p-12">
              <h2 className="font-playfair text-2xl font-bold mb-4">سياسة الإيجار</h2>
              <ul className="space-y-3 text-sm text-primary-foreground/70 font-cairo">
                <li>• مدة الإيجار: 3-5 أيام حسب نوع الفستان</li>
                <li>• يُسترد مبلغ التأمين كاملاً عند إرجاع الفستان بحالة جيدة</li>
                <li>• في حال وجود أي تلف، يُخصم من مبلغ التأمين</li>
                <li>• يمكن تمديد فترة الإيجار بتكلفة إضافية</li>
                <li>• التأخير في الإرجاع يستوجب رسوم إضافية</li>
              </ul>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default ReturnPolicy;
