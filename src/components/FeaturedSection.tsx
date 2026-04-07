import { Link } from "react-router-dom";
import DressCard from "./DressCard";
import { products } from "@/data/products";
import { ArrowLeft } from "lucide-react";

const FeaturedSection = () => {
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="max-w-[1600px] mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-14" dir="rtl">
          <div>
            <span className="text-gold text-sm font-semibold tracking-widest uppercase font-cairo">تشكيلتنا المميزة</span>
            <h2 className="font-playfair text-3xl md:text-5xl font-bold text-foreground mt-2">
              أحدث الوصولات
            </h2>
            <div className="w-20 h-0.5 bg-gradient-to-l from-gold to-primary mt-4 rounded-full" />
          </div>
          <Link
            to="/shop"
            className="mt-6 md:mt-0 inline-flex items-center gap-2 text-primary font-semibold font-cairo hover:gap-3 transition-all duration-300 group"
          >
            عرض الكل
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {products.slice(0, 8).map((dress, idx) => (
            <div
              key={dress.id}
              className="animate-fade-in"
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              <Link to={`/product/${dress.id}`}>
                <DressCard
                  image={dress.image}
                  name={dress.name}
                  price={dress.price}
                  originalPrice={dress.originalPrice}
                  badge={dress.badge}
                  isRental={dress.isRental}
                  rating={dress.rating}
                  reviews={dress.reviews}
                  category={dress.category}
                />
              </Link>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-14">
          <Link
            to="/shop"
            className="inline-block border-2 border-primary text-primary font-bold px-10 py-3.5 rounded-full hover:bg-primary hover:text-primary-foreground transition-all duration-300 font-cairo text-sm"
          >
            عرض جميع المنتجات
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedSection;
