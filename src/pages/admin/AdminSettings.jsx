import { useState, useEffect } from "react";
import { Upload, Save, Heart, Image } from "lucide-react";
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
    <div>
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
          <h3 className="font-heading font-semibold text-lg text-foreground">🖼️ Branding</h3>

          {/* Logo */}
          <div>
            <Label className="mb-3 block">Organization Logo</Label>
            <div className="flex items-start gap-4">
              {settings.logo_url ? (
                <img src={settings.logo_url} alt="Logo" className="h-20 w-20 rounded-xl object-contain border border-border bg-muted" />
              ) : (
                <div className="h-20 w-20 rounded-xl border-2 border-dashed border-border bg-muted flex items-center justify-center">
                  <Heart className="h-8 w-8 text-muted-foreground/30" />
                </div>
              )}
              <div className="space-y-2">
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
                <p className="text-xs text-muted-foreground">Recommended: 512×512px PNG with transparent background</p>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div>
            <Label className="mb-3 block">Homepage Hero Image</Label>
            <div className="flex items-start gap-4">
              {settings.hero_image ? (
                <img src={settings.hero_image} alt="Hero" className="h-20 w-32 rounded-xl object-cover border border-border" />
              ) : (
                <div className="h-20 w-32 rounded-xl border-2 border-dashed border-border bg-muted flex items-center justify-center">
                  <Image className="h-8 w-8 text-muted-foreground/30" />
                </div>
              )}
              <div className="space-y-2">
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
          <h3 className="font-heading font-semibold text-lg text-foreground">📝 Homepage Content</h3>
          {field("hero_title", "Hero Headline", "text", "From Hope to Healing")}
          {field("hero_subtitle", "Hero Subtitle", "text", "Supporting Rwanda's most vulnerable communities")}
        </div>

        {/* About Content */}
        <div className="bg-card rounded-2xl border border-border p-6 space-y-5">
          <h3 className="font-heading font-semibold text-lg text-foreground">📖 Organization Content</h3>
          {textField("about_text", "About Us Text", "Tell the world about Abanyembabazi Organization...")}
          {textField("mission_text", "Mission Statement", "Our mission is...")}
          {textField("vision_text", "Vision Statement", "Our vision is...")}
        </div>

        {/* Donation Info */}
        <div className="bg-card rounded-2xl border border-border p-6 space-y-5">
          <h3 className="font-heading font-semibold text-lg text-foreground">💰 Donation Details</h3>
          {field("whatsapp_number", "WhatsApp Number", "text", "250787069078")}
          {field("ussd_code", "USSD Code", "text", "*182*1*999969#")}
          {field("bank_account", "Bank Account Number", "text", "100219584557")}
          {field("bank_name", "Bank Name", "text", "Bank of Kigali")}
          {field("account_name", "Account Name", "text", "Abanyembabazi")}
        </div>

        <div className="flex justify-end">
          <Button onClick={handleSave} disabled={saving} size="lg" className="rounded-xl px-8">
            {saved ? "✓ Saved!" : saving ? "Saving..." : "Save All Changes"}
          </Button>
        </div>
      </div>
    </div>
  );
}