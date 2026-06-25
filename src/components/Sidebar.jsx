import { Shirt, LayoutDashboard, Users, History, Sun, Moon, LogOut } from 'lucide-react';

function Sidebar({
  activeTab,
  setActiveTab,
  mobileSidebarOpen,
  setMobileSidebarOpen,
  theme,
  toggleTheme,
  handleLogout
}) {
  return (
    <aside className={`
      fixed top-0 bottom-0 left-0 z-45 w-64 bg-bg-sidebar border-r border-slate-800 flex flex-col justify-between p-6 transition-transform duration-300 md:translate-x-0 no-print
      ${mobileSidebarOpen ? 'translate-x-0 pt-20 md:pt-6' : '-translate-x-full md:translate-x-0'}
    `}>
      <div className="space-y-8">
        
        {/* Logo / Brand */}
        <div className="hidden md:flex items-center gap-3">
          <div className="p-1 bg-gradient-to-br from-gold-950 to-slate-900 border border-gold-500/30 rounded-xl">
            <img src="/unique-costumes-logo-light.png" alt="Unique Costumes Logo" className="w-8 h-8 object-contain" />
          </div>
          <div>
            <span className="text-base font-extrabold tracking-wider bg-gradient-to-r from-gold-100 via-gold-400 to-gold-600 bg-clip-text text-transparent block">
              UNIQUE COSTUMES
            </span>
            <span className="text-[9px] text-slate-400 uppercase tracking-widest block font-bold">
              Client & Costume CRM
            </span>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="space-y-1.5">
          <button
            onClick={() => { setActiveTab('dashboard'); setMobileSidebarOpen(false); }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold tracking-wide transition-all cursor-pointer ${
              activeTab === 'dashboard'
                ? 'bg-gold-500 text-black shadow-lg shadow-gold-500/10 font-bold'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <LayoutDashboard className="w-4 h-4" />
            Overview Stats
          </button>

          <button
            onClick={() => { setActiveTab('clients'); setMobileSidebarOpen(false); }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold tracking-wide transition-all cursor-pointer ${
              activeTab === 'clients'
                ? 'bg-gold-500 text-black shadow-lg shadow-gold-500/10 font-bold'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <Users className="w-4 h-4" />
            Clients Directory
          </button>

          <button
            onClick={() => { setActiveTab('history'); setMobileSidebarOpen(false); }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold tracking-wide transition-all cursor-pointer ${
              activeTab === 'history'
                ? 'bg-gold-500 text-black shadow-lg shadow-gold-500/10 font-bold'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <History className="w-4 h-4" />
            Client History
          </button>
        </nav>
      </div>

      {/* Sidebar Footer */}
      <div className="space-y-4 pt-6 border-t border-slate-800">
        {/* Theme Selector Widget */}
        <div className="flex items-center justify-between bg-slate-900/80 px-3.5 py-2 rounded-xl border border-slate-855 text-[10px]">
          <span className="text-slate-400 font-bold tracking-wider uppercase">Theme</span>
          <button
            onClick={toggleTheme}
            className="flex items-center gap-1.5 px-2 py-1 rounded bg-slate-800 text-slate-250 hover:text-white border border-slate-700 transition-all cursor-pointer text-[10px] font-bold"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="w-3.5 h-3.5 text-gold-400" />
                Light Mode
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5 text-gold-500" />
                Dark Mode
              </>
            )}
          </button>
        </div>

        <div className="flex items-center gap-2 bg-slate-900/80 px-3.5 py-2 rounded-xl border border-slate-855 text-[10px]">
          <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
          <span className="text-slate-300 font-bold tracking-wider uppercase">Admin Mode</span>
        </div>

        <button 
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl border border-slate-855 hover:border-rose-500/30 text-slate-400 hover:text-rose-400 hover:bg-rose-500/5 transition-all text-xs font-bold cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          Logout Account
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
