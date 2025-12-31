import { getDictionary, type Locale } from "@/lib/i18n"
import { AppShell } from "@/components/app-shell"
import { Bell, Moon, Globe, Shield, Trash2, Download, Eye, EyeOff, Volume2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"

export default async function SettingsPage({
  params,
}: {
  params: Promise<{ lang: Locale }>
}) {
  const { lang } = await params
  const dict = await getDictionary(lang)

  return (
    <AppShell lang={lang} dict={dict}>
      <div className="space-y-10">
        <header className="space-y-2">
          <h1 className="text-3xl font-black tracking-tight">{dict.settings?.title || "Settings"}</h1>
          <p className="text-muted-foreground font-medium">{dict.settings?.subtitle || ""}</p>
        </header>

        <div className="space-y-8">
          {/* Notifications */}
          <div className="glass-card p-8 rounded-3xl border border-border">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-10 w-10 rounded-xl bg-blue-50 text-blue-500 flex items-center justify-center">
                <Bell className="h-5 w-5" />
              </div>
              <h2 className="text-xl font-black">{dict.settings?.notifications || "Notifications"}</h2>
            </div>
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label className="text-sm font-bold">{dict.settings?.emailNotifications || "Email Notifications"}</Label>
                  <p className="text-xs text-muted-foreground font-medium">{dict.settings?.emailNotificationsDesc || ""}</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label className="text-sm font-bold">{dict.settings?.studyReminder || "Study Reminder"}</Label>
                  <p className="text-xs text-muted-foreground font-medium">{dict.settings?.studyReminderDesc || ""}</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label className="text-sm font-bold">{dict.settings?.progressNotifications || "Progress Notifications"}</Label>
                  <p className="text-xs text-muted-foreground font-medium">{dict.settings?.progressNotificationsDesc || ""}</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label className="text-sm font-bold">{dict.settings?.classNotifications || "Class Notifications"}</Label>
                  <p className="text-xs text-muted-foreground font-medium">{dict.settings?.classNotificationsDesc || ""}</p>
                </div>
                <Switch />
              </div>
            </div>
          </div>

          {/* Appearance */}
          <div className="glass-card p-8 rounded-3xl border border-border">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-10 w-10 rounded-xl bg-purple-50 text-purple-500 flex items-center justify-center">
                <Moon className="h-5 w-5" />
              </div>
              <h2 className="text-xl font-black">{dict.settings?.appearance || "Appearance"}</h2>
            </div>
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label className="text-sm font-bold">{dict.settings?.darkMode || "Dark Mode"}</Label>
                  <p className="text-xs text-muted-foreground font-medium">{dict.settings?.darkModeDesc || ""}</p>
                </div>
                <Switch />
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label className="text-sm font-bold">{dict.settings?.largeFont || "Large Font"}</Label>
                  <p className="text-xs text-muted-foreground font-medium">{dict.settings?.largeFontDesc || ""}</p>
                </div>
                <Switch />
              </div>
            </div>
          </div>

          {/* Language & Region */}
          <div className="glass-card p-8 rounded-3xl border border-border">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-10 w-10 rounded-xl bg-green-50 text-green-500 flex items-center justify-center">
                <Globe className="h-5 w-5" />
              </div>
              <h2 className="text-xl font-black">{dict.settings?.language || "Language & Region"}</h2>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between py-2">
                <Label className="text-sm font-bold">{dict.settings?.uiLanguage || "UI Language"}</Label>
                <span className="text-sm font-medium text-muted-foreground">{lang === "fa" ? "فارسی" : "English"}</span>
              </div>
              <div className="flex items-center justify-between py-2">
                <Label className="text-sm font-bold">{dict.settings?.timezone || "Time Zone"}</Label>
                <span className="text-sm font-medium text-muted-foreground">Asia/Tehran (UTC+3:30)</span>
              </div>
            </div>
          </div>

          {/* Privacy & Security */}
          <div className="glass-card p-8 rounded-3xl border border-border">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-10 w-10 rounded-xl bg-red-50 text-red-500 flex items-center justify-center">
                <Shield className="h-5 w-5" />
              </div>
              <h2 className="text-xl font-black">{dict.settings?.privacy || "Privacy & Security"}</h2>
            </div>
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label className="text-sm font-bold">{dict.settings?.publicProfile || "Public Profile"}</Label>
                  <p className="text-xs text-muted-foreground font-medium">{dict.settings?.publicProfileDesc || ""}</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label className="text-sm font-bold">{dict.settings?.showProgress || "Show Progress"}</Label>
                  <p className="text-xs text-muted-foreground font-medium">{dict.settings?.showProgressDesc || ""}</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="pt-4 border-t border-border">
                <Button variant="outline" className="w-full font-bold">
                  {dict.settings?.changePassword || "Change Password"}
                </Button>
              </div>
            </div>
          </div>

          {/* Data Management */}
          <div className="glass-card p-8 rounded-3xl border border-border">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-10 w-10 rounded-xl bg-orange-50 text-orange-500 flex items-center justify-center">
                <Download className="h-5 w-5" />
              </div>
              <h2 className="text-xl font-black">{dict.settings?.dataManagement || "Data Management"}</h2>
            </div>
            <div className="space-y-4">
              <Button variant="outline" className="w-full justify-start font-bold gap-3">
                <Download className="h-4 w-4" />
                {dict.settings?.downloadData || "Download My Data"}
              </Button>
              <Button variant="outline" className="w-full justify-start font-bold gap-3 text-destructive hover:text-destructive">
                <Trash2 className="h-4 w-4" />
                {dict.settings?.deleteAccount || "Delete Account"}
              </Button>
            </div>
          </div>

          {/* Save Button */}
          <div className="flex justify-end gap-4 pt-4">
            <Button variant="outline" className="font-bold">
              {dict.settings?.cancel || "Cancel"}
            </Button>
            <Button className="font-bold bg-primary text-primary-foreground shadow-soft">
              {dict.settings?.save || "Save Changes"}
            </Button>
          </div>
        </div>
      </div>
    </AppShell>
  )
}

