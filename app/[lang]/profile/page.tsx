import { getDictionary, type Locale } from "@/lib/i18n"
import { AppShell } from "@/components/app-shell"
import { User, Mail, Phone, MapPin, Edit2, Shield, Bell, Book } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default async function ProfilePage({
  params,
}: {
  params: Promise<{ lang: Locale }>
}) {
  const { lang } = await params
  const dict = await getDictionary(lang)

  return (
    <AppShell lang={lang} dict={dict}>
      <div className="space-y-12">
        <header className="flex justify-between items-end">
          <div className="space-y-2">
            <h1 className="text-3xl font-black tracking-tight">{dict.profile?.title || "Account Settings"}</h1>
            <p className="text-muted-foreground font-medium">{dict.profile?.subtitle || ""}</p>
          </div>
          <Button className="rounded-xl font-bold bg-primary text-primary-foreground shadow-soft">{dict.profile?.saveChanges || "Save Changes"}</Button>
        </header>

        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-1 space-y-6">
            <div className="glass-card p-8 rounded-[2.5rem] border border-border flex flex-col items-center text-center space-y-4">
              <div className="relative group cursor-pointer">
                <div className="h-32 w-32 rounded-[2.5rem] bg-secondary flex items-center justify-center border-4 border-background shadow-elevated">
                  <User className="h-16 w-16 text-muted-foreground" />
                </div>
                <div className="absolute -bottom-2 -right-2 p-2 bg-primary rounded-xl text-primary-foreground shadow-lg opacity-0 group-hover:opacity-100 transition-smooth">
                  <Edit2 className="h-4 w-4" />
                </div>
              </div>
              <div className="space-y-1">
                <h3 className="text-xl font-black">جاوید سلیمانی</h3>
                <p className="text-xs font-bold text-primary uppercase tracking-widest">سطح متوسط (B1)</p>
              </div>
            </div>

            <nav className="glass-card rounded-[2.5rem] border border-border overflow-hidden">
              {[
                { icon: User, label: dict.profile?.personalInfo || "Personal Information", active: true },
                { icon: Bell, label: dict.nav?.notifications || dict.settings?.notifications || "Notifications", active: false },
                { icon: Shield, label: dict.profile?.security || "Security", active: false },
                { icon: Book, label: dict.profile?.learningSettings || "Learning Settings", active: false },
              ].map((item, i) => (
                <button
                  key={i}
                  className={`w-full flex items-center gap-4 px-8 py-5 text-sm font-bold transition-smooth ${item.active ? "bg-primary/5 text-primary border-r-4 border-primary" : "text-muted-foreground hover:bg-muted/30"}`}
                >
                  <item.icon className="h-5 w-5" />
                  {item.label}
                </button>
              ))}
            </nav>
          </div>

          <div className="lg:col-span-2 space-y-8">
            <div className="glass-card p-10 rounded-[2.5rem] border border-border space-y-10">
              <h2 className="text-xl font-black border-b border-border pb-6">{dict.profile?.basicInfo || "Basic Information"}</h2>

              <div className="grid sm:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-muted-foreground px-1">
                    {dict.profile?.fullName || "Full Name"}
                  </label>
                  <div className="relative group">
                    <User className="absolute start-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-smooth" />
                    <Input
                      className="h-12 rounded-xl bg-muted/30 border-transparent ps-11 font-bold focus:bg-background transition-smooth"
                      defaultValue="جاوید سلیمانی"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-muted-foreground px-1">
                    {dict.profile?.email || "Email"}
                  </label>
                  <div className="relative group">
                    <Mail className="absolute start-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-smooth" />
                    <Input
                      className="h-12 rounded-xl bg-muted/30 border-transparent ps-11 font-bold focus:bg-background transition-smooth"
                      defaultValue="javid@zenix.ir"
                      dir="ltr"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-muted-foreground px-1">
                    {dict.profile?.phone || "Phone Number"}
                  </label>
                  <div className="relative group">
                    <Phone className="absolute start-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-smooth" />
                    <Input
                      className="h-12 rounded-xl bg-muted/30 border-transparent ps-11 font-bold focus:bg-background transition-smooth"
                      defaultValue="09141234567"
                      dir="ltr"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-muted-foreground px-1">
                    {dict.profile?.location || "Location"}
                  </label>
                  <div className="relative group">
                    <MapPin className="absolute start-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-smooth" />
                    <Input
                      className="h-12 rounded-xl bg-muted/30 border-transparent ps-11 font-bold focus:bg-background transition-smooth"
                      defaultValue="ایران، تهران"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  )
}
