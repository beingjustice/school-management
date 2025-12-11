import { Building2, Users, Palette, Bell, Shield, Database } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";

const settingsSections = [
  {
    id: "institution",
    title: "Institution",
    description: "School profile and basic information",
    icon: Building2,
  },
  {
    id: "users",
    title: "Users & Roles",
    description: "Manage user accounts and permissions",
    icon: Users,
  },
  {
    id: "appearance",
    title: "Appearance",
    description: "Theme and display preferences",
    icon: Palette,
  },
  {
    id: "notifications",
    title: "Notifications",
    description: "Email and in-app notification settings",
    icon: Bell,
  },
  {
    id: "security",
    title: "Security",
    description: "Password and authentication settings",
    icon: Shield,
  },
  {
    id: "data",
    title: "Data & Storage",
    description: "Backup, export, and storage settings",
    icon: Database,
  },
];

export default function Settings() {
  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header */}
      <div className="animate-fade-in">
        <h1 className="text-3xl font-light text-foreground tracking-tight">Settings</h1>
        <p className="text-muted-foreground font-light mt-1">
          Manage your school preferences and configurations
        </p>
      </div>

      {/* Settings Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {settingsSections.map((section, index) => (
          <div
            key={section.id}
            className="glass rounded-2xl p-6 card-hover cursor-pointer animate-slide-in-bottom"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-xl bg-primary/10">
                <section.icon className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-medium text-foreground">{section.title}</h3>
                <p className="text-sm text-muted-foreground font-light mt-1">{section.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Settings */}
      <div className="glass rounded-2xl p-6 animate-slide-in-bottom" style={{ animationDelay: "300ms" }}>
        <h3 className="font-medium text-foreground mb-6">Quick Settings</h3>
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">Email Notifications</p>
              <p className="text-xs text-muted-foreground">Receive email updates for important events</p>
            </div>
            <Switch defaultChecked />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">Auto Backup</p>
              <p className="text-xs text-muted-foreground">Automatically backup data daily</p>
            </div>
            <Switch defaultChecked />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">Two-Factor Authentication</p>
              <p className="text-xs text-muted-foreground">Add an extra layer of security</p>
            </div>
            <Switch />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">Compact Mode</p>
              <p className="text-xs text-muted-foreground">Reduce spacing for denser layouts</p>
            </div>
            <Switch />
          </div>
        </div>
      </div>

      {/* Danger Zone */}
      <div className="glass rounded-2xl p-6 border border-destructive/20 animate-slide-in-bottom" style={{ animationDelay: "350ms" }}>
        <h3 className="font-medium text-destructive mb-2">Danger Zone</h3>
        <p className="text-sm text-muted-foreground mb-4">
          These actions are irreversible. Please proceed with caution.
        </p>
        <div className="flex gap-3">
          <Button variant="outline" className="rounded-xl border-destructive/20 text-destructive hover:bg-destructive/10">
            Export All Data
          </Button>
          <Button variant="outline" className="rounded-xl border-destructive/20 text-destructive hover:bg-destructive/10">
            Reset Settings
          </Button>
        </div>
      </div>
    </div>
  );
}
