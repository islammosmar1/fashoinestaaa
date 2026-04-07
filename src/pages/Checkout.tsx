import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "@/contexts/CartContext";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { products } from "@/data/products";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Checkout = () => {
  const { items, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ address: "", city: "", phone: "", notes: "" });

  const cartProducts = items.map((item) => ({
    ...item,
    product: products.find((p) => p.id === item.product_id),
  }));

  const total = cartProducts.reduce((sum, item) => sum + (item.product?.priceNum || 0) * item.quantity, 0);

  const handleOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || items.length === 0) return;
    setLoading(true);

    const orderId = crypto.randomUUID();
    const { error: orderError } = await supabase.from("orders").insert({
      id: orderId,
      user_id: user.id,
      total,
      shipping_address: form.address,
      shipping_city: form.city,
      phone: form.phone,
      notes: form.notes || null,
    });

    if (orderError) { toast.error("حدث خطأ في إنشاء الطلب"); setLoading(false); return; }

    const orderItems = cartProducts.map((item) => ({
      order_id: orderId,
      product_id: item.product_id,
      product_name: item.product?.name || "",
      price: item.product?.priceNum || 0,
      quantity: item.quantity,
      size: item.size,
      color: item.color,
    }));

    await supabase.from("order_items").insert(orderItems);
    await clearCart();
    toast.success("تم إنشاء الطلب بنجاح! 🎉");
    navigate("/dashboard");
    setLoading(false);
  };

  if (items.length === 0) {
    navigate("/cart");
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-24 pb-16 px-4" dir="rtl">
        <div className="max-w-[800px] mx-auto">
          <h1 className="font-playfair text-3xl font-bold text-foreground mb-8">إتمام الطلب</h1>
          <div className="grid md:grid-cols-5 gap-6">
            <form onSubmit={handleOrder} className="md:col-span-3 bg-card rounded-2xl border border-border p-6 space-y-4">
              <h2 className="font-cairo font-bold text-lg text-foreground">بيانات التوصيل</h2>
              <div><Label className="font-cairo">رقم الهاتف</Label><Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required placeholder="05X-XXXXXXX" className="mt-1.5" /></div>
              <div><Label className="font-cairo">المدينة</Label><Input value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} required className="mt-1.5 font-cairo" /></div>
              <div><Label className="font-cairo">العنوان بالتفصيل</Label><Input value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} required className="mt-1.5 font-cairo" /></div>
              <div><Label className="font-cairo">ملاحظات (اختياري)</Label><Textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} className="mt-1.5 font-cairo" /></div>
              <Button type="submit" disabled={loading} className="w-full h-12 text-base font-cairo bg-gradient-to-r from-primary to-accent hover:opacity-90">
                {loading ? "جاري إرسال الطلب..." : `تأكيد الطلب - ₪ ${total.toLocaleString()}`}
              </Button>
            </form>

            <div className="md:col-span-2 bg-card rounded-2xl border border-border p-6">
              <h2 className="font-cairo font-bold text-lg text-foreground mb-4">ملخص الطلب</h2>
              <div className="space-y-3">
                {cartProducts.map(({ id, product, quantity, size }) => (
                  <div key={id} className="flex gap-3 items-center">
                    {product && <img src={product.image} alt="" className="w-14 h-16 object-cover rounded-lg" />}
                    <div className="flex-1">
                      <p className="text-sm font-cairo text-foreground">{product?.name}</p>
                      <p className="text-xs text-muted-foreground font-cairo">{size && `مقاس: ${size}`} × {quantity}</p>
                    </div>
                    <span className="text-sm font-bold">₪ {(product?.priceNum || 0) * quantity}</span>
                  </div>
                ))}
              </div>
              <hr className="my-4 border-border" />
              <div className="flex justify-between font-cairo font-bold text-lg">
                <span>المجموع</span><span>₪ {total.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Checkout;
