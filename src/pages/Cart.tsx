import { Link } from "react-router-dom";
import { useCart } from "@/contexts/CartContext";
import { useAuth } from "@/contexts/AuthContext";
import { products } from "@/data/products";
import { Button } from "@/components/ui/button";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Cart = () => {
  const { items, removeFromCart, updateQuantity, itemCount } = useCart();
  const { user } = useAuth();

  if (!user) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="pt-24 pb-16 px-4 text-center" dir="rtl">
          <ShoppingBag className="w-20 h-20 text-muted-foreground/30 mx-auto mb-4 mt-20" />
          <h2 className="font-playfair text-2xl font-bold text-foreground mb-2">يرجى تسجيل الدخول</h2>
          <p className="text-muted-foreground font-cairo mb-6">سجلي الدخول لعرض سلة المشتريات</p>
          <Link to="/auth"><Button className="font-cairo">تسجيل الدخول</Button></Link>
        </main>
        <Footer />
      </div>
    );
  }

  const cartProducts = items.map((item) => ({
    ...item,
    product: products.find((p) => p.id === item.product_id),
  }));

  const total = cartProducts.reduce((sum, item) => {
    return sum + (item.product?.priceNum || 0) * item.quantity;
  }, 0);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-24 pb-16 px-4" dir="rtl">
        <div className="max-w-[900px] mx-auto">
          <h1 className="font-playfair text-3xl font-bold text-foreground mb-8">سلة المشتريات</h1>

          {items.length === 0 ? (
            <div className="text-center py-16 bg-card rounded-2xl border border-border">
              <ShoppingBag className="w-20 h-20 text-muted-foreground/30 mx-auto mb-4" />
              <p className="text-muted-foreground font-cairo text-lg mb-6">سلة المشتريات فارغة</p>
              <Link to="/shop"><Button className="font-cairo">تسوقي الآن</Button></Link>
            </div>
          ) : (
            <div className="space-y-4">
              {cartProducts.map(({ id, product, quantity, size, color, is_rental, rental_start, rental_end }) => (
                <div key={id} className="bg-card rounded-xl border border-border p-4 flex gap-4 items-center">
                  {product && (
                    <Link to={`/product/${product.id}`}>
                      <img src={product.image} alt={product.name} className="w-24 h-28 object-cover rounded-lg" />
                    </Link>
                  )}
                  <div className="flex-1">
                    <Link to={`/product/${product?.id}`} className="font-cairo font-semibold text-foreground hover:text-primary transition-colors">
                      {product?.name || "منتج غير متوفر"}
                    </Link>
                    <div className="flex gap-3 text-sm text-muted-foreground font-cairo mt-1">
                      {size && <span>المقاس: {size}</span>}
                      {color && <span>اللون: {color}</span>}
                      {is_rental && <span className="text-accent font-semibold">إيجار: {rental_start} → {rental_end}</span>}
                    </div>
                    <div className="flex items-center gap-3 mt-3">
                      <div className="flex items-center border border-border rounded-lg">
                        <button onClick={() => updateQuantity(id, quantity - 1)} className="p-1.5 hover:bg-secondary"><Minus className="w-3.5 h-3.5" /></button>
                        <span className="px-3 text-sm font-semibold">{quantity}</span>
                        <button onClick={() => updateQuantity(id, quantity + 1)} className="p-1.5 hover:bg-secondary"><Plus className="w-3.5 h-3.5" /></button>
                      </div>
                      <button onClick={() => removeFromCart(id)} className="text-destructive hover:bg-destructive/10 p-2 rounded-lg"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </div>
                  <div className="text-left">
                    <span className="font-bold text-foreground text-lg">₪ {(product?.priceNum || 0) * quantity}</span>
                  </div>
                </div>
              ))}

              <div className="bg-card rounded-xl border border-border p-6 mt-6">
                <div className="flex justify-between items-center mb-4">
                  <span className="font-cairo text-lg text-foreground">المجموع ({itemCount} عناصر)</span>
                  <span className="font-bold text-2xl text-foreground">₪ {total.toLocaleString()}</span>
                </div>
                <Link to="/checkout">
                  <Button className="w-full h-12 text-base font-cairo bg-gradient-to-r from-primary to-accent hover:opacity-90">
                    إتمام الطلب
                  </Button>
                </Link>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Cart;
