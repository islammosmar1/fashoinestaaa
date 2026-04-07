import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useFavorites } from "@/contexts/FavoritesContext";
import { supabase } from "@/integrations/supabase/client";
import { products } from "@/data/products";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Package, CalendarDays, Heart, User, LogOut } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DressCard from "@/components/DressCard";

const statusLabels: Record<string, string> = {
  pending: "قيد المراجعة",
  confirmed: "مؤكد",
  shipped: "تم الشحن",
  delivered: "تم التسليم",
  cancelled: "ملغي",
  active: "جاري",
  returned: "تم الإرجاع",
};

const statusColors: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-800",
  confirmed: "bg-blue-100 text-blue-800",
  shipped: "bg-purple-100 text-purple-800",
  delivered: "bg-green-100 text-green-800",
  cancelled: "bg-red-100 text-red-800",
  active: "bg-blue-100 text-blue-800",
  returned: "bg-green-100 text-green-800",
};

type Tab = "profile" | "orders" | "rentals" | "favorites";

const Dashboard = () => {
  const { user, signOut } = useAuth();
  const { favorites } = useFavorites();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<Tab>("profile");
  const [profile, setProfile] = useState<any>(null);
  const [orders, setOrders] = useState<any[]>([]);
  const [rentals, setRentals] = useState<any[]>([]);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({ full_name: "", phone: "", address: "", city: "" });

  useEffect(() => {
    if (!user) return;
    const load = async () => {
      const { data: p } = await supabase.from("profiles").select("*").eq("user_id", user.id).single();
      if (p) { setProfile(p); setFormData({ full_name: p.full_name || "", phone: p.phone || "", address: p.address || "", city: p.city || "" }); }
      const { data: o } = await supabase.from("orders").select("*").eq("user_id", user.id).order("created_at", { ascending: false });
      setOrders(o || []);
      const { data: r } = await supabase.from("rentals").select("*").eq("user_id", user.id).order("created_at", { ascending: false });
      setRentals(r || []);
    };
    load();
  }, [user]);

  const handleSaveProfile = async () => {
    if (!user) return;
    const { error } = await supabase.from("profiles").update(formData).eq("user_id", user.id);
    if (error) toast.error("حدث خطأ");
    else { toast.success("تم تحديث الملف الشخصي"); setEditing(false); setProfile({ ...profile, ...formData }); }
  };

  const handleSignOut = async () => {
    await signOut();
    navigate("/");
  };

  const favProducts = products.filter((p) => favorites.includes(p.id));

  const tabs = [
    { id: "profile" as Tab, label: "الملف الشخصي", icon: User },
    { id: "orders" as Tab, label: "طلباتي", icon: Package },
    { id: "rentals" as Tab, label: "حجوزاتي", icon: CalendarDays },
    { id: "favorites" as Tab, label: "المفضلة", icon: Heart },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-24 pb-16 px-4" dir="rtl">
        <div className="max-w-[1200px] mx-auto">
          <div className="flex flex-col md:flex-row gap-6">
            {/* Sidebar */}
            <div className="md:w-64 shrink-0">
              <div className="bg-card rounded-2xl shadow-card border border-border p-6">
                <div className="text-center mb-6">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-r from-primary to-accent mx-auto flex items-center justify-center text-primary-foreground text-2xl font-bold">
                    {profile?.full_name?.[0] || user?.email?.[0]?.toUpperCase() || "U"}
                  </div>
                  <h3 className="font-cairo font-semibold text-foreground mt-3">{profile?.full_name || "مستخدم"}</h3>
                  <p className="text-sm text-muted-foreground">{user?.email}</p>
                </div>
                <nav className="space-y-1">
                  {tabs.map((tab) => (
                    <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-cairo transition-colors ${activeTab === tab.id ? "bg-primary/10 text-primary font-semibold" : "text-muted-foreground hover:bg-secondary"}`}>
                      <tab.icon className="w-4 h-4" />{tab.label}
                    </button>
                  ))}
                  <button onClick={handleSignOut} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-cairo text-destructive hover:bg-destructive/10 transition-colors">
                    <LogOut className="w-4 h-4" />تسجيل الخروج
                  </button>
                </nav>
              </div>
            </div>

            {/* Content */}
            <div className="flex-1">
              <div className="bg-card rounded-2xl shadow-card border border-border p-6 md:p-8">
                {activeTab === "profile" && (
                  <div>
                    <h2 className="font-playfair text-2xl font-bold text-foreground mb-6">الملف الشخصي</h2>
                    <div className="grid gap-4 max-w-lg">
                      <div><Label className="font-cairo">الاسم الكامل</Label><Input value={formData.full_name} onChange={(e) => setFormData({ ...formData, full_name: e.target.value })} disabled={!editing} className="mt-1.5 font-cairo" /></div>
                      <div><Label className="font-cairo">الهاتف</Label><Input value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} disabled={!editing} className="mt-1.5" placeholder="05X-XXXXXXX" /></div>
                      <div><Label className="font-cairo">العنوان</Label><Input value={formData.address} onChange={(e) => setFormData({ ...formData, address: e.target.value })} disabled={!editing} className="mt-1.5 font-cairo" /></div>
                      <div><Label className="font-cairo">المدينة</Label><Input value={formData.city} onChange={(e) => setFormData({ ...formData, city: e.target.value })} disabled={!editing} className="mt-1.5 font-cairo" /></div>
                      <div className="flex gap-3 mt-2">
                        {editing ? (
                          <>
                            <Button onClick={handleSaveProfile} className="font-cairo">حفظ</Button>
                            <Button variant="outline" onClick={() => setEditing(false)} className="font-cairo">إلغاء</Button>
                          </>
                        ) : (
                          <Button onClick={() => setEditing(true)} className="font-cairo">تعديل البيانات</Button>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "orders" && (
                  <div>
                    <h2 className="font-playfair text-2xl font-bold text-foreground mb-6">طلباتي</h2>
                    {orders.length === 0 ? (
                      <div className="text-center py-12">
                        <Package className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
                        <p className="text-muted-foreground font-cairo">لا توجد طلبات بعد</p>
                        <Link to="/shop"><Button className="mt-4 font-cairo">تسوقي الآن</Button></Link>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {orders.map((order) => (
                          <div key={order.id} className="border border-border rounded-xl p-4">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm text-muted-foreground font-cairo">طلب #{order.id.slice(0, 8)}</span>
                              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColors[order.status]}`}>{statusLabels[order.status]}</span>
                            </div>
                            <div className="flex justify-between items-center">
                              <span className="font-cairo text-sm text-muted-foreground">{new Date(order.created_at).toLocaleDateString("ar")}</span>
                              <span className="font-bold text-foreground">₪ {order.total}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {activeTab === "rentals" && (
                  <div>
                    <h2 className="font-playfair text-2xl font-bold text-foreground mb-6">حجوزاتي</h2>
                    {rentals.length === 0 ? (
                      <div className="text-center py-12">
                        <CalendarDays className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
                        <p className="text-muted-foreground font-cairo">لا توجد حجوزات بعد</p>
                        <Link to="/shop?category=إيجار"><Button className="mt-4 font-cairo">تصفحي فساتين الإيجار</Button></Link>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {rentals.map((rental) => (
                          <div key={rental.id} className="border border-border rounded-xl p-4">
                            <div className="flex items-center justify-between mb-2">
                              <span className="font-cairo font-semibold text-foreground">{rental.product_name}</span>
                              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColors[rental.status]}`}>{statusLabels[rental.status]}</span>
                            </div>
                            <div className="flex justify-between text-sm text-muted-foreground font-cairo">
                              <span>من {rental.rental_start} إلى {rental.rental_end}</span>
                              <span className="font-bold text-foreground">₪ {rental.total_price}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {activeTab === "favorites" && (
                  <div>
                    <h2 className="font-playfair text-2xl font-bold text-foreground mb-6">المفضلة</h2>
                    {favProducts.length === 0 ? (
                      <div className="text-center py-12">
                        <Heart className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
                        <p className="text-muted-foreground font-cairo">لا توجد منتجات في المفضلة</p>
                        <Link to="/shop"><Button className="mt-4 font-cairo">تصفحي المتجر</Button></Link>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {favProducts.map((p) => <DressCard key={p.id} {...p} />)}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Dashboard;
