import { useState, useEffect } from "react";
import { Search, Heart, ShoppingBag, Menu, X, ChevronDown, User } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useCart } from "@/contexts/CartContext";
import { useFavorites } from "@/contexts/FavoritesContext";

const navLinks = [
  { label: "الرئيسية", href: "/" },
  { label: "المتجر", href: "/shop" },
  {
    label: "الأقسام",
    href: "#",
    children: [
      { label: "فساتين سهرة", href: "/shop?category=سهرة" },
      { label: "فساتين أعراس", href: "/shop?category=أعراس" },
      { label: "فساتين حفلات", href: "/shop?category=حفلات" },
      { label: "فساتين كاجوال", href: "/shop?category=كاجوال" },
      { label: "فساتين كلاسيك", href: "/shop?category=كلاسيك" },
      { label: "فساتين للإيجار", href: "/shop?category=إيجار" },
    ],
  },
  { label: "من نحن", href: "/about" },
  { label: "سياسة الإرجاع", href: "/return-policy" },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState<string | null>(null);
  const location = useLocation();
  const { user } = useAuth();
  const { itemCount } = useCart();
  const { count: favCount } = useFavorites();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [location]);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "bg-card/95 backdrop-blur-xl shadow-card" : "bg-card/60 backdrop-blur-md"}`}>
      <div className="max-w-[1600px] mx-auto px-4 md:px-8 flex items-center justify-between h-16 md:h-20">
        <Link to="/" className="font-playfair text-2xl md:text-3xl font-bold tracking-tight group">
          <span className="text-foreground group-hover:text-primary transition-colors duration-300">Fashioni</span>
          <span className="text-gradient-gold">sta</span>
        </Link>

        <ul className="hidden lg:flex items-center gap-8" dir="rtl">
          {navLinks.map((link) => (
            <li key={link.label} className="relative"
              onMouseEnter={() => link.children && setDropdownOpen(link.label)}
              onMouseLeave={() => setDropdownOpen(null)}>
              {link.children ? (
                <button className="flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-primary transition-colors duration-200 font-cairo">
                  {link.label}<ChevronDown className="w-3.5 h-3.5" />
                </button>
              ) : (
                <Link to={link.href} className={`text-sm font-medium transition-colors duration-200 font-cairo ${location.pathname === link.href ? "text-primary" : "text-muted-foreground hover:text-primary"}`}>
                  {link.label}
                </Link>
              )}
              {link.children && dropdownOpen === link.label && (
                <div className="absolute top-full right-0 pt-2 animate-fade-in" style={{ animationDuration: "0.2s" }}>
                  <div className="bg-card rounded-xl shadow-luxury border border-border p-2 min-w-[200px]">
                    {link.children.map((child) => (
                      <Link key={child.label} to={child.href} className="block px-4 py-2.5 text-sm font-cairo text-muted-foreground hover:text-primary hover:bg-pink-light rounded-lg transition-all duration-200">
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1.5">
          <Link to={user ? "/dashboard" : "/auth"} className="hidden md:flex items-center justify-center w-10 h-10 rounded-full hover:bg-secondary transition-colors duration-200">
            <User className={`w-5 h-5 ${user ? "text-primary" : "text-muted-foreground"}`} />
          </Link>
          <Link to={user ? "/dashboard?tab=favorites" : "/auth"} className="hidden md:flex relative items-center justify-center w-10 h-10 rounded-full hover:bg-secondary transition-colors duration-200">
            <Heart className="w-5 h-5 text-muted-foreground" />
            {favCount > 0 && <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-destructive text-destructive-foreground text-[10px] font-bold rounded-full flex items-center justify-center">{favCount}</span>}
          </Link>
          <Link to="/cart" className="relative flex items-center justify-center w-10 h-10 rounded-full hover:bg-secondary transition-colors duration-200">
            <ShoppingBag className="w-5 h-5 text-muted-foreground" />
            <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-gradient-gold text-accent-foreground text-[10px] font-bold rounded-full flex items-center justify-center">{itemCount}</span>
          </Link>
          <button className="lg:hidden flex items-center justify-center w-10 h-10 rounded-full hover:bg-secondary transition-colors" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-card/98 backdrop-blur-xl border-t border-border animate-fade-in">
          <ul className="flex flex-col py-4 px-6" dir="rtl">
            {!user && (
              <li>
                <Link to="/auth" className="block py-3 text-sm font-medium text-primary font-cairo border-b border-border/50" onClick={() => setMobileOpen(false)}>
                  تسجيل الدخول
                </Link>
              </li>
            )}
            {user && (
              <li>
                <Link to="/dashboard" className="block py-3 text-sm font-medium text-primary font-cairo border-b border-border/50" onClick={() => setMobileOpen(false)}>
                  حسابي
                </Link>
              </li>
            )}
            {navLinks.map((link) => (
              <li key={link.label}>
                {link.children ? (
                  <div>
                    <span className="block py-3 text-sm font-semibold text-foreground font-cairo border-b border-border/50">{link.label}</span>
                    <div className="pr-4">
                      {link.children.map((child) => (
                        <Link key={child.label} to={child.href} className="block py-2.5 text-sm text-muted-foreground hover:text-primary transition-colors font-cairo" onClick={() => setMobileOpen(false)}>
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  <Link to={link.href} className="block py-3 text-sm font-medium text-foreground hover:text-primary transition-colors font-cairo border-b border-border/50" onClick={() => setMobileOpen(false)}>
                    {link.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
