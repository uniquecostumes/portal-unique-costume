import { Shirt, Sun, Moon, X, Menu } from 'lucide-react';

function MobileHeader({
  theme,
  toggleTheme,
  mobileSidebarOpen,
  setMobileSidebarOpen
}) {
  return (
    <div className="md:hidden w-full h-16 bg-bg-card border-b border-border-main fixed top-0 left-0 z-30 px-4 flex items-center justify-between transition-colors duration-350 no-print">
      <div className="flex items-center gap-2">
        <img src="/unique-costumes-logo-light.png" alt="Unique Costumes Logo" className="w-8 h-8 object-contain" />
        <span className="text-sm font-extrabold tracking-wider bg-gradient-to-r from-gold-500 to-gold-700 bg-clip-text text-transparent">
          UNIQUE COSTUMES
        </span>
      </div>
      <div className="flex items-center gap-2">
        <button
          onClick={toggleTheme}
          className="p-2 bg-bg-card-hover border border-border-main text-text-secondary hover:text-text-primary rounded-lg cursor-pointer animate-in fade-in"
          title="Toggle Theme"
        >
          {theme === 'dark' ? <Sun className="w-4 h-4 text-gold-400" /> : <Moon className="w-4 h-4 text-gold-600" />}
        </button>
        <button
          onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
          className="p-1.5 bg-bg-card-hover border border-border-main text-text-secondary rounded-lg cursor-pointer"
        >
          {mobileSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>
    </div>
  );
}

export default MobileHeader;
