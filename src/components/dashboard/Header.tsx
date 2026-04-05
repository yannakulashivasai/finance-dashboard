import { useAppContext } from "@/context/AppContext";
import { Shield, Eye, Menu, X, Moon, Sun } from "lucide-react";
import { useState } from "react";

const Header = () => {
  const { role, setRole, darkMode, setDarkMode } = useAppContext();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-card border-b border-border sticky top-0 z-40 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">F</span>
            </div>
            <h1 className="text-base sm:text-lg font-bold text-foreground">FinDash</h1>
          </div>

          <div className="flex items-center gap-2">
            {/* Dark mode toggle */}
            <button onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-lg hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Toggle dark mode">
              {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            {/* Desktop role toggle */}
            <div className="hidden sm:flex items-center gap-1 bg-secondary rounded-lg p-1">
              <button onClick={() => setRole("admin")}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-all ${role === "admin" ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}>
                <Shield className="h-3.5 w-3.5" /> Admin
              </button>
              <button onClick={() => setRole("viewer")}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-all ${role === "viewer" ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}>
                <Eye className="h-3.5 w-3.5" /> Viewer
              </button>
            </div>

            {/* Mobile menu */}
            <button className="sm:hidden p-2" onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="sm:hidden pb-4 animate-fade-in">
            <div className="flex gap-2 bg-secondary rounded-lg p-1">
              <button onClick={() => { setRole("admin"); setMenuOpen(false); }}
                className={`flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-md text-sm font-medium transition-all ${role === "admin" ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}>
                <Shield className="h-3.5 w-3.5" /> Admin
              </button>
              <button onClick={() => { setRole("viewer"); setMenuOpen(false); }}
                className={`flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-md text-sm font-medium transition-all ${role === "viewer" ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}>
                <Eye className="h-3.5 w-3.5" /> Viewer
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
