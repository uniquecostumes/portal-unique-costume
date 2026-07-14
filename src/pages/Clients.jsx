import { useState } from 'react';
import { Plus, Search, CheckCircle2, AlertCircle, Phone, Mail, Shirt, Edit3, Trash2, Download, Eye, X, ChevronLeft, ChevronRight } from 'lucide-react';

function Clients({
  filteredClients,
  searchQuery,
  setSearchQuery,
  paymentFilter,
  setPaymentFilter,
  openAddModal,
  openEditModal,
  confirmDeleteClient,
  openInvoiceModal
}) {
  const [viewedClient, setViewedClient] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 20;

  // Reset page when search or filter changes
  const [prevSearchQuery, setPrevSearchQuery] = useState(searchQuery);
  const [prevPaymentFilter, setPrevPaymentFilter] = useState(paymentFilter);

  if (searchQuery !== prevSearchQuery || paymentFilter !== prevPaymentFilter) {
    setCurrentPage(1);
    setPrevSearchQuery(searchQuery);
    setPrevPaymentFilter(paymentFilter);
  }

  const totalClients = filteredClients.length;
  const totalPages = Math.ceil(totalClients / pageSize);

  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = Math.min(startIndex + pageSize, totalClients);
  const paginatedClients = filteredClients.slice(startIndex, endIndex);

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Header Info */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-text-primary">
            Clients Directory
          </h2>
          <p className="text-text-muted text-xs mt-1">
            Fuzzy filter customer files, rent costumes, and customize records.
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

      {/* Filters Section (Adaptive Theme Minimal) */}
      <div className="bg-bg-card border border-border-main rounded-2xl p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xl">
        
        {/* Search */}
        <div className="relative flex-1 max-w-lg">
          <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
            <Search className="w-4.5 h-4.5 text-text-muted" />
          </span>
          <input
            type="text"
            placeholder="Search by client name, mobile, email or costume..."
            className="w-full bg-bg-input border border-border-main focus:border-gold-500 focus:ring-1 focus:ring-gold-500/30 rounded-xl py-2.5 pl-11 pr-4 text-xs text-text-primary placeholder-text-muted/60 outline-none transition-all"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-text-muted hover:text-text-secondary text-xs font-semibold cursor-pointer"
            >
              Clear
            </button>
          )}
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 self-start md:self-auto bg-bg-input border border-border-main p-1 rounded-xl">
          {['All', 'Paid', 'Not paid'].map((filter) => (
            <button
              key={filter}
              onClick={() => setPaymentFilter(filter)}
              className={`px-4 py-1.5 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                paymentFilter === filter
                  ? 'bg-gold-500 text-black shadow-md shadow-gold-500/10'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              {filter === 'Not paid' ? 'Not Paid' : filter}
            </button>
          ))}
        </div>

      </div>

      {/* Clients Table */}
      {filteredClients.length > 0 ? (
        <div className="overflow-x-auto bg-bg-card border border-border-main rounded-2xl shadow-xl">
          <table className="w-full text-left border-collapse min-w-[900px]">
            <thead>
              <tr className="border-b border-border-main bg-bg-input text-text-muted text-[10px] uppercase tracking-wider font-bold">
                <th className="py-4 px-6 text-center w-16 whitespace-nowrap">Sno</th>
                <th className="py-4 px-6 w-28 whitespace-nowrap">Bill no</th>
                <th className="py-4 px-6 whitespace-nowrap">Name</th>
                <th className="py-4 px-6 w-36 whitespace-nowrap">Phone</th>
                <th className="py-4 px-6 w-48 whitespace-nowrap">Email</th>
                <th className="py-4 px-6 text-right w-28 whitespace-nowrap">Rent Amt</th>
                <th className="py-4 px-6 text-right w-28 whitespace-nowrap">Deposit Amt</th>
                <th className="py-4 px-6 text-right w-28 whitespace-nowrap">Total Amt</th>
                <th className="py-4 px-6 text-center w-40 whitespace-nowrap">Invoice ( Download )</th>
                <th className="py-4 px-6 text-center w-44 whitespace-nowrap">Action (View , Edit , Del)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-main text-xs text-text-secondary">
              {paginatedClients.map((client, index) => {
                const totalAmt = (client.rentAmount || 0) + (client.depositAmount || 0);
                const Sno = startIndex + index + 1;
                return (
                  <tr key={client.id} className="hover:bg-bg-card-hover transition-colors">
                    <td className="py-3 px-6 text-center font-mono font-medium text-text-muted">{Sno}</td>
                    <td className="py-3 px-6 font-mono font-bold text-text-primary">{client.billNo}</td>
                    <td className="py-3 px-6 font-bold text-text-primary">{client.name}</td>
                    <td className="py-3 px-6 font-mono">{client.mobile}</td>
                    <td className="py-3 px-6 truncate max-w-[180px]" title={client.email}>{client.email}</td>
                    <td className="py-3 px-6 text-right font-mono font-semibold">₹ {(client.rentAmount || 0).toLocaleString('en-IN')}</td>
                    <td className="py-3 px-6 text-right font-mono font-semibold">₹ {(client.depositAmount || 0).toLocaleString('en-IN')}</td>
                    <td className="py-3 px-6 text-right font-mono font-extrabold text-gold-600 dark:text-gold-400">₹ {totalAmt.toLocaleString('en-IN')}</td>
                    <td className="py-3 px-6 text-center">
                      <button
                        onClick={() => openInvoiceModal(client)}
                        className="inline-flex items-center justify-center p-2 rounded-lg text-text-muted hover:text-cyan-500 hover:bg-cyan-500/10 transition-colors cursor-pointer"
                        title="Download Invoice"
                      >
                        <Download className="w-4.5 h-4.5" />
                      </button>
                    </td>
                    <td className="py-3 px-6 text-center">
                      <div className="flex items-center justify-center gap-1.5">
                        <button
                          onClick={() => setViewedClient(client)}
                          className="p-2 rounded-lg text-text-muted hover:text-emerald-500 hover:bg-emerald-500/10 transition-colors cursor-pointer"
                          title="View Details"
                        >
                          <Eye className="w-4.5 h-4.5" />
                        </button>
                        <button
                          onClick={() => openEditModal(client)}
                          className="p-2 rounded-lg text-text-muted hover:text-gold-500 hover:bg-gold-500/10 transition-colors cursor-pointer"
                          title="Edit Record"
                        >
                          <Edit3 className="w-4.5 h-4.5" />
                        </button>
                        <button
                          onClick={() => confirmDeleteClient(client)}
                          className="p-2 rounded-lg text-text-muted hover:text-rose-500 hover:bg-rose-500/10 transition-colors cursor-pointer"
                          title="Delete Record"
                        >
                          <Trash2 className="w-4.5 h-4.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex flex-col sm:flex-row items-center justify-between border-t border-border-main bg-bg-card px-6 py-4 gap-4 select-none">
              <div className="text-xs text-text-muted">
                Showing <span className="font-semibold text-text-primary">{startIndex + 1}</span> to{' '}
                <span className="font-semibold text-text-primary">{endIndex}</span> of{' '}
                <span className="font-semibold text-text-primary">{totalClients}</span> clients
              </div>
              <div className="flex items-center gap-1">
                {/* Previous Page Button */}
                <button
                  onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                  disabled={currentPage === 1}
                  className={`p-2 rounded-xl border border-border-main transition-all cursor-pointer ${
                    currentPage === 1
                      ? 'opacity-40 cursor-not-allowed text-text-muted'
                      : 'text-text-secondary hover:text-text-primary hover:bg-bg-card-hover'
                  }`}
                  title="Previous Page"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                {/* Page Number Buttons */}
                {Array.from({ length: totalPages }).map((_, idx) => {
                  const pageNum = idx + 1;
                  return (
                    <button
                      key={pageNum}
                      onClick={() => setCurrentPage(pageNum)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        currentPage === pageNum
                          ? 'bg-gold-500 text-black shadow-md shadow-gold-500/10'
                          : 'text-text-secondary hover:text-text-primary hover:bg-bg-card-hover border border-border-main'
                      }`}
                    >
                      {pageNum}
                    </button>
                  );
                })}

                {/* Next Page Button */}
                <button
                  onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                  disabled={currentPage === totalPages}
                  className={`p-2 rounded-xl border border-border-main transition-all cursor-pointer ${
                    currentPage === totalPages
                      ? 'opacity-40 cursor-not-allowed text-text-muted'
                      : 'text-text-secondary hover:text-text-primary hover:bg-bg-card-hover'
                  }`}
                  title="Next Page"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="text-center py-16 bg-bg-card/20 border border-border-main rounded-2xl shadow-xl">
          <Shirt className="w-12 h-12 text-text-muted mx-auto mb-3" />
          <h3 className="text-lg font-bold text-text-secondary">No client records located</h3>
          <p className="text-text-muted text-xs max-w-md mx-auto mt-1 px-4">
            Modify your filters, clear your search query, or register a new customer above.
          </p>
          <button
            onClick={openAddModal}
            className="mt-5 inline-flex items-center gap-2 bg-bg-card border border-border-main hover:border-gold-500 text-gold-500 hover:text-gold-650 dark:text-gold-400 dark:hover:text-gold-300 font-bold px-4 py-2.5 rounded-xl transition-all text-xs cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            Add First Client
          </button>
        </div>
      )}

      {/* View Client Details Modal */}
      {viewedClient && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-bg-card border border-border-main rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl animate-in fade-in duration-200">
            {/* Header */}
            <div className="flex justify-between items-center px-6 py-4 border-b border-border-main bg-bg-input">
              <div>
                <h3 className="text-base font-bold text-text-primary">Customer Details</h3>
                <span className="text-[10px] text-text-muted font-bold uppercase tracking-wider">Bill No: {viewedClient.billNo}</span>
              </div>
              <button 
                onClick={() => setViewedClient(null)}
                className="p-1.5 rounded-lg hover:bg-bg-card-hover text-text-muted hover:text-text-primary transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
              {/* Name & Contact Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-[9px] font-bold text-text-muted uppercase tracking-wider mb-0.5">Name</div>
                  <div className="text-sm font-bold text-text-primary">{viewedClient.name}</div>
                </div>
                <div>
                  <div className="text-[9px] font-bold text-text-muted uppercase tracking-wider mb-0.5">Payment Status</div>
                  <span className={`inline-flex items-center gap-1 text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${
                    viewedClient.paymentStatus === 'Paid'
                      ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-600 dark:text-emerald-400'
                      : 'bg-rose-500/10 border-rose-500/20 text-rose-600 dark:text-rose-400'
                  }`}>
                    {viewedClient.paymentStatus}
                  </span>
                </div>
                <div>
                  <div className="text-[9px] font-bold text-text-muted uppercase tracking-wider mb-0.5">Phone</div>
                  <div className="text-xs font-semibold text-text-secondary font-mono">{viewedClient.mobile}</div>
                </div>
                <div>
                  <div className="text-[9px] font-bold text-text-muted uppercase tracking-wider mb-0.5">Email</div>
                  <div className="text-xs font-semibold text-text-secondary truncate">{viewedClient.email}</div>
                </div>
                <div>
                  <div className="text-[9px] font-bold text-text-muted uppercase tracking-wider mb-0.5">No. of Rental Days</div>
                  <div className="text-xs font-semibold text-text-secondary">{viewedClient.rentDays || 1}</div>
                </div>
              </div>

              {/* Leased Costumes */}
              <div className="border-t border-border-main pt-4">
                <h4 className="text-[10px] font-bold uppercase tracking-wider text-text-muted mb-3 flex items-center gap-1.5">
                  <Shirt className="w-4 h-4 text-gold-500 animate-pulse" /> Leased Costumes ({viewedClient.costumes.length})
                </h4>
                <div className="space-y-2">
                  {viewedClient.costumes.map((costume, idx) => (
                    <div 
                      key={idx}
                      className="flex items-center justify-between text-xs bg-bg-input border border-border-main rounded-xl py-2.5 px-4 text-text-secondary"
                    >
                      <span className="font-semibold">{costume.name}</span>
                      <div className="flex items-center gap-2">
                        {costume.rentAmount > 0 && (
                          <span className="text-[10px] font-mono text-text-muted">
                            ₹{costume.rentAmount} each
                          </span>
                        )}
                        <span className="bg-bg-card border border-border-main font-mono px-2 py-0.5 rounded text-[10px] font-bold text-text-primary">
                          Qty: {costume.quantity}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Financial Info */}
              <div className="border-t border-border-main pt-4 grid grid-cols-3 gap-4 text-center">
                <div className="bg-bg-input p-3 rounded-xl border border-border-main">
                  <div className="text-[8px] font-bold text-text-muted uppercase tracking-wider mb-1">Rent</div>
                  <div className="text-xs font-bold font-mono text-text-primary">₹ {viewedClient.rentAmount.toLocaleString('en-IN')}</div>
                </div>
                <div className="bg-bg-input p-3 rounded-xl border border-border-main">
                  <div className="text-[8px] font-bold text-text-muted uppercase tracking-wider mb-1">Deposit</div>
                  <div className="text-xs font-bold font-mono text-text-primary">₹ {viewedClient.depositAmount.toLocaleString('en-IN')}</div>
                </div>
                <div className="bg-bg-input p-3 rounded-xl border border-border-main">
                  <div className="text-[8px] font-bold text-gold-500 uppercase tracking-wider mb-1">Total</div>
                  <div className="text-xs font-extrabold font-mono text-gold-600 dark:text-gold-400">₹ {((viewedClient.rentAmount || 0) + (viewedClient.depositAmount || 0)).toLocaleString('en-IN')}</div>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="flex justify-end gap-2 px-6 py-4 border-t border-border-main bg-bg-input">
              <button
                onClick={() => {
                  openInvoiceModal(viewedClient);
                  setViewedClient(null);
                }}
                className="flex items-center gap-1.5 bg-cyan-500 hover:bg-cyan-600 text-white font-bold px-4 py-2 rounded-xl text-xs transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4" />
                Invoice
              </button>
              <button
                onClick={() => setViewedClient(null)}
                className="bg-bg-card hover:bg-bg-card-hover border border-border-main text-text-primary font-bold px-4 py-2 rounded-xl text-xs transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default Clients;
