import { Star, ThumbsUp } from "lucide-react";

interface ProductReviewsProps {
  productName: string;
  rating: number;
  reviewCount: number;
}

const reviews = [
  {
    name: "ريم أحمد",
    date: "قبل أسبوع",
    rating: 5,
    text: "فستان رائع جداً! الجودة ممتازة والقماش فخم. وصل بسرعة والتغليف أنيق. أنصح بالشراء من فاشينيستا.",
    helpful: 12,
    size: "M",
    verified: true,
  },
  {
    name: "دانا محمود",
    date: "قبل أسبوعين",
    rating: 4,
    text: "الفستان جميل والخياطة ممتازة. المقاس مظبوط تماماً. فقط أتمنى لو كان هناك ألوان أكثر متاحة.",
    helpful: 8,
    size: "L",
    verified: true,
  },
  {
    name: "نور خالد",
    date: "قبل شهر",
    rating: 5,
    text: "أحلى فستان اشتريته! لبسته في حفلة خطوبة أختي وكل الناس سألتني عليه. شكراً فاشينيستا!",
    helpful: 15,
    size: "S",
    verified: true,
  },
];

const ProductReviews = ({ productName, rating, reviewCount }: ProductReviewsProps) => {
  const ratingDistribution = [
    { stars: 5, percentage: 70 },
    { stars: 4, percentage: 20 },
    { stars: 3, percentage: 7 },
    { stars: 2, percentage: 2 },
    { stars: 1, percentage: 1 },
  ];

  return (
    <section className="py-16 md:py-20 bg-gradient-warm" dir="rtl">
      <div className="max-w-[1600px] mx-auto px-4 md:px-8">
        <h2 className="font-playfair text-2xl md:text-3xl font-bold text-foreground mb-10">
          تقييمات العملاء
        </h2>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Rating Summary */}
          <div className="bg-card rounded-2xl p-6 shadow-card h-fit">
            <div className="text-center mb-6">
              <span className="text-5xl font-bold text-foreground font-playfair">{rating}</span>
              <div className="flex items-center justify-center gap-1 mt-2">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className={`w-5 h-5 ${i < Math.floor(rating) ? "fill-gold text-gold" : "text-border"}`} />
                ))}
              </div>
              <p className="text-muted-foreground text-sm font-cairo mt-2">بناءً على {reviewCount} تقييم</p>
            </div>

            {/* Distribution */}
            <div className="space-y-2">
              {ratingDistribution.map((r) => (
                <div key={r.stars} className="flex items-center gap-3">
                  <span className="text-sm font-cairo text-muted-foreground w-4">{r.stars}</span>
                  <Star className="w-3.5 h-3.5 fill-gold text-gold" />
                  <div className="flex-1 h-2 bg-border rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-gold rounded-full" style={{ width: `${r.percentage}%` }} />
                  </div>
                  <span className="text-xs text-muted-foreground font-cairo w-8">{r.percentage}%</span>
                </div>
              ))}
            </div>

            <button className="w-full mt-6 py-3 rounded-xl border-2 border-primary text-primary font-bold font-cairo text-sm hover:bg-primary hover:text-primary-foreground transition-all duration-300">
              اكتبي تقييمك
            </button>
          </div>

          {/* Reviews List */}
          <div className="lg:col-span-2 space-y-4">
            {reviews.map((review, idx) => (
              <div key={idx} className="bg-card rounded-2xl p-6 shadow-card">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-foreground font-cairo text-sm">{review.name}</span>
                      {review.verified && (
                        <span className="text-[10px] text-accent bg-gold-light px-2 py-0.5 rounded-full font-cairo font-semibold">
                          مشتري موثق ✓
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="flex items-center gap-0.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} className={`w-3.5 h-3.5 ${i < review.rating ? "fill-gold text-gold" : "text-border"}`} />
                        ))}
                      </div>
                      <span className="text-xs text-muted-foreground font-cairo">{review.date}</span>
                    </div>
                  </div>
                  <span className="text-xs text-muted-foreground font-cairo bg-secondary px-2.5 py-1 rounded-full">
                    مقاس {review.size}
                  </span>
                </div>
                <p className="text-muted-foreground text-sm leading-[1.8] font-cairo">{review.text}</p>
                <div className="mt-4 flex items-center gap-2">
                  <button className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary font-cairo transition-colors">
                    <ThumbsUp className="w-3.5 h-3.5" />
                    مفيد ({review.helpful})
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductReviews;
