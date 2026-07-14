import { Shirt, X, AlertCircle, Plus, Trash2, CheckCircle2 } from 'lucide-react';

function ClientModal({
  setIsModalOpen,
  formClientId,
  formName,
  setFormName,
  formMobile,
  setFormMobile,
  formEmail,
  setFormEmail,
  formCostumes,
  setFormCostumes,
  formPaymentStatus,
  setFormPaymentStatus,
  formRentAmount,
  setFormRentAmount,
  formDepositAmount,
  setFormDepositAmount,
  formRentDays,
  setFormRentDays,
  formError,
  handleSaveClient,
  handleAddCostumeField,
  handleRemoveCostumeField,
  handleCostumeChange,
  onOpenCostumes
}) {
  const rentVal = formRentAmount === '' ? 0 : Number(formRentAmount);
  const depositVal = formDepositAmount === '' ? 0 : Number(formDepositAmount);
  const totalVal = rentVal + depositVal;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-bg-app/80 backdrop-blur-sm overflow-y-auto">
      <div className="w-full max-w-xl bg-bg-card border border-border-main rounded-2xl shadow-2xl p-6 relative z-10 animate-in fade-in zoom-in-95 duration-200 my-8">
        
        {/* Close */}
        <button
          type="button"
          onClick={() => setIsModalOpen(false)}
          className="absolute top-4 right-4 p-1.5 rounded-xl bg-bg-input border border-border-main text-text-secondary hover:text-text-primary hover:border-border-main/85 transition-all cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Title */}
        <div className="mb-6">
          <h3 className="text-xl font-bold text-text-primary flex items-center gap-2">
            <Shirt className="w-5 h-5 text-gold-500 dark:text-gold-400" />
            {formClientId ? 'Edit Client Record' : 'Register New Client'}
          </h3>
          <p className="text-text-muted text-xs mt-1">
            {formClientId ? 'Update active details and rental list.' : 'Enter customer details and assign costumes below.'}
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSaveClient} className="space-y-5">
          
          {formError && (
            <div className="p-3 bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400 rounded-xl text-xs flex items-center gap-2">
              <AlertCircle className="w-4.5 h-4.5 shrink-0" />
              <span>{formError}</span>
            </div>
          )}

          {/* Grid 1: Basic Info */}
          <div className="space-y-4">
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-text-secondary mb-1.5">
                Customer Name *
              </label>
              <input
                type="text"
                required
                placeholder="Enter full name"
                className="w-full bg-bg-input border border-border-main focus:border-gold-500 focus:ring-1 focus:ring-gold-500/30 rounded-xl py-2.5 px-4 text-xs text-text-primary outline-none transition-all"
                value={formName}
                onChange={(e) => setFormName(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-text-secondary mb-1.5">
                  Mobile Number *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="+91 XXXXX XXXXX"
                  className="w-full bg-bg-input border border-border-main focus:border-gold-500 focus:ring-1 focus:ring-gold-500/30 rounded-xl py-2.5 px-4 text-xs text-text-primary outline-none transition-all font-mono"
                  value={formMobile}
                  onChange={(e) => setFormMobile(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-text-secondary mb-1.5">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  placeholder="customer@domain.com"
                  className="w-full bg-bg-input border border-border-main focus:border-gold-500 focus:ring-1 focus:ring-gold-500/30 rounded-xl py-2.5 px-4 text-xs text-text-primary outline-none transition-all"
                  value={formEmail}
                  onChange={(e) => setFormEmail(e.target.value)}
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-text-secondary mb-1.5">
                No of days for rent *
              </label>
              <input
                type="number"
                min="1"
                required
                placeholder="1"
                className="w-full bg-bg-input border border-border-main focus:border-gold-500 focus:ring-1 focus:ring-gold-500/30 rounded-xl py-2.5 px-4 text-xs text-text-primary outline-none transition-all font-mono"
                value={formRentDays}
                onChange={(e) => setFormRentDays(e.target.value === '' ? '' : Math.max(1, parseInt(e.target.value) || 1))}
              />
            </div>
          </div>

          {/* Assigned Costumes Summary Display */}
          <div className="border-t border-border-main pt-5">
            <div className="flex justify-between items-center mb-3">
              <label className="block text-[10px] font-bold uppercase tracking-wider text-text-secondary">
                Assigned Costumes *
              </label>
              <button
                type="button"
                onClick={onOpenCostumes}
                className="flex items-center gap-1 text-[10px] font-bold text-gold-500 dark:text-gold-400 hover:text-gold-600 dark:hover:text-gold-300 bg-gold-500/10 border border-gold-500/20 px-2.5 py-1.5 rounded-lg transition-all cursor-pointer hover:scale-[1.02] active:scale-[0.98]"
              >
                <Plus className="w-3.5 h-3.5" />
                {formCostumes.length > 0 && formCostumes.some(c => c.name.trim()) ? 'Edit Costumes' : 'Add Costumes'}
              </button>
            </div>

            <div className="bg-bg-input/40 border border-border-main rounded-xl p-3">
              {formCostumes.length === 0 || (formCostumes.length === 1 && !formCostumes[0].name.trim()) ? (
                <div className="text-center py-2 text-xs text-text-muted">
                  No costumes assigned yet. Click "Add Costumes" to assign.
                </div>
              ) : (
                <div className="flex flex-wrap gap-2 max-h-[120px] overflow-y-auto pr-1">
                  {formCostumes.filter(c => c.name.trim()).map((costume, idx) => (
                    <div key={idx} className="flex items-center gap-1.5 bg-bg-card border border-border-main rounded-lg px-2.5 py-1 text-xs text-text-secondary">
                      <span className="font-semibold text-text-primary">{costume.name}</span>
                      <span className="bg-bg-input border border-border-main font-mono px-1.5 py-0.5 rounded text-[10px] font-bold text-gold-500">
                        × {costume.quantity} {costume.rentAmount > 0 ? `(₹${costume.rentAmount})` : ''}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Financial Summary Fields */}
          <div className="border-t border-border-main pt-5">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-text-secondary mb-1.5">
                  Rent Amount (₹)
                </label>
                <input
                  type="number"
                  min="0"
                  placeholder="0"
                  className="w-full bg-bg-input border border-border-main focus:border-gold-500 focus:ring-1 focus:ring-gold-500/30 rounded-xl py-2.5 px-4 text-xs text-text-primary outline-none transition-all font-mono"
                  value={formRentAmount}
                  onChange={(e) => setFormRentAmount(e.target.value === '' ? '' : Math.max(0, parseFloat(e.target.value) || 0))}
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-text-secondary mb-1.5">
                  Deposit Amount (₹)
                </label>
                <input
                  type="number"
                  min="0"
                  placeholder="0"
                  className="w-full bg-bg-input border border-border-main focus:border-gold-500 focus:ring-1 focus:ring-gold-500/30 rounded-xl py-2.5 px-4 text-xs text-text-primary outline-none transition-all font-mono"
                  value={formDepositAmount}
                  onChange={(e) => setFormDepositAmount(e.target.value === '' ? '' : Math.max(0, parseFloat(e.target.value) || 0))}
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-text-secondary mb-1.5">
                  Total (Rent + Deposit)
                </label>
                <div className="w-full bg-bg-card-hover border border-border-main rounded-xl py-2.5 px-4 text-xs text-gold-500 dark:text-gold-400 font-extrabold font-mono select-none">
                  ₹ {totalVal.toLocaleString('en-IN')}
                </div>
              </div>
            </div>
          </div>

          {/* Payment Status Segmented Selector */}
          <div className="border-t border-border-main pt-5">
            <label className="block text-[10px] font-bold uppercase tracking-wider text-text-secondary mb-2">
              Payment Status *
            </label>
            <div className="grid grid-cols-2 gap-4">
              {/* Paid */}
              <label className={`flex items-center justify-center gap-2 p-3 rounded-xl border text-xs font-bold cursor-pointer transition-all ${
                formPaymentStatus === 'Paid'
                  ? 'bg-emerald-550/10 border-emerald-500 text-emerald-600 dark:text-emerald-400 ring-1 ring-emerald-500/20 shadow-md shadow-emerald-500/5'
                  : 'bg-bg-input border-border-main text-text-muted hover:text-text-secondary hover:border-border-main/80'
              }`}>
                <input
                  type="radio"
                  name="paymentStatus"
                  className="hidden"
                  value="Paid"
                  checked={formPaymentStatus === 'Paid'}
                  onChange={() => setFormPaymentStatus('Paid')}
                />
                <CheckCircle2 className="w-4.5 h-4.5" />
                Paid
              </label>

              {/* Not Paid */}
              <label className={`flex items-center justify-center gap-2 p-3 rounded-xl border text-xs font-bold cursor-pointer transition-all ${
                formPaymentStatus === 'Not paid'
                  ? 'bg-rose-550/10 border-rose-500 text-rose-600 dark:text-rose-400 ring-1 ring-rose-500/20 shadow-md shadow-rose-500/5'
                  : 'bg-bg-input border-border-main text-text-muted hover:text-text-secondary hover:border-border-main/80'
              }`}>
                <input
                  type="radio"
                  name="paymentStatus"
                  className="hidden"
                  value="Not paid"
                  checked={formPaymentStatus === 'Not paid'}
                  onChange={() => setFormPaymentStatus('Not paid')}
                />
                <AlertCircle className="w-4.5 h-4.5" />
                Not Paid
              </label>
            </div>
          </div>

          {/* Modal Actions */}
          <div className="border-t border-border-main pt-5 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="px-4 py-2.5 rounded-xl border border-border-main text-text-secondary hover:text-text-primary hover:bg-bg-card-hover text-xs font-semibold transition-all cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-gradient-to-r from-gold-600 to-gold-500 hover:from-gold-500 hover:to-gold-400 text-black px-5 py-2.5 rounded-xl text-xs font-bold transition-all shadow-md shadow-gold-500/10 cursor-pointer"
            >
              {formClientId ? 'Update Client' : 'Register Client'}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}

export default ClientModal;
