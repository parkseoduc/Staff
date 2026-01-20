
import { Link, useLocation } from "wouter";
import { 
  LayoutDashboard, 
  Users, 
  Trophy, 
  Palette, 
  Award, 
  Image as ImageIcon, 
  LogOut,
  Menu,
  X
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import bgImage from "@assets/generated_images/abstract_watercolor_background_with_blue_and_purple_hues.png";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const navItems = [
    { icon: LayoutDashboard, label: "Dashboard", href: "/" },
    { icon: Users, label: "Students", href: "/students" },
    { icon: Trophy, label: "Competitions", href: "/competitions" },
    { icon: Palette, label: "Submissions", href: "/submissions" },
    { icon: Award, label: "Awards", href: "/awards" },
    { icon: ImageIcon, label: "Exhibitions", href: "/exhibitions" },
  ];

  return (
    <div className="flex min-h-screen bg-background font-sans overflow-hidden">
      {/* Sidebar */}
      <aside 
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-64 bg-sidebar text-sidebar-foreground transition-all duration-300 ease-in-out shadow-2xl",
          !sidebarOpen && "-translate-x-64 lg:translate-x-0 lg:w-20"
        )}
      >
        <div className="flex h-full flex-col">
          {/* Logo Area */}
          <div className="flex h-20 items-center justify-center border-b border-sidebar-border/20 px-4">
             <div className="flex items-center gap-2">
               <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-blue-400 to-purple-500 flex items-center justify-center text-white font-serif font-bold text-xl">
                 A
               </div>
               <span className={cn("font-serif text-xl font-semibold tracking-wide transition-opacity duration-300", !sidebarOpen && "lg:hidden")}>
                 ArtInstitute
               </span>
             </div>
          </div>

          {/* Nav Items */}
          <nav className="flex-1 space-y-2 py-6 px-3">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href}>
                <a 
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition-all hover:bg-white/10 group relative overflow-hidden",
                    location === item.href ? "bg-white/15 text-white shadow-lg backdrop-blur-sm" : "text-sidebar-foreground/70"
                  )}
                  title={!sidebarOpen ? item.label : undefined}
                >
                  <item.icon className={cn("h-5 w-5 transition-transform group-hover:scale-110", location === item.href && "text-blue-300")} />
                  <span className={cn("transition-opacity duration-300", !sidebarOpen && "lg:hidden")}>
                    {item.label}
                  </span>
                  {location === item.href && (
                    <div className="absolute left-0 top-1/2 h-8 w-1 -translate-y-1/2 rounded-r-full bg-blue-400" />
                  )}
                </a>
              </Link>
            ))}
          </nav>

          {/* User Profile / Logout */}
          <div className="border-t border-sidebar-border/20 p-4">
            <Button 
              variant="ghost" 
              className={cn("w-full justify-start text-sidebar-foreground/70 hover:bg-white/10 hover:text-white", !sidebarOpen && "justify-center")}
            >
              <LogOut className="h-5 w-5 mr-2" />
              <span className={cn("transition-opacity duration-300", !sidebarOpen && "lg:hidden")}>Logout</span>
            </Button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div 
        className={cn(
          "flex-1 flex flex-col transition-all duration-300 ease-in-out min-h-screen",
          sidebarOpen ? "lg:ml-64" : "lg:ml-20"
        )}
      >
        {/* Top Header */}
        <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b bg-white/80 px-6 backdrop-blur-md shadow-sm">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => setSidebarOpen(!sidebarOpen)} className="lg:hidden text-foreground">
              <Menu className="h-6 w-6" />
            </Button>
            <h2 className="text-xl font-serif font-medium text-primary">
              {navItems.find(i => i.href === location)?.label || "Dashboard"}
            </h2>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
               <div className="text-right hidden sm:block">
                 <p className="text-sm font-medium text-foreground">Jessica Brown</p>
                 <p className="text-xs text-muted-foreground">Teacher</p>
               </div>
               <div className="h-10 w-10 rounded-full bg-gray-200 border-2 border-white shadow-md overflow-hidden">
                 <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Jessica" alt="User" />
               </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main 
          className="flex-1 overflow-auto p-6"
          style={{
            backgroundImage: `url(${bgImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundAttachment: 'fixed',
          }}
        >
          <div className="mx-auto max-w-7xl animate-in fade-in slide-in-from-bottom-4 duration-700">
             <div className="bg-white/60 backdrop-blur-xl rounded-2xl shadow-xl border border-white/50 p-6 min-h-[calc(100vh-8rem)]">
                {children}
             </div>
          </div>
        </main>
      </div>
    </div>
  );
}
