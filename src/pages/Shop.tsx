import { useState, useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { SlidersHorizontal, Grid3X3, LayoutGrid, ChevronDown, X } from "lucide-react";
import { products } from "@/data/products";
import DressCard from "@/components/DressCard";
import Navbar from "@/components/Navbar";
import AnnouncementBar from "@/components/AnnouncementBar";
import Footer from "@/components/Footer";

const categories = ["الكل", "سهرة", "حفلات", "أعراس", "إيجار", "كاجوال", "كلاسيك"];
const sortOptions = [
  { label: "الأحدث", value: "newest" },
  { label: "السعر: من الأقل للأعلى", value: "price-asc" },
  { label: "السعر: من الأعلى للأقل", value: "price-desc" },
  { label: "الأكثر تقييماً", value: "rating" },
];

const Shop = () => {
  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get("category");
  const [activeCategory, setActiveCategory] = useState(categoryParam || "الكل");
  const [sortBy, setSortBy] = useState("newest");
  const [gridCols, setGridCols] = useState<3 | 4>(4);
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    let result = [...products];
    if (activeCategory !== "الكل") {
      result = result.filter((p) => p.category === activeCategory);
    }
    switch (sortBy) {
      case "price-asc":
        result.sort((a, b) => a.priceNum - b.priceNum);
        break;
      case "price-desc":
        result.sort((a, b) => b.priceNum - a.priceNum);
        break;
      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;
    }
    return result;
  }, [activeCategory, sortBy]);

  return (
    <div className="min-h-screen bg-background">
      <AnnouncementBar />
      <Navbar />
      <main className="pt-16 md:pt-20">
        {/* Header */}
        <section className="py-12 md:py-16 bg-gradient-warm" dir="rtl">
          <div className="max-w-[1600px] mx-auto px-4 md:px-8">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
              <div>
                <h1 className="font-playfair text-3xl md:text-5xl font-bold text-foreground">
                  {activeCategory === "الكل" ? "جميع الفساتين" : `فساتين ${activeCategory}`}
                </h1>
                <p className="text-muted-foreground font-cairo mt-2">{filtered.length} منتج</p>
              </div>

              {/* Controls */}
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="md:hidden flex items-center gap-2 px-4 py-2 rounded-full border border-border text-sm font-cairo hover:border-primary transition-colors"
                >
                  <SlidersHorizontal className="w-4 h-4" />
                  فلترة
                </button>

                {/* Sort */}
                <div className="relative">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="appearance-none bg-card border border-border rounded-full px-5 py-2.5 pr-10 text-sm font-cairo focus:outline-none focus:border-primary cursor-pointer"
                  >
                    {sortOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                  <ChevronDown className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
                </div>

                {/* Grid toggle */}
                <div className="hidden md:flex items-center gap-1 bg-card border border-border rounded-full p-1">
                  <button
                    onClick={() => setGridCols(3)}
                    className={`p-2 rounded-full transition-colors ${gridCols === 3 ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}
                  >
                    <Grid3X3 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setGridCols(4)}
                    className={`p-2 rounded-full transition-colors ${gridCols === 4 ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}
                  >
                    <LayoutGrid className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Category filters */}
            <div className="flex flex-wrap gap-2 mt-8">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-5 py-2 rounded-full text-sm font-cairo font-medium transition-all duration-300 ${
                    activeCategory === cat
                      ? "bg-primary text-primary-foreground shadow-elegant"
                      : "bg-card border border-border text-muted-foreground hover:border-primary hover:text-primary"
                  }`}
                >
                  {cat}
                </button>
              ))}
              {activeCategory !== "الكل" && (
                <button
                  onClick={() => setActiveCategory("الكل")}
                  className="flex items-center gap-1 px-3 py-2 rounded-full text-xs font-cairo text-destructive hover:bg-destructive/10 transition-colors"
                >
                  <X className="w-3 h-3" />
                  مسح الفلتر
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Products Grid */}
        <section className="py-12 md:py-16 bg-background" dir="rtl">
          <div className="max-w-[1600px] mx-auto px-4 md:px-8">
            {filtered.length > 0 ? (
              <div className={`grid grid-cols-2 ${gridCols === 3 ? "lg:grid-cols-3" : "md:grid-cols-3 lg:grid-cols-4"} gap-4 md:gap-6`}>
                {filtered.map((dress, idx) => (
                  <div key={dress.id} className="animate-fade-in" style={{ animationDelay: `${idx * 80}ms` }}>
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
            ) : (
              <div className="text-center py-20">
                <p className="text-muted-foreground font-cairo text-lg">لا توجد منتجات في هذه الفئة حالياً</p>
                <button
                  onClick={() => setActiveCategory("الكل")}
                  className="mt-4 text-primary hover:underline font-cairo"
                >
                  عرض جميع المنتجات
                </button>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Shop;
