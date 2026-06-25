import { Trash2 } from 'lucide-react';

function DeleteConfirmModal({
  setIsDeleteConfirmOpen,
  setClientToDelete,
  clientToDelete,
  handleDeleteClient
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-bg-app/80 backdrop-blur-sm">
      <div className="w-full max-w-sm bg-bg-card border border-border-main rounded-2xl shadow-2xl p-5 relative z-10 animate-in fade-in zoom-in-95 duration-200">
        
        <div className="text-center">
          <div className="inline-flex p-3 bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20 rounded-2xl mb-3.5">
            <Trash2 className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-text-primary">
            Delete Client Record?
          </h3>
          <p className="text-text-secondary text-xs mt-1.5 leading-relaxed px-2">
            Are you sure you want to delete the record for <strong className="text-text-primary">{clientToDelete?.name}</strong>? This action is permanent and cannot be undone.
          </p>
        </div>

        <div className="flex gap-3 mt-6 border-t border-border-main pt-4">
          <button
            type="button"
            onClick={() => {
              setIsDeleteConfirmOpen(false);
              setClientToDelete(null);
            }}
            className="flex-1 py-2 rounded-xl border border-border-main text-text-secondary hover:text-text-primary text-xs font-semibold transition-all cursor-pointer"
          >
            Keep Record
          </button>
          <button
            type="button"
            onClick={handleDeleteClient}
            className="flex-1 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-zinc-100 text-xs font-bold transition-all shadow-md shadow-rose-600/10 cursor-pointer"
          >
            Delete Now
          </button>
        </div>

      </div>
    </div>
  );
}

export default DeleteConfirmModal;
