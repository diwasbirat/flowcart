import {
  MoreVertical,
  CheckCircle2,
  Clock,
  XCircle,
} from "lucide-react";
import { mockRecentOrders } from "@/src/data/mockData";
export default function RecentOrder() {
  return (
    <div className="bg-white border border-slate-150 rounded-[20px] shadow-xs p-6 overflow-hidden" >
      <div className="flex items-center justify-between mb-5.5">
        <div>
          <h3 className="text-sm font-bold text-slate-900 font-headings mb-0.5">
            Recent Orders
          </h3>
          <p className="text-[10px] text-slate-400 font-sans">
            Real-time listing of customer curations in processing.
          </p>
        </div>
      </div>

      {/* Table Container  */}
      <div className="w-full overflow-x-auto">
        <table className="w-full text-left text-xs min-w-xl border-collapse select-none">
          <thead>
            <tr className="border-b border-slate-100 text-slate-400 font-bold uppercase tracking-wider text-[9px]">
              <th className="py-3 px-2">Order ID</th>
              <th className="py-3 px-2">Customer</th>
              <th className="py-3 px-2">Date</th>
              <th className="py-3 px-2">Total Amount</th>
              <th className="py-3 px-2">Logistics Status</th>
              <th className="py-3 px-2 text-right">Action</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-50 font-medium text-slate-700">
            {mockRecentOrders.map((ord) => (
              <tr
                key={ord.id}
                className="hover:bg-slate-50/50 transition-colors"
              >
                {/* Order ID */}
                <td className="py-3.5 px-2 font-mono font-bold text-slate-900">
                  {ord.id}
                </td>

                {/* Customer Initials avatar + name */}
                <td className="py-3.5 px-2">
                  <div className="flex items-center space-x-2.5">
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-[9px] font-bold tracking-wider ${ord.customerAvatarBg}`}
                    >
                      {ord.customerInitials}
                    </div>
                    <span className="text-slate-800 font-bold font-headings text-xs leading-none">
                      {ord.customerName}
                    </span>
                  </div>
                </td>

                {/* Date */}
                <td className="py-3.5 px-2 font-sans text-slate-400 hover:text-slate-950 font-semibold text-[11px]">
                  {ord.date}
                </td>

                {/* Total amount */}
                <td className="py-3.5 px-2 font-mono font-bold text-slate-900">
                  Rs.{ord.total.toFixed(2)}
                </td>

                {/* Status */}
                <td className="py-3.5 px-2">
                  {ord.status === "Delivered" ? (
                    <span className="inline-flex items-center space-x-1 py-1 px-2.5 bg-teal-50 border border-teal-100 rounded-full text-[9px] font-bold text-teal-600 uppercase tracking-wider">
                      <CheckCircle2 size={9} />
                      <span>Delivered</span>
                    </span>
                  ) : ord.status === "Processing" ? (
                    <span className="inline-flex items-center space-x-1 py-1 px-2.5 bg-amber-50 border border-amber-100 rounded-full text-[9px] font-bold text-amber-600 uppercase tracking-wider">
                      <Clock size={9} />
                      <span>Processing</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center space-x-1 py-1 px-2.5 bg-rose-50 border border-rose-100 rounded-full text-[9px] font-bold text-rose-600 uppercase tracking-wider">
                      <XCircle size={9} />
                      <span>Canceled</span>
                    </span>
                  )}
                </td>

                {/* Menu action */}
                <td className="py-3.5 px-2 text-right">
                  <button
                    onClick={() => alert(`Reviewing data for ${ord.id}...`)}
                    className="p-1 px-1.5 text-slate-400 hover:text-slate-700 bg-slate-50 hover:bg-slate-100 rounded-md cursor-pointer transition-colors"
                    title="Review customer ledger details"
                  >
                    <MoreVertical size={13} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
