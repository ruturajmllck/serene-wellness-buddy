import { ReactNode } from "react";
import { Home, MessageCircle, Gamepad2, Trophy, User } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { ThemeToggle } from "./ThemeToggle";

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  const location = useLocation();

  const navigationItems = [
    { icon: Home, label: "Home", path: "/" },
    { icon: MessageCircle, label: "Bot", path: "/bot" },
    { icon: Gamepad2, label: "Games", path: "/games" },
    { icon: Trophy, label: "Rewards", path: "/rewards" },
    { icon: User, label: "Profile", path: "/profile" },
  ];

  return (
    <div className="min-h-screen bg-gradient-calm">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-border/20 px-4 py-3 sticky top-0 z-40">
        <div className="flex items-center justify-between max-w-md mx-auto">
          <h1 className="text-lg font-semibold text-foreground">Wellness Buddy</h1>
          <ThemeToggle />
        </div>
      </header>

      {/* Main Content */}
      <main className="pb-20 min-h-screen">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-sm border-t border-border/20 px-4 py-2 z-50">
        <div className="flex justify-around max-w-md mx-auto">
          {navigationItems.map((item) => {
            const isActive = location.pathname === item.path;
            const IconComponent = item.icon;
            
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex flex-col items-center p-2 rounded-xl transition-all duration-300 ${
                  isActive 
                    ? "bg-primary/10 text-primary" 
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <IconComponent 
                  size={20} 
                  className={isActive ? "animate-gentle-bounce" : ""} 
                />
                <span className="text-xs mt-1 font-medium">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
};

export default Layout;