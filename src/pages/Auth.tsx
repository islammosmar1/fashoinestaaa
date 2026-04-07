import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [loading, setLoading] = useState(false);
  const { signIn, signUp } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    if (isLogin) {
      const { error } = await signIn(email, password);
      if (error) {
        toast.error(error.message === "Invalid login credentials" ? "بيانات الدخول غير صحيحة" : error.message);
      } else {
        toast.success("تم تسجيل الدخول بنجاح!");
        navigate("/dashboard");
      }
    } else {
      if (!fullName.trim()) { toast.error("يرجى إدخال الاسم"); setLoading(false); return; }
      const { error } = await signUp(email, password, fullName);
      if (error) {
        toast.error(error.message);
      } else {
        toast.success("تم إنشاء الحساب! تحقق من بريدك الإلكتروني للتفعيل.");
      }
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-24 pb-16 px-4" dir="rtl">
        <div className="max-w-md mx-auto">
          <div className="bg-card rounded-2xl shadow-luxury p-8 border border-border">
            <h1 className="font-playfair text-3xl font-bold text-center text-foreground mb-2">
              {isLogin ? "تسجيل الدخول" : "إنشاء حساب جديد"}
            </h1>
            <p className="text-center text-muted-foreground font-cairo mb-8">
              {isLogin ? "مرحباً بعودتك إلى فاشينيستا" : "انضمي إلى عائلة فاشينيستا"}
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">
              {!isLogin && (
                <div>
                  <Label htmlFor="name" className="font-cairo text-foreground">الاسم الكامل</Label>
                  <Input id="name" value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="أدخلي اسمك" className="mt-1.5 font-cairo" required />
                </div>
              )}
              <div>
                <Label htmlFor="email" className="font-cairo text-foreground">البريد الإلكتروني</Label>
                <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="example@email.com" className="mt-1.5" required />
              </div>
              <div>
                <Label htmlFor="password" className="font-cairo text-foreground">كلمة المرور</Label>
                <Input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" className="mt-1.5" required minLength={6} />
              </div>
              <Button type="submit" disabled={loading} className="w-full h-12 text-base font-cairo bg-gradient-to-r from-primary to-accent hover:opacity-90">
                {loading ? "جاري التحميل..." : isLogin ? "تسجيل الدخول" : "إنشاء حساب"}
              </Button>
            </form>

            <div className="mt-6 text-center">
              <button onClick={() => setIsLogin(!isLogin)} className="text-primary hover:underline font-cairo text-sm">
                {isLogin ? "ليس لديك حساب؟ أنشئي حساباً جديداً" : "لديك حساب؟ سجلي الدخول"}
              </button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Auth;
