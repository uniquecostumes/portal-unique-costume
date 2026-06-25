import { User, Lock, Sparkles, Shirt, Sun, Moon, AlertCircle } from 'lucide-react';

function Login({
  theme,
  toggleTheme,
  loginEmail,
  setLoginEmail,
  loginPassword,
  setLoginPassword,
  loginError,
  handleLogin,
  handleGoogleLogin,
  isFirebaseConfigured,
  toast
}) {
  return (
    <div className="min-h-screen bg-bg-app text-text-primary flex items-center justify-center p-4 relative overflow-hidden font-sans transition-colors duration-350">
      {/* Theme Toggle Button on Login Screen */}
      <button
        type="button"
        onClick={toggleTheme}
        className="absolute top-6 right-6 p-3 bg-bg-card border border-border-main text-text-secondary hover:text-text-primary rounded-xl shadow-md transition-all hover:scale-105 active:scale-95 cursor-pointer z-20"
        title="Toggle Theme"
      >
        {theme === 'dark' ? <Sun className="w-4.5 h-4.5 text-gold-400" /> : <Moon className="w-4.5 h-4.5 text-gold-600" />}
      </button>
 
      {/* Subtle Gold Glow Backgrounds */}
      <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-gold-600/5 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gold-500/5 rounded-full blur-[120px] pointer-events-none"></div>
 
      <div className="w-full max-w-md bg-bg-card/70 backdrop-blur-xl border border-border-main rounded-2xl p-8 shadow-2xl relative z-10 transition-all duration-300">
        
        {/* Logo Brand Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center p-2 bg-gradient-to-br from-gold-950/50 to-bg-card border border-gold-500/20 rounded-2xl shadow-xl mb-4 group hover:border-gold-500/40 transition-all duration-500">
            <img src="/unique-costumes-logo-light.png" alt="Unique Costumes Logo" className="w-16 h-16 object-contain" />
          </div>
          <h1 className="text-3xl font-extrabold tracking-wider bg-gradient-to-r from-gold-500 via-gold-400 to-gold-600 bg-clip-text text-transparent">
            UNIQUE COSTUMES
          </h1>
          <p className="text-[10px] text-text-muted uppercase tracking-widest mt-1.5 font-bold">
            Client & costume manager
          </p>
        </div>

        {/* Local Fallback Notice */}
        {!isFirebaseConfigured && (
          <div className="bg-amber-500/10 border border-amber-500/20 text-amber-600 dark:text-amber-400 rounded-xl p-3.5 mb-6 text-[10.5px] leading-relaxed">
            <strong>Running in Local Storage fallback mode.</strong> Connect your Firebase keys in your <code>.env</code> file to enable cloud database sync and Google authentication.
          </div>
        )}
 
        <div className="bg-bg-card-hover/80 border border-border-main rounded-xl p-4 mb-6">
          <h2 className="text-xs font-bold text-text-secondary flex items-center gap-2 mb-1">
            <Sparkles className="w-4 h-4 text-gold-400" /> Admin Credentials
          </h2>
          <p className="text-[11px] text-text-muted leading-relaxed">
            Authorized Email: <code className="text-gold-500 font-mono font-bold">uniquecostumes.in@gmail.com</code>. There is no public registration/signup available.
          </p>
        </div>
 
        {/* Login Form */}
        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-wider text-text-secondary mb-1.5">
              Username / Email
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <User className="w-4 h-4 text-text-muted" />
              </span>
              <input
                type="text"
                required
                placeholder="uniquecostumes.in@gmail.com"
                className="w-full bg-bg-input border border-border-main focus:border-gold-500 focus:ring-1 focus:ring-gold-500/30 rounded-xl py-2.5 pl-10 pr-4 text-xs text-text-primary placeholder-text-muted/60 outline-none transition-all"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
              />
            </div>
          </div>
 
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-wider text-text-secondary mb-1.5">
              Password
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Lock className="w-4 h-4 text-text-muted" />
              </span>
              <input
                type="password"
                required
                placeholder="••••••••"
                className="w-full bg-bg-input border border-border-main focus:border-gold-500 focus:ring-1 focus:ring-gold-500/30 rounded-xl py-2.5 pl-10 pr-4 text-xs text-text-primary placeholder-text-muted/60 outline-none transition-all"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
              />
            </div>
          </div>
 
          {loginError && (
            <div className="p-3 bg-rose-500/10 border border-rose-500/20 text-rose-400 rounded-xl text-[11px] flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{loginError}</span>
            </div>
          )}
 
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-gold-600 via-gold-500 to-gold-600 hover:from-gold-500 hover:to-gold-400 text-black font-bold py-3 rounded-xl transition-all duration-300 transform active:scale-[0.98] shadow-lg shadow-gold-500/10 flex items-center justify-center gap-2 text-xs mt-2 cursor-pointer"
          >
            Sign In to CRM Dashboard
          </button>

          {isFirebaseConfigured && (
            <>
              <div className="relative flex py-2 items-center">
                <div className="flex-grow border-t border-border-main"></div>
                <span className="flex-shrink mx-4 text-[9px] font-bold text-text-muted uppercase tracking-wider">or</span>
                <div className="flex-grow border-t border-border-main"></div>
              </div>

              <button
                type="button"
                onClick={handleGoogleLogin}
                className="w-full bg-white hover:bg-slate-50 dark:bg-slate-900 dark:hover:bg-slate-800/80 border border-border-main text-slate-800 dark:text-slate-100 font-bold py-3 rounded-xl transition-all duration-300 transform active:scale-[0.98] shadow-md flex items-center justify-center gap-2.5 text-xs cursor-pointer"
              >
                <svg className="w-4.5 h-4.5 shrink-0" viewBox="0 0 24 24">
                  <path fill="#EA4335" d="M12 5.04c1.66 0 3.2.57 4.38 1.69l3.27-3.27C17.68 1.54 14.98 1 12 1 7.35 1 3.37 3.68 1.34 7.6l3.77 2.92c.88-2.64 3.38-4.48 6.89-4.48z" />
                  <path fill="#4285F4" d="M23.49 12.27c0-.81-.07-1.59-.2-2.36H12v4.51h6.43c-.28 1.44-1.09 2.66-2.3 3.47l3.6 2.79c2.1-1.94 3.76-4.8 3.76-8.41z" />
                  <path fill="#FBBC05" d="M5.11 14.78c-.23-.69-.36-1.43-.36-2.2s.13-1.51.36-2.2L1.34 7.46C.49 9.17 0 11.03 0 13s.49 3.83 1.34 5.54l3.77-2.76z" />
                  <path fill="#34A853" d="M12 23c3.24 0 5.97-1.07 7.96-2.92l-3.6-2.79c-.99.66-2.26 1.07-4.36 1.07-3.51 0-6.01-1.84-6.89-4.48L1.34 16.8C3.37 20.72 7.35 23 12 23z" />
                </svg>
                Sign In with Google
              </button>
            </>
          )}
        </form>
      </div>

      {/* Global Toast component */}
      {toast && (
        <div className={`fixed bottom-5 right-5 z-50 flex items-center gap-2 px-4 py-3 rounded-xl shadow-2xl border text-xs transition-all duration-300 animate-in slide-in-from-bottom-5 ${
          toast.type === 'error' 
            ? 'bg-rose-500/10 border-rose-500/30 text-rose-400' 
            : 'bg-bg-card/95 border-gold-500/30 text-text-primary'
        }`}>
          <Sparkles className="w-4 h-4 text-gold-400" />
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
}

export default Login;
