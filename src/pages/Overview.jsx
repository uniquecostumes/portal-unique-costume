import { Plus, Users, ShoppingBag, CheckCircle2, AlertCircle, Sparkles } from 'lucide-react';

function Overview({ metrics, clients, openAddModal, setActiveTab }) {
  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Welcome Section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-text-primary">
            Welcome back, Manager
          </h2>
          <p className="text-text-muted text-xs mt-1">
            Unique Costumes overall performance and key tracking indicators.
          </p>
        </div>
        <button
          onClick={openAddModal}
          className="flex items-center gap-2 bg-gradient-to-r from-gold-600 to-gold-500 hover:from-gold-500 hover:to-gold-400 text-black font-bold px-4 py-2.5 rounded-xl shadow-lg shadow-gold-500/10 hover:scale-[1.02] active:scale-[0.98] transition-all text-xs cursor-pointer"
        >
          <Plus className="w-4 h-4 stroke-[3px]" />
          Register Client
        </button>
      </div>

      {/* Bento Grid Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-bg-card border border-border-main rounded-2xl p-5 flex items-center justify-between hover:border-gold-500/30 transition-all shadow-md group">
          <div>
            <span className="block text-[10px] font-bold text-text-secondary uppercase tracking-wider mb-1">
              Active Clients
            </span>
            <span className="text-3xl font-extrabold text-text-primary">{metrics.totalClients}</span>
          </div>
          <div className="p-2.5 bg-cyan-500/10 text-cyan-500 dark:text-cyan-400 rounded-xl group-hover:scale-110 transition-transform">
            <Users className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-bg-card border border-border-main rounded-2xl p-5 flex items-center justify-between hover:border-gold-500/30 transition-all shadow-md group">
          <div>
            <span className="block text-[10px] font-bold text-text-secondary uppercase tracking-wider mb-1">
              Total Costumes
            </span>
            <span className="text-3xl font-extrabold text-text-primary">{metrics.totalCostumes}</span>
          </div>
          <div className="p-2.5 bg-amber-500/10 text-amber-600 dark:text-amber-400 rounded-xl group-hover:scale-110 transition-transform">
            <ShoppingBag className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-bg-card border border-border-main rounded-2xl p-5 flex items-center justify-between hover:border-gold-500/30 transition-all shadow-md group">
          <div>
            <span className="block text-[10px] font-bold text-text-secondary uppercase tracking-wider mb-1">
              Settled Payments
            </span>
            <span className="text-3xl font-extrabold text-emerald-600 dark:text-emerald-400">{metrics.paidClients}</span>
            <span className="text-[9px] text-text-muted block mt-0.5 font-bold">
              {metrics.collectionPercentage}% Collection Rate
            </span>
          </div>
          <div className="p-2.5 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-xl group-hover:scale-110 transition-transform">
            <CheckCircle2 className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-bg-card border border-border-main rounded-2xl p-5 flex items-center justify-between hover:border-gold-500/30 transition-all shadow-md group">
          <div>
            <span className="block text-[10px] font-bold text-text-secondary uppercase tracking-wider mb-1">
              Pending Ledgers
            </span>
            <span className="text-3xl font-extrabold text-rose-600 dark:text-rose-400">{metrics.unpaidClients}</span>
            <span className="text-[9px] text-text-muted block mt-0.5 font-bold">Requires attention</span>
          </div>
          <div className="p-2.5 bg-rose-500/10 text-rose-600 dark:text-rose-400 rounded-xl group-hover:scale-110 transition-transform">
            <AlertCircle className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Bento Dashboard Sub-cards: Recent Clients & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Recent Clients Card */}
        <div className="lg:col-span-2 bg-bg-card border border-border-main rounded-2xl p-6 shadow-xl">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-text-secondary">
              Recent Activity
            </h3>
            <button 
              onClick={() => setActiveTab('clients')}
              className="text-gold-500 hover:text-gold-600 dark:text-gold-400 dark:hover:text-gold-300 text-xs font-bold cursor-pointer"
            >
              View All Clients →
            </button>
          </div>

          <div className="divide-y divide-border-main/55">
            {clients.slice(0, 3).map(client => (
              <div key={client.id} className="py-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-bg-card-hover border border-border-main/50 flex items-center justify-center font-bold text-xs text-gold-500 dark:text-gold-400">
                    {client.name.charAt(0)}
                  </div>
                  <div>
                    <span className="text-xs font-bold text-text-primary block">{client.name}</span>
                    <span className="text-[10px] text-text-muted block">
                      {client.costumes.length} costume(s) ordered
                    </span>
                  </div>
                </div>

                <span className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                  client.paymentStatus === 'Paid'
                    ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-600 dark:text-emerald-400'
                    : 'bg-rose-500/10 border-rose-500/20 text-rose-600 dark:text-rose-400'
                }`}>
                  {client.paymentStatus}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Helper Panel */}
        <div className="bg-bg-card border border-border-main rounded-2xl p-6 flex flex-col justify-between shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-gold-600/5 rounded-full blur-[30px]" />
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-gold-500 dark:text-gold-400 flex items-center gap-1 mb-2">
              <Sparkles className="w-4 h-4" /> Quick Overview
            </h3>
            <p className="text-xs text-text-secondary leading-relaxed">
              Use the left-hand navigation sidebar to seamlessly glide through your operations. Search, filter, and manage your clients database.
            </p>
          </div>
          <div className="pt-4 border-t border-border-main mt-4">
            <button
              onClick={() => setActiveTab('clients')}
              className="w-full text-center bg-bg-card-hover hover:bg-border-main/20 text-text-primary py-2 rounded-xl text-xs font-bold border border-border-main hover:border-border-main/70 transition-all block cursor-pointer"
            >
              Directory Search
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}

export default Overview;
