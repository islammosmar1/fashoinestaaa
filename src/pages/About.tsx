import { Heart, Award, Users, Sparkles, MapPin } from "lucide-react";
import Navbar from "@/components/Navbar";
import AnnouncementBar from "@/components/AnnouncementBar";
import Footer from "@/components/Footer";

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <AnnouncementBar />
      <Navbar />
      <main className="pt-16 md:pt-20">
        {/* Hero */}
        <section className="py-20 md:py-28 bg-gradient-warm" dir="rtl">
          <div className="max-w-[1600px] mx-auto px-4 md:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <span className="text-gold text-sm font-semibold tracking-widest uppercase font-cairo">من نحن</span>
              <h1 className="font-playfair text-4xl md:text-6xl font-bold text-foreground mt-3 mb-6">
                قصة <span className="text-gradient-gold">فاشينيستا</span>
              </h1>
              <div className="w-20 h-0.5 bg-gradient-to-l from-gold to-primary mx-auto mb-8 rounded-full" />
              <p className="text-muted-foreground leading-[2] font-cairo text-lg">
                من قلب فلسطين، نحمل حلماً بأن تجد كل امرأة الفستان الذي يعكس شخصيتها.
                فاشينيستا ليست مجرد متجر، بل هي تجربة أناقة كاملة.
              </p>
            </div>
          </div>
        </section>

        {/* Designer Story */}
        <section className="py-20 md:py-28 bg-background" dir="rtl">
          <div className="max-w-[1600px] mx-auto px-4 md:px-8">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div>
                <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-luxury bg-gradient-to-br from-pink-light to-cream">
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="text-center">
                      <Sparkles className="w-16 h-16 text-gold mx-auto mb-4" />
                      <p className="text-muted-foreground font-cairo">Islam Mosmar</p>
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <span className="text-gold text-sm font-semibold tracking-widest uppercase font-cairo">المصمم</span>
                <h2 className="font-playfair text-3xl md:text-4xl font-bold text-foreground mt-2 mb-6">
                  إسلام مسمار
                </h2>
                <div className="w-16 h-0.5 bg-gradient-to-l from-gold to-primary mb-8 rounded-full" />
                <p className="text-muted-foreground leading-[2] font-cairo mb-6">
                  مصمم فلسطيني شاب يؤمن بأن الأناقة حق لكل امرأة. بدأ رحلته في عالم الأزياء
                  بشغف لتقديم تصاميم تجمع بين الأصالة الفلسطينية والعصرية العالمية.
                </p>
                <p className="text-muted-foreground leading-[2] font-cairo mb-8">
                  رؤيته هي أن تكون فاشينيستا المرجع الأول للمرأة الفلسطينية في اختيار أجمل الفساتين،
                  سواء للشراء أو الإيجار، بجودة عالية وأسعار عادلة.
                </p>

                <div className="flex items-center gap-2 text-sm text-muted-foreground font-cairo">
                  <MapPin className="w-4 h-4 text-gold" />
                  <span>فلسطين</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-20 md:py-28 bg-gradient-pink" dir="rtl">
          <div className="max-w-[1600px] mx-auto px-4 md:px-8">
            <div className="text-center mb-14">
              <h2 className="font-playfair text-3xl md:text-4xl font-bold text-foreground">قيمنا</h2>
              <div className="w-16 h-0.5 bg-gradient-to-l from-gold to-primary mx-auto mt-4 rounded-full" />
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { icon: Heart, title: "شغف بالجمال", desc: "نختار كل قطعة بعناية فائقة لنضمن أعلى معايير الجمال والأناقة." },
                { icon: Award, title: "جودة لا تُضاهى", desc: "أقمشة فاخرة وخياطة احترافية تضمن لكِ إطلالة مثالية في كل مناسبة." },
                { icon: Users, title: "خدمة استثنائية", desc: "فريق متخصص لمساعدتكِ في اختيار الفستان المثالي وضمان رضاكِ التام." },
              ].map((v, i) => (
                <div key={i} className="bg-card rounded-2xl p-8 text-center shadow-card hover:shadow-luxury transition-all duration-500">
                  <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-gradient-to-br from-pink-light to-cream flex items-center justify-center">
                    <v.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="font-playfair text-xl font-bold text-foreground mb-3">{v.title}</h3>
                  <p className="text-muted-foreground text-sm leading-[1.8] font-cairo">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default About;
