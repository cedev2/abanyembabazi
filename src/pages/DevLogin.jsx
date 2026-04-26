import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { ShieldAlert, Terminal, ArrowLeft, Eye, EyeOff, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function DevLogin() {
  const [form, setForm] = useState({ username: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    // Hardcoded Developer Credentials
    if (form.username === "Cedrick" && form.password === "Acoding52") {
      localStorage.setItem("dev_auth", "true");
      navigate("/dev/dashboard");
    } else {
      setError("Invalid Developer Credentials.");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center px-4 font-mono">
      <div className="w-full max-w-md">
        <div className="mb-6">
          <Link to="/" className="inline-flex items-center text-emerald-500/60 hover:text-emerald-500 transition-colors text-xs uppercase tracking-widest">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Exit Terminal
          </Link>
        </div>

        <div className="text-center mb-10">
          <div className="inline-flex h-16 w-16 rounded-full bg-emerald-500 items-center justify-center mb-4 shadow-[0_0_30px_rgba(16,185,129,0.3)]">
            <Terminal className="h-8 w-8 text-black" />
          </div>
          <h1 className="text-3xl font-bold text-white tracking-tighter">DEV_PORTAL</h1>
          <p className="text-emerald-500/50 text-xs mt-2 uppercase tracking-[0.3em]">System Overlord Access</p>
        </div>

        <div className="bg-[#0a0a0a] border border-emerald-500/20 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-emerald-500/20" />
          
          <div className="flex items-center gap-2 mb-8">
            <ShieldAlert className="h-5 w-5 text-emerald-500" />
            <h2 className="font-semibold text-white text-sm uppercase tracking-widest">Identify Yourself</h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <Label className="text-emerald-500/70 text-[10px] font-bold uppercase tracking-widest mb-2 block ml-1">Username</Label>
              <Input
                type="text"
                value={form.username}
                onChange={e => setForm(f => ({ ...f, username: e.target.value }))}
                placeholder="root"
                className="bg-emerald-500/5 border-emerald-500/20 text-emerald-400 placeholder:text-emerald-900 rounded-2xl h-14 focus:border-emerald-500 focus:bg-emerald-500/10 transition-all px-5"
                required
              />
            </div>
            <div className="relative">
              <Label className="text-emerald-500/70 text-[10px] font-bold uppercase tracking-widest mb-2 block ml-1">Keyphrase</Label>
              <Input
                type={showPassword ? "text" : "password"}
                value={form.password}
                onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                placeholder="********"
                className="bg-emerald-500/5 border-emerald-500/20 text-emerald-400 placeholder:text-emerald-900 rounded-2xl h-14 focus:border-emerald-500 focus:bg-emerald-500/10 transition-all px-5 pr-14"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-2 bottom-2 h-10 w-10 flex items-center justify-center bg-emerald-500 rounded-xl text-black shadow-lg hover:bg-emerald-400 active:scale-95 transition-all"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>

            {error && (
              <div className="bg-rose-500/10 border border-rose-500/20 text-rose-500 text-[10px] font-bold uppercase tracking-widest rounded-xl px-4 py-3 flex items-center gap-2">
                <Zap className="h-3 w-3" /> {error}
              </div>
            )}

            <Button type="submit" size="lg" disabled={loading} className="w-full rounded-2xl h-14 font-bold text-sm uppercase tracking-[0.2em] bg-emerald-500 text-black hover:bg-emerald-400 shadow-xl shadow-emerald-500/20 transition-all">
              {loading ? "Decrypting..." : "Initialize Link"}
            </Button>
          </form>
        </div>

        <p className="text-center text-emerald-500/20 text-[10px] mt-8 uppercase tracking-widest">
          Node_Alpha // Rwanda_Network // Abanyembabazi
        </p>
      </div>
    </div>
  );
}
