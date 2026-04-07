import { Sparkles, Truck, RotateCcw } from "lucide-react";

const AnnouncementBar = () => {
  return (
    <div className="bg-gradient-gold text-accent-foreground py-2 relative overflow-hidden">
      <div className="max-w-[1600px] mx-auto px-4 flex items-center justify-center gap-6 text-xs md:text-sm font-cairo font-semibold">
        <div className="flex items-center gap-2">
          <Truck className="w-4 h-4" />
          <span>شحن مجاني للطلبات فوق ₪500</span>
        </div>
        <span className="hidden md:inline text-accent-foreground/40">|</span>
        <div className="hidden md:flex items-center gap-2">
          <RotateCcw className="w-4 h-4" />
          <span>إرجاع مجاني خلال 7 أيام</span>
        </div>
        <span className="hidden lg:inline text-accent-foreground/40">|</span>
        <div className="hidden lg:flex items-center gap-2">
          <Sparkles className="w-4 h-4" />
          <span>خصم 15% على أول طلب - كود: FIRST15</span>
        </div>
      </div>
    </div>
  );
};

export default AnnouncementBar;
