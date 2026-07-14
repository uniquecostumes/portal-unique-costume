import { useState, useEffect } from 'react';
import { Shirt, Plus, Trash2, X, AlertCircle } from 'lucide-react';

function CostumeSelectionModal({ isOpen, onClose, initialCostumes, onSave }) {
  const [tempCostumes, setTempCostumes] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setTempCostumes(
        initialCostumes && initialCostumes.length > 0
          ? initialCostumes.map(c => ({ ...c }))
          : [{ name: '', quantity: 1, rentAmount: 0 }]
      );
      setError('');
    }
  }, [isOpen, initialCostumes]);

  if (!isOpen) return null;

  const handleAddRow = () => {
    setTempCostumes([...tempCostumes, { name: '', quantity: 1, rentAmount: 0 }]);
  };

  const handleRemoveRow = (index) => {
    if (tempCostumes.length === 1) {
      setError('At least one costume is required.');
      return;
    }
    setTempCostumes(tempCostumes.filter((_, idx) => idx !== index));
    setError('');
  };

  const handleChange = (index, field, value) => {
    setTempCostumes(
      tempCostumes.map((item, idx) => {
        if (idx === index) {
          return {
            ...item,
            [field]: field === 'quantity' 
              ? Math.max(1, parseInt(value) || 1) 
              : field === 'rentAmount' 
              ? Math.max(0, parseFloat(value) || 0) 
              : value,
          };
        }
        return item;
      })
    );
  };

  const handleSave = () => {
    // Validate
    const invalid = tempCostumes.some(c => !c.name.trim());
    if (invalid) {
      setError('Please fill in all costume names.');
      return;
    }
    onSave(tempCostumes.map(c => ({ name: c.name.trim(), quantity: c.quantity, rentAmount: c.rentAmount || 0 })));
    onClose();
  };

  return (
    <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-bg-app/80 backdrop-blur-sm overflow-y-auto">
      <div className="w-full max-w-lg bg-bg-card border border-border-main rounded-2xl shadow-2xl p-6 relative z-10 animate-in fade-in zoom-in-95 duration-200 my-8">
        
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-xl bg-bg-input border border-border-main text-text-secondary hover:text-text-primary hover:border-border-main/85 transition-all cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Title */}
        <div className="mb-5">
          <h3 className="text-lg font-bold text-text-primary flex items-center gap-2">
            <Shirt className="w-5 h-5 text-gold-500" />
            Assign Costumes
          </h3>
          <p className="text-text-muted text-xs mt-1">
            Add costumes and select their rental quantities.
          </p>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="mb-4 p-3 bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400 rounded-xl text-xs flex items-center gap-2">
            <AlertCircle className="w-4.5 h-4.5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Costume Rows */}
        <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1 mb-5">
          {tempCostumes.map((costume, idx) => (
            <div key={idx} className="flex gap-2.5 items-center bg-bg-input/60 p-2.5 rounded-xl border border-border-main">
              {/* Name */}
              <div className="flex-1">
                <input
                  type="text"
                  required
                  placeholder="Costume Name (e.g. Dark Cape)"
                  className="w-full bg-bg-input border border-border-main focus:border-gold-500 focus:ring-1 focus:ring-gold-500/30 rounded-lg py-2 px-3 text-xs text-text-primary outline-none transition-all"
                  value={costume.name}
                  onChange={(e) => handleChange(idx, 'name', e.target.value)}
                />
              </div>

              {/* Quantity */}
              <div className="w-20">
                <input
                  type="number"
                  min="1"
                  required
                  placeholder="Qty"
                  className="w-full bg-bg-input border border-border-main focus:border-gold-500 focus:ring-1 focus:ring-gold-500/30 rounded-lg py-2 px-2.5 text-xs text-text-primary outline-none transition-all text-center font-mono"
                  value={costume.quantity}
                  onChange={(e) => handleChange(idx, 'quantity', e.target.value)}
                />
              </div>

              {/* Rent Price */}
              <div className="w-24">
                <input
                  type="number"
                  min="0"
                  required
                  placeholder="Price (₹)"
                  className="w-full bg-bg-input border border-border-main focus:border-gold-500 focus:ring-1 focus:ring-gold-500/30 rounded-lg py-2 px-2 text-xs text-text-primary outline-none transition-all text-center font-mono"
                  value={costume.rentAmount || ''}
                  onChange={(e) => handleChange(idx, 'rentAmount', e.target.value)}
                />
              </div>

              {/* Remove */}
              <button
                type="button"
                onClick={() => handleRemoveRow(idx)}
                className="p-2 bg-bg-card border border-border-main text-text-muted hover:text-rose-500 hover:border-rose-500/20 rounded-lg transition-all cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        {/* Add Row Button & Actions */}
        <div className="flex justify-between items-center border-t border-border-main pt-4">
          <button
            type="button"
            onClick={handleAddRow}
            className="flex items-center gap-1 text-[11px] font-bold text-gold-500 dark:text-gold-400 hover:text-gold-600 dark:hover:text-gold-300 bg-gold-500/10 border border-gold-500/20 px-3 py-2 rounded-xl transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Add Costume Row
          </button>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-border-main text-text-secondary hover:text-text-primary hover:bg-bg-card-hover text-xs font-semibold transition-all cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="bg-gradient-to-r from-gold-600 to-gold-500 hover:from-gold-500 hover:to-gold-400 text-black px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-md shadow-gold-500/10 cursor-pointer"
            >
              Save Costumes
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}

export default CostumeSelectionModal;
