import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Heart, Lock, ArrowLeft, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { apiClient } from "@/api/client";


export default function AdminLogin() {
  const [form, setForm] = useState({ username: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const admins = await apiClient.entities('Admins').list();
        const user = (admins || []).find(a => a.email === form.username && a.password === form.password);
        
        if (user) {
            if (user.status === "Deactivated") {
                setError("Your account has been deactivated by the system administrator.");
                setLoading(false);
                return;
            }
            localStorage.setItem("admin_auth", "true");
            localStorage.setItem("admin_user", JSON.stringify(user));
            navigate("/admin");
        } else {
            setError("Invalid email or password. Please try again.");
        }
    } catch (err) {
      setError("Connection error. Please check your backend.");
    }
    setLoading(false);
  };


  return (
    <div className="min-h-screen bg-foreground flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="mb-6">
          <Link to="/" className="inline-flex items-center text-background/60 hover:text-background transition-colors text-sm font-medium">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Website
          </Link>
        </div>

        {/* Logo */}
        <div className="text-center mb-10">
          <div className="inline-flex h-16 w-16 rounded-2xl bg-primary items-center justify-center mb-4">
            <Heart className="h-8 w-8 text-primary-foreground" />
          </div>
          <h1 className="font-heading text-3xl font-bold text-background">Login</h1>
          <p className="text-background/50 text-sm mt-2">Abanyembabazi Organization</p>
        </div>

        {/* Card */}
        <div className="bg-background/5 backdrop-blur-sm border border-background/10 rounded-2xl p-8">
          <div className="flex items-center gap-2 mb-6">
            <Lock className="h-5 w-5 text-primary" />
            <h2 className="font-heading font-semibold text-background text-lg">Secure Access</h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <Label className="text-background/70 text-sm mb-2 block">Email Address</Label>
              <Input
                type="email"
                value={form.username}
                onChange={e => setForm(f => ({ ...f, username: e.target.value }))}
                placeholder="admin@example.com"
                className="bg-background/10 border-background/20 text-background placeholder:text-background/30 rounded-xl h-12 focus:border-primary"
                required
              />
            </div>
            <div className="relative">
              <Label className="text-background/70 text-sm mb-2 block">Password</Label>
              <Input
                type={showPassword ? "text" : "password"}
                value={form.password}
                onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                placeholder="Enter password"
                className="bg-background/10 border-background/20 text-background placeholder:text-background/30 rounded-xl h-12 focus:border-primary pr-12"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-2 bottom-2 h-8 w-8 flex items-center justify-center bg-white rounded-lg text-black shadow-lg hover:bg-white/90 active:scale-95 transition-all"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            {error && (
              <p className="text-red-400 text-sm bg-red-400/10 rounded-lg px-3 py-2">{error}</p>
            )}
            <Button type="submit" size="lg" disabled={loading} className="w-full rounded-xl font-medium text-base">
              {loading ? "Verifying..." : "Login"}
            </Button>
          </form>
        </div>

        <p className="text-center text-white/20 text-xs mt-8">
          &copy; {new Date().getFullYear()} Abanyembabazi Organization · Protected Access
        </p>
      </div>
    </div>
  );
}