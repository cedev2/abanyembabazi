import { useState, useEffect } from "react";
import { Upload, Save, Heart, Image, Lock, ShieldCheck, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { apiClient } from "@/api/client";


export default function AdminSettings() {
  const [settings, setSettings] = useState(null);
  const [settingsId, setSettingsId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [uploadingLogo, setUploadingLogo] = useState(false);
  const [uploadingHero, setUploadingHero] = useState(false);

  // Password state
  const [passForm, setPassForm] = useState({ current: "", new: "", confirm: "" });
  const [passLoading, setPassLoading] = useState(false);
  const [passError, setPassError] = useState("");
  const [passSuccess, setPassSuccess] = useState(false);
  const [showPass, setShowPass] = useState(false);

  const currentUser = JSON.parse(localStorage.getItem("admin_user") || "{}");

  useEffect(() => {
    apiClient.settings.get().then(s => {
      if (s) {
        setSettings(s);
        setSettingsId(s.id);
      } else {
        setSettings({
          logo_url: "", hero_image: "", hero_title: "From Hope to Healing",
          hero_subtitle: "", about_text: "", mission_text: "", vision_text: "",
          whatsapp_number: "250787069078", ussd_code: "*182*1*999969#",
          bank_account: "100219584557", bank_name: "Bank of Kigali", account_name: "Abanyembabazi"
        });
      }
    });
  }, []);


  const handleLogoUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploadingLogo(true);
    try {
      const url = await apiClient.uploadPhoto(file);
      setSettings(s => ({ ...s, logo_url: url }));
    } catch (err) {
      alert('Logo upload failed: ' + err.message);
    }
    setUploadingLogo(false);
  };


  const handleHeroUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploadingHero(true);
    try {
      const url = await apiClient.uploadPhoto(file);
      setSettings(s => ({ ...s, hero_image: url }));
    } catch (err) {
      alert('Hero image upload failed: ' + err.message);
    }
    setUploadingHero(false);
  };


  const handleSave = async () => {
    setSaving(true);
    try {
        if (settingsId) {
            await apiClient.entities('settings').update(settingsId, settings);
        } else {
            const created = await apiClient.entities('settings').create(settings);
            setSettingsId(created.id);
        }
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
    } catch (error) {
        console.error("Save settings failed", error);
        alert("Failed to save settings.");
    }
    setSaving(false);
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    setPassError("");
    setPassSuccess(false);

    if (passForm.new !== passForm.confirm) {
      setPassError("New passwords do not match.");
      return;
    }

    if (passForm.new.length < 6) {
      setPassError("Password must be at least 6 characters.");
      return;
    }

    setPassLoading(true);
    try {
      // 1. Verify current password
      const admins = await apiClient.entities('Admins').list();
      const admin = admins.find(a => a.id === currentUser.id);
      
      if (!admin || admin.password !== passForm.current) {
        setPassError("Current password is incorrect.");
        setPassLoading(false);
        return;
      }

      // 2. Update password
      await apiClient.entities('Admins').update(currentUser.id, { password: passForm.new });
      
      // 3. Update local storage user info
      const updatedUser = { ...currentUser, password: passForm.new };
      localStorage.setItem("admin_user", JSON.stringify(updatedUser));

      setPassSuccess(true);
      setPassForm({ current: "", new: "", confirm: "" });
      setTimeout(() => setPassSuccess(false), 5000);
    } catch (err) {
      setPassError("Failed to update password. Please try again.");
    }
    setPassLoading(false);
  };


  if (!settings) return (
    <div className="flex justify-center py-12">
      <div className="w-8 h-8 border-4 border-muted border-t-primary rounded-full animate-spin" />
    </div>
  );

  const field = (key, label, type = "text", placeholder = "") => (
    <div>
      <Label className="mb-2 block">{label}</Label>
      <Input
        type={type}
        value={settings[key] || ""}
        onChange={e => setSettings(s => ({ ...s, [key]: e.target.value }))}
        placeholder={placeholder}
        className="rounded-xl"
      />
    </div>
  );

  const textField = (key, label, placeholder = "") => (
    <div>
      <Label className="mb-2 block">{label}</Label>
      <Textarea
        value={settings[key] || ""}
        onChange={e => setSettings(s => ({ ...s, [key]: e.target.value }))}
        placeholder={placeholder}
        rows={4}
        className="rounded-xl resize-none"
      />
    </div>
  );

  return (
    <div className="pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="font-heading text-2xl font-bold text-foreground">Site Settings</h2>
          <p className="text-muted-foreground text-sm mt-1">Manage your organization's branding and content</p>
        </div>
        <Button onClick={handleSave} disabled={saving} className="rounded-xl self-start">
          {saved ? (
            <><Heart className="h-4 w-4 mr-2" />Saved!</>
          ) : saving ? (
            "Saving..."
          ) : (
            <><Save className="h-4 w-4 mr-2" />Save All Changes</>
          )}
        </Button>
      </div>

      <div className="space-y-8">
        {/* Logo & Hero */}
        <div className="bg-card rounded-2xl border border-border p-6 space-y-6">
          <h3 className="font-heading font-semibold text-lg text-foreground flex items-center gap-2">
            <Image className="h-5 w-5 text-primary" /> Branding
          </h3>

          {/* Logo */}
          <div>
            <Label className="mb-3 block text-sm font-medium">Organization Logo</Label>
            <div className="flex items-start gap-4">
              {settings.logo_url ? (
                <img src={apiClient.getImageUrl(settings.logo_url)} alt="Logo" className="h-20 w-20 rounded-xl object-contain border border-border bg-muted" />
              ) : (
                <div className="h-20 w-20 rounded-xl border-2 border-dashed border-border bg-muted flex items-center justify-center">
                  <Heart className="h-8 w-8 text-muted-foreground/30" />
                </div>
              )}
              <div className="space-y-2 flex-1">
                <Label htmlFor="logo-upload" className="cursor-pointer inline-block">
                  <div className="flex items-center gap-2 px-4 py-2 rounded-xl border-2 border-dashed border-border hover:border-primary hover:bg-muted/50 transition-all text-sm text-muted-foreground">
                    <Upload className="h-4 w-4" />
                    {uploadingLogo ? "Uploading..." : "Upload Logo"}
                  </div>
                </Label>
                <input id="logo-upload" type="file" accept="image/*" className="hidden" onChange={handleLogoUpload} disabled={uploadingLogo} />
                <Input
                  value={settings.logo_url || ""}
                  onChange={e => setSettings(s => ({ ...s, logo_url: e.target.value }))}
                  placeholder="Or paste logo URL"
                  className="rounded-xl text-sm"
                />
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div>
            <Label className="mb-3 block text-sm font-medium">Homepage Hero Image</Label>
            <div className="flex items-start gap-4">
              {settings.hero_image ? (
                <img src={apiClient.getImageUrl(settings.hero_image)} alt="Hero" className="h-20 w-32 rounded-xl object-cover border border-border" />
              ) : (
                <div className="h-20 w-32 rounded-xl border-2 border-dashed border-border bg-muted flex items-center justify-center">
                  <Image className="h-8 w-8 text-muted-foreground/30" />
                </div>
              )}
              <div className="space-y-2 flex-1">
                <Label htmlFor="hero-upload" className="cursor-pointer inline-block">
                  <div className="flex items-center gap-2 px-4 py-2 rounded-xl border-2 border-dashed border-border hover:border-primary hover:bg-muted/50 transition-all text-sm text-muted-foreground">
                    <Upload className="h-4 w-4" />
                    {uploadingHero ? "Uploading..." : "Upload Hero Photo"}
                  </div>
                </Label>
                <input id="hero-upload" type="file" accept="image/*" className="hidden" onChange={handleHeroUpload} disabled={uploadingHero} />
                <Input
                  value={settings.hero_image || ""}
                  onChange={e => setSettings(s => ({ ...s, hero_image: e.target.value }))}
                  placeholder="Or paste image URL"
                  className="rounded-xl text-sm"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Hero Content */}
        <div className="bg-card rounded-2xl border border-border p-6 space-y-5">
          <h3 className="font-heading font-semibold text-lg text-foreground flex items-center gap-2">
            <Save className="h-5 w-5 text-primary" /> Homepage Content
          </h3>
          {field("hero_title", "Hero Headline", "text", "From Hope to Healing")}
          {field("hero_subtitle", "Hero Subtitle", "text", "Supporting Rwanda's most vulnerable communities")}
        </div>

        {/* About Content */}
        <div className="bg-card rounded-2xl border border-border p-6 space-y-5">
          <h3 className="font-heading font-semibold text-lg text-foreground flex items-center gap-2">
            <Heart className="h-5 w-5 text-primary" /> Organization Content
          </h3>
          {textField("about_text", "About Us Text", "Tell the world about Abanyembabazi Organization...")}
          {textField("mission_text", "Mission Statement", "Our mission is...")}
          {textField("vision_text", "Vision Statement", "Our vision is...")}
        </div>

        {/* Donation Info */}
        <div className="bg-card rounded-2xl border border-border p-6 space-y-5">
          <h3 className="font-heading font-semibold text-lg text-foreground flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-primary" /> Donation Details
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {field("whatsapp_number", "WhatsApp Number")}
            {field("ussd_code", "USSD Code")}
            {field("bank_account", "Bank Account")}
            {field("bank_name", "Bank Name")}
            {field("account_name", "Account Name")}
          </div>
        </div>

        {/* Security / Password Section */}
        <div className="bg-card rounded-2xl border border-border p-6">
          <div className="flex items-center gap-2 mb-6">
            <Lock className="h-5 w-5 text-primary" />
            <h3 className="font-heading font-semibold text-lg text-foreground">Security & Password</h3>
          </div>

          <form onSubmit={handlePasswordChange} className="max-w-md space-y-4">
            <div className="relative">
              <Label className="mb-2 block text-sm">Current Password</Label>
              <Input
                type={showPass ? "text" : "password"}
                value={passForm.current}
                onChange={e => setPassForm(f => ({ ...f, current: e.target.value }))}
                placeholder="Enter current password"
                className="rounded-xl pr-10"
                required
              />
              <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 bottom-2.5 text-muted-foreground hover:text-primary">
                {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <Label className="mb-2 block text-sm">New Password</Label>
                <Input
                  type={showPass ? "text" : "password"}
                  value={passForm.new}
                  onChange={e => setPassForm(f => ({ ...f, new: e.target.value }))}
                  placeholder="At least 6 chars"
                  className="rounded-xl"
                  required
                />
              </div>
              <div>
                <Label className="mb-2 block text-sm">Confirm Password</Label>
                <Input
                  type={showPass ? "text" : "password"}
                  value={passForm.confirm}
                  onChange={e => setPassForm(f => ({ ...f, confirm: e.target.value }))}
                  placeholder="Repeat new password"
                  className="rounded-xl"
                  required
                />
              </div>
            </div>

            {passError && <p className="text-sm text-red-500 bg-red-50 p-3 rounded-xl border border-red-100">{passError}</p>}
            {passSuccess && <p className="text-sm text-emerald-600 bg-emerald-50 p-3 rounded-xl border border-emerald-100 font-medium flex items-center gap-2">
              <ShieldCheck className="h-4 w-4" /> Password updated successfully!
            </p>}

            <Button type="submit" disabled={passLoading} variant="outline" className="rounded-xl">
              {passLoading ? "Updating..." : "Update Password"}
            </Button>
          </form>
        </div>

        <div className="flex justify-end pt-4">
          <Button onClick={handleSave} disabled={saving} size="lg" className="rounded-xl px-12 h-12 text-base shadow-lg shadow-primary/20">
            {saved ? "✓ Saved All Changes" : saving ? "Saving..." : "Save All Changes"}
          </Button>
        </div>
      </div>
    </div>
  );
}