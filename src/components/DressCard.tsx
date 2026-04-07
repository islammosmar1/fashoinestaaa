import { Heart, ShoppingBag, Star, Eye } from "lucide-react";
import { useState } from "react";

interface DressCardProps {
  image: string;
  name: string;
  price: string;
  originalPrice?: string;
  badge?: string;
  isRental?: boolean;
  rating?: number;
  reviews?: number;
  category?: string;
}

const DressCard = ({ image, name, price, originalPrice, badge, isRental, rating, reviews, category }: DressCardProps) => {
  const [liked, setLiked] = useState(false);

  return (
    <div className="group relative bg-card rounded-2xl overflow-hidden shadow-card hover:shadow-luxury transition-all duration-500 hover:-translate-y-1">
      {/* Image */}
      <div className="relative aspect-[3/4] overflow-hidden">
        <img
          src={image}
          alt={name}
          loading="lazy"
          width={600}
          height={800}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[800ms] ease-out"
        />

        {/* Gradient overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Badges */}
        <div className="absolute top-3 right-3 flex flex-col gap-2">
          {badge && (
            <span className="bg-gradient-gold text-accent-foreground text-[10px] md:text-xs font-bold px-3 py-1 rounded-full shadow-gold">
              {badge}
            </span>
          )}
          {isRental && (
            <span className="bg-primary text-primary-foreground text-[10px] md:text-xs font-bold px-3 py-1 rounded-full">
              للإيجار
            </span>
          )}
        </div>

        {/* Category tag */}
        {category && (
          <span className="absolute bottom-3 right-3 bg-card/80 backdrop-blur-sm text-foreground text-[10px] font-medium px-2.5 py-1 rounded-full font-cairo opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            {category}
          </span>
        )}

        {/* Quick actions on hover */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
          <button className="bg-card text-foreground w-11 h-11 rounded-full flex items-center justify-center shadow-elegant hover:bg-primary hover:text-primary-foreground transition-colors duration-200">
            <ShoppingBag className="w-4 h-4" />
          </button>
          <button className="bg-card text-foreground w-11 h-11 rounded-full flex items-center justify-center shadow-elegant hover:bg-primary hover:text-primary-foreground transition-colors duration-200">
            <Eye className="w-4 h-4" />
          </button>
        </div>

        {/* Favorite */}
        <button
          onClick={(e) => { e.preventDefault(); setLiked(!liked); }}
          className={`absolute top-3 left-3 z-10 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 ${
            liked ? "bg-primary text-primary-foreground scale-110" : "bg-card/70 backdrop-blur-sm text-muted-foreground hover:bg-card"
          }`}
        >
          <Heart className={`w-4 h-4 ${liked ? "fill-current" : ""}`} />
        </button>
      </div>

      {/* Info */}
      <div className="p-4" dir="rtl">
        {/* Rating */}
        {rating && (
          <div className="flex items-center gap-1.5 mb-2">
            <div className="flex items-center gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`w-3 h-3 ${i < Math.floor(rating) ? "fill-gold text-gold" : "text-border"}`}
                />
              ))}
            </div>
            {reviews !== undefined && (
              <span className="text-[10px] text-muted-foreground font-cairo">({reviews})</span>
            )}
          </div>
        )}

        <h3 className="font-cairo font-semibold text-foreground text-sm mb-2 line-clamp-1 group-hover:text-primary transition-colors duration-300">
          {name}
        </h3>
        <div className="flex items-center gap-2">
          <span className="font-bold text-primary text-lg">{price}</span>
          {originalPrice && (
            <span className="text-muted-foreground text-xs line-through">{originalPrice}</span>
          )}
          {originalPrice && (
            <span className="text-[10px] font-bold text-accent bg-gold-light px-2 py-0.5 rounded-full font-cairo">خصم</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default DressCard;
