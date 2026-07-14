import { useState, useMemo } from 'react';
import { Search, Calendar, ShieldAlert, Phone, Mail, Shirt, Edit3, Trash2, Download, Eye, X, ChevronLeft, ChevronRight, Clock, Award } from 'lucide-react';

function History({
  clients,
  openEditModal,
  confirmDeleteClient,
  openInvoiceModal
}) {
  const [viewedClient, setViewedClient] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [timeFilter, setTimeFilter] = useState('365'); // '7', '30', '365'
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 15;

  // Filter clients based on search and last N days
  const filteredHistory = useMemo(() => {
    const now = new Date();
    const filterDays = parseInt(timeFilter);
    const cutoffDate = new Date();
    cutoffDate.setDate(now.getDate() - filterDays);

    return clients.filter(client => {
      const createdAtDate = new Date(client.createdAt);
      const isWithinTime = createdAtDate >= cutoffDate && createdAtDate <= now;

      const matchesSearch = 
        client.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        client.mobile.includes(searchQuery) ||
        client.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        client.billNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
        client.costumes.some(costume => costume.name.toLowerCase().includes(searchQuery.toLowerCase()));

      return isWithinTime && matchesSearch;
    });
  }, [clients, searchQuery, timeFilter]);

  // Statistics calculation for the filtered history
  const stats = useMemo(() => {
    const totalCount = filteredHistory.length;
    const totalRent = filteredHistory.reduce((sum, c) => sum + (c.rentAmount || 0), 0);
    const totalDeposit = filteredHistory.reduce((sum, c) => sum + (c.depositAmount || 0), 0);
    const totalCostumes = filteredHistory.reduce((sum, c) => {
      return sum + c.costumes.reduce((total, costume) => total + costume.quantity, 0);
    }, 0);
    const averageRent = totalCount > 0 ? Math.round(totalRent / totalCount) : 0;

    return {
      totalCount,
      totalRent,
      totalDeposit,
      totalCostumes,
      averageRent
    };
  }, [filteredHistory]);

  const totalPages = Math.ceil(filteredHistory.length / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = Math.min(startIndex + pageSize, filteredHistory.length);
  const paginatedClients = filteredHistory.slice(startIndex, endIndex);

  // Helper to calculate days remaining before 365-day cleanup
  const getDaysRemaining = (createdAtStr) => {
    const created = new Date(createdAtStr);
    const now = new Date();
    const diffTime = now.getTime() - created.getTime();
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    return Math.max(0, 365 - diffDays);
  };

  // Helper to format date
  const formatDate = (dateStr) => {
    try {
      const d = new Date(dateStr);
      return d.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      });
    } catch (_) {
      return dateStr;
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Header Info */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-text-primary flex items-center gap-2">
            <Clock className="w-7 h-7 text-gold-500 animate-spin-slow" />
            Client History
          </h2>
          <p className="text-text-muted text-xs mt-1">
            Displaying clients added in the last 365 days. Records are cleaned up automatically after 365 days.
          </p>
        </div>
      </div>

      {/* Stats Cards Bento Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-bg-card border border-border-main p-5 rounded-2xl flex flex-col justify-between shadow-lg relative overflow-hidden group">
          <div className="flex justify-between items-start">
            <span className="text-[10px] font-bold text-text-secondary uppercase tracking-widest">Added Clients</span>
            <span className="p-2 bg-gold-500/10 text-gold-500 rounded-xl"><Award className="w-4 h-4" /></span>
          </div>
          <div className="mt-4">
            <h3 className="text-2xl font-extrabold text-text-primary">{stats.totalCount}</h3>
            <p className="text-[10px] text-text-muted mt-1">Added in selected range</p>
          </div>
        </div>

        <div className="bg-bg-card border border-border-main p-5 rounded-2xl flex flex-col justify-between shadow-lg relative overflow-hidden group">
          <div className="flex justify-between items-start">
            <span className="text-[10px] font-bold text-text-secondary uppercase tracking-widest">Rent Revenue</span>
            <span className="p-2 bg-emerald-500/10 text-emerald-500 rounded-xl"><Award className="w-4 h-4" /></span>
          </div>
          <div className="mt-4">
            <h3 className="text-2xl font-extrabold text-text-primary">₹ {stats.totalRent.toLocaleString('en-IN')}</h3>
            <p className="text-[10px] text-text-muted mt-1">Excludes deposits</p>
          </div>
        </div>

        <div className="bg-bg-card border border-border-main p-5 rounded-2xl flex flex-col justify-between shadow-lg relative overflow-hidden group">
          <div className="flex justify-between items-start">
            <span className="text-[10px] font-bold text-text-secondary uppercase tracking-widest">Costumes Leased</span>
            <span className="p-2 bg-cyan-500/10 text-cyan-500 rounded-xl"><Shirt className="w-4 h-4" /></span>
          </div>
          <div className="mt-4">
            <h3 className="text-2xl font-extrabold text-text-primary">{stats.totalCostumes}</h3>
            <p className="text-[10px] text-text-muted mt-1">Total quantity ordered</p>
          </div>
        </div>

        <div className="bg-bg-card border border-border-main p-5 rounded-2xl flex flex-col justify-between shadow-lg relative overflow-hidden group">
          <div className="flex justify-between items-start">
            <span className="text-[10px] font-bold text-text-secondary uppercase tracking-widest">Avg Rent Value</span>
            <span className="p-2 bg-rose-500/10 text-rose-500 rounded-xl"><Award className="w-4 h-4" /></span>
          </div>
          <div className="mt-4">
            <h3 className="text-2xl font-extrabold text-text-primary">₹ {stats.averageRent.toLocaleString('en-IN')}</h3>
            <p className="text-[10px] text-text-muted mt-1">Per costume agreement</p>
          </div>
        </div>
      </div>

      {/* Filters Section */}
      <div className="bg-bg-card border border-border-main rounded-2xl p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xl">
        {/* Search */}
        <div className="relative flex-1 max-w-lg">
          <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
            <Search className="w-4.5 h-4.5 text-text-muted" />
          </span>
          <input
            type="text"
            placeholder="Search history by name, mobile, email or costume..."
            className="w-full bg-bg-input border border-border-main focus:border-gold-500 focus:ring-1 focus:ring-gold-500/30 rounded-xl py-2.5 pl-11 pr-4 text-xs text-text-primary placeholder-text-muted/60 outline-none transition-all"
            value={searchQuery}
            onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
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

        {/* Time filters */}
        <div className="flex items-center gap-1.5 self-start md:self-auto bg-bg-input border border-border-main p-1 rounded-xl">
          {[
            { label: 'Last 7 Days', value: '7' },
            { label: 'Last 30 Days', value: '30' },
            { label: 'Last 365 Days', value: '365' },
          ].map((item) => (
            <button
              key={item.value}
              onClick={() => { setTimeFilter(item.value); setCurrentPage(1); }}
              className={`px-4 py-1.5 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                timeFilter === item.value
                  ? 'bg-gold-500 text-black shadow-md shadow-gold-500/10'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* History Table */}
      {filteredHistory.length > 0 ? (
        <div className="overflow-x-auto bg-bg-card border border-border-main rounded-2xl shadow-xl">
          <table className="w-full text-left border-collapse min-w-[900px]">
            <thead>
              <tr className="border-b border-border-main bg-bg-input text-text-muted text-[10px] uppercase tracking-wider font-bold">
                <th className="py-4 px-6 text-center w-16 whitespace-nowrap">Sno</th>
                <th className="py-4 px-6 w-28 whitespace-nowrap">Bill no</th>
                <th className="py-4 px-6 whitespace-nowrap">Name</th>
                <th className="py-4 px-6 w-36 whitespace-nowrap">Date Added</th>
                <th className="py-4 px-6 w-36 whitespace-nowrap text-center">Remaining Days</th>
                <th className="py-4 px-6 text-right w-28 whitespace-nowrap">Rent Amt</th>
                <th className="py-4 px-6 text-right w-28 whitespace-nowrap">Deposit Amt</th>
                <th className="py-4 px-6 text-right w-28 whitespace-nowrap">Total Amt</th>
                <th className="py-4 px-6 text-center w-36 whitespace-nowrap">Invoice</th>
                <th className="py-4 px-6 text-center w-40 whitespace-nowrap">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-main text-xs text-text-secondary">
              {paginatedClients.map((client, index) => {
                const totalAmt = (client.rentAmount || 0) + (client.depositAmount || 0);
                const Sno = startIndex + index + 1;
                const daysLeft = getDaysRemaining(client.createdAt);
                
                return (
                  <tr key={client.id} className="hover:bg-bg-card-hover transition-colors">
                    <td className="py-3 px-6 text-center font-mono font-medium text-text-muted">{Sno}</td>
                    <td className="py-3 px-6 font-mono font-bold text-text-primary">{client.billNo}</td>
                    <td className="py-3 px-6 font-bold text-text-primary">
                      <div>
                        <div>{client.name}</div>
                        <div className="text-[10px] text-text-muted font-normal mt-0.5">{client.mobile}</div>
                      </div>
                    </td>
                    <td className="py-3 px-6 font-mono">{formatDate(client.createdAt)}</td>
                    <td className="py-3 px-6 text-center">
                      <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border text-[10px] font-bold ${
                        daysLeft > 60
                          ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-500'
                          : daysLeft > 30
                          ? 'bg-gold-500/10 border-gold-500/20 text-gold-400'
                          : 'bg-rose-500/10 border-rose-500/20 text-rose-450 animate-pulse'
                      }`}>
                        {daysLeft <= 10 && <ShieldAlert className="w-3.5 h-3.5 shrink-0" />}
                        {daysLeft} days left
                      </span>
                    </td>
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
                <span className="font-semibold text-text-primary">{filteredHistory.length}</span> records
              </div>
              <div className="flex items-center gap-1">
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
          <Calendar className="w-12 h-12 text-text-muted mx-auto mb-3" />
          <h3 className="text-lg font-bold text-text-secondary">No history found</h3>
          <p className="text-text-muted text-xs max-w-md mx-auto mt-1 px-4">
            No customer agreements were added within the last {timeFilter} days matching your criteria.
          </p>
        </div>
      )}

      {/* View Client Details Modal */}
      {viewedClient && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-bg-card border border-border-main rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl animate-in fade-in duration-200">
            <div className="flex justify-between items-center px-6 py-4 border-b border-border-main bg-bg-input">
              <div>
                <h3 className="text-base font-bold text-text-primary">History Record Details</h3>
                <span className="text-[10px] text-text-muted font-bold uppercase tracking-wider">Bill No: {viewedClient.billNo}</span>
              </div>
              <button 
                onClick={() => setViewedClient(null)}
                className="p-1.5 rounded-lg hover:bg-bg-card-hover text-text-muted hover:text-text-primary transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-[9px] font-bold text-text-muted uppercase tracking-wider mb-0.5">Name</div>
                  <div className="text-sm font-bold text-text-primary">{viewedClient.name}</div>
                </div>
                <div>
                  <div className="text-[9px] font-bold text-text-muted uppercase tracking-wider mb-0.5">Auto-Cleanup Status</div>
                  <span className={`inline-flex items-center gap-1 text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${
                    getDaysRemaining(viewedClient.createdAt) > 30
                      ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-600 dark:text-emerald-400'
                      : 'bg-rose-500/10 border-rose-500/20 text-rose-600 dark:text-rose-455'
                  }`}>
                    {getDaysRemaining(viewedClient.createdAt)} days remaining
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

              <div className="border-t border-border-main pt-4">
                <h4 className="text-[10px] font-bold uppercase tracking-wider text-text-muted mb-3 flex items-center gap-1.5">
                  <Shirt className="w-4 h-4 text-gold-500" /> Leased Costumes ({viewedClient.costumes.length})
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

export default History;
