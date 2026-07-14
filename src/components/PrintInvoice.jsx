import React from 'react';

function PrintInvoice({ client }) {
  if (!client) return null;

  // Format date
  const formattedDate = new Date(client.createdAt).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  });

  return (
    <div
      id="invoice-print-area"
      className="bg-white text-slate-900 p-0 font-sans w-full"
    >
      <table className="w-full border-none border-collapse">
        {/* Repeatable Header Group */}
        <thead className="print:table-header-group">
          <tr>
            <td colSpan={5} className="border-none p-0 pb-2 align-top">
              {/* Header section with Logo & Store Info */}
              <div className="flex flex-col sm:flex-row items-center sm:items-start justify-between gap-4 border-b-2 border-gold-500/40 pb-2 mb-2">
                <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
                  <h1 className="text-xl font-extrabold tracking-tight text-slate-900">
                    UNIQUE COSTUMES
                  </h1>
                  <p className="text-[9px] font-bold tracking-widest text-gold-600 uppercase mt-0.5">
                    COSTUMES & PROPS FOR RENT AND SALE
                  </p>
                  <div className="text-[9px] text-slate-500 mt-1 leading-relaxed max-w-xs">
                    Door No. 7, 664, 47th Street, 9th Sector, K.K. Nagar, Chennai-600078
                  </div>
                  <div className="text-[9px] font-semibold text-slate-700 mt-0.5 font-mono">
                    +91 98848 88151
                  </div>
                </div>

                <div className="shrink-0">
                  <img
                    src="/unique-costumes-logo-light.png"
                    alt="Unique Costumes Logo"
                    className="h-16 w-auto object-contain"
                    onError={(e) => {
                      // Fallback to text logo representation if image fails to load
                      e.target.style.display = 'none';
                    }}
                  />
                </div>
              </div>

              {/* Bill Details & Customer Information Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-1 text-xs border-b border-slate-100 pb-2">
                {/* Invoice Info */}
                <div className="space-y-1">
                  <div className="text-[8px] font-bold text-slate-400 uppercase tracking-wider">Invoice Details</div>
                  <div className="flex items-center gap-1.5 text-[11px]">
                    <span className="text-slate-500">Bill No:</span>
                    <span className="font-bold font-mono text-slate-900 bg-slate-100 px-2 py-0.5 rounded">{client.billNo}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px]">
                    <span className="text-slate-500">Date:</span>
                    <span className="font-semibold text-slate-800">{formattedDate}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px]">
                    <span className="text-slate-500">No. of days for rent:</span>
                    <span className="font-semibold text-slate-800">{client.rentDays || 1}</span>
                  </div>
                </div>

                {/* Customer Info */}
                <div className="space-y-1">
                  <div className="text-[8px] font-bold text-slate-400 uppercase tracking-wider">Billed To</div>
                  <div className="font-bold text-slate-900 text-xs">{client.name}</div>
                  <div className="font-semibold text-slate-600 font-mono text-[11px]">{client.mobile}</div>
                  <div className="text-slate-500 truncate text-[11px]">{client.email}</div>
                </div>
              </div>
            </td>
          </tr>

          {/* Table Headers */}
          <tr className="border-b border-slate-300 text-slate-500 font-bold text-xs text-left">
            <th className="py-1.5 w-16 text-center">S.No</th>
            <th className="py-1.5">Name of Item</th>
            <th className="py-1.5 w-24 text-right">Rent Price</th>
            <th className="py-1.5 w-20 text-center">Qty</th>
            <th className="py-1.5 w-24 text-right pr-4">Total</th>
          </tr>
        </thead>

        {/* Scrollable/Overflowable Body Content */}
        <tbody className="divide-y divide-slate-100 text-slate-700 text-xs">
          {client.costumes && client.costumes.map((item, idx) => (
            <tr key={idx} className="hover:bg-slate-50/50">
              <td className="py-1.5 text-center font-mono font-medium">{idx + 1}</td>
              <td className="py-1.5 font-semibold text-slate-800">{item.name}</td>
              <td className="py-1.5 text-right font-mono text-slate-700">₹ {(item.rentAmount || 0).toLocaleString('en-IN')}</td>
              <td className="py-1.5 text-center font-mono font-bold text-slate-900">{item.quantity}</td>
              <td className="py-1.5 text-right font-mono font-bold text-slate-900 pr-4">₹ {((item.rentAmount || 0) * item.quantity).toLocaleString('en-IN')}</td>
            </tr>
          ))}
          {(!client.costumes || client.costumes.length === 0) && (
            <tr>
              <td colSpan="5" className="py-4 text-center text-slate-400 italic">
                No leased items recorded.
              </td>
            </tr>
          )}

          {/* Financial Summary rows inside the same tbody */}
          <tr className="border-t border-slate-200">
            <td colSpan={4} className="py-1.5 text-right text-slate-500 font-medium pr-6">Total Rent Amount:</td>
            <td className="py-1.5 text-right font-semibold font-mono text-slate-900 pr-4">₹ {(client.rentAmount || 0).toLocaleString('en-IN')}</td>
          </tr>
          <tr>
            <td colSpan={4} className="py-1.5 text-right text-slate-500 font-medium pr-6">Total Deposit Amount:</td>
            <td className="py-1.5 text-right font-semibold font-mono text-slate-900 pr-4">₹ {(client.depositAmount || 0).toLocaleString('en-IN')}</td>
          </tr>
          <tr className="border-t border-slate-200 font-bold">
            <td colSpan={4} className="py-1.5 text-right text-slate-900 pr-6">Total:</td>
            <td className="py-1.5 text-right font-mono text-gold-600 text-xs pr-4">₹ {((client.rentAmount || 0) + (client.depositAmount || 0)).toLocaleString('en-IN')}</td>
          </tr>
        </tbody>
      </table>

      {/* Footer Notes, Signatures, and Social Links (in natural page flow) */}
      <div className="mt-8 pt-4 border-t-2 border-slate-200">
        {/* Footer Rules Section */}
        <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 text-[9px] leading-relaxed text-slate-500 space-y-1">
          <ul className="list-disc pl-3.5 space-y-0.5">
            <li>Costume/prop must be returned in the same condition as received. Late return will be charged extra per day.</li>
            <li>Damaged or missing items will be charged at replacement cost.</li>
            <li>Deposit will be refunded after inspection.</li>
            <li>No refund for cancellations after delivery.</li>
            <li>Keep this bill for deposit refund.</li>
          </ul>
          <div className="text-center font-bold text-gold-600 uppercase tracking-widest text-[8px] pt-1">
            return with memories !
          </div>
        </div>

        {/* Signatures & Brand Footer */}
        <div className="mt-8 flex flex-col gap-6">
          {/* Signatures */}
          <div className="flex justify-between items-end text-xs">
            <div className="flex flex-col items-center w-36 pt-10">
              <div className="w-full border-t border-dashed border-slate-400 mb-1"></div>
              <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">Customer Signature</span>
            </div>

            <div className="flex flex-col items-center w-36 pt-10">
              <div className="w-full border-t border-dashed border-slate-400 mb-1"></div>
              <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">Authorised Signature</span>
            </div>
          </div>

          {/* Brand thank you & social */}
          <div className="text-center space-y-1.5 border-t border-slate-100 pt-3">
            <div className="text-[10.5px] font-extrabold text-slate-800 tracking-wide">
              Thank you for choosing us
            </div>
            <div className="flex items-center justify-center gap-2.5 text-[8.5px] text-slate-400 font-bold uppercase tracking-wider">
              <span>Follow us on</span>
              <div className="flex items-center gap-2">
                {/* Instagram SVG */}
                <svg className="w-3.5 h-3.5 fill-none stroke-current text-pink-600 shrink-0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
                {/* Facebook SVG */}
                <svg className="w-3.5 h-3.5 fill-current text-blue-600 shrink-0" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
                {/* Twitter/X SVG */}
                <svg className="w-3.5 h-3.5 fill-current text-sky-500 shrink-0" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </div>
              <span className="text-slate-650 font-semibold font-mono text-[9px] lowercase">unique costumes</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PrintInvoice;
