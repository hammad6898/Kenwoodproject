import { TrendingUp, TrendingDown, Mail, Clock, Send, BarChart } from 'lucide-react'
import { stats, emailActivity, drafts } from '../data/mockData'
import { BarChart as ReBarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'

const icons = [Mail, Clock, Send, BarChart]

export default function Overview({ onNavigate }) {
  const pending = drafts.filter(d => d.status === 'pending')

  return (
    <div className="p-6 space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-4 gap-4">
        {stats.map((s, i) => {
          const Icon = icons[i]
          return (
            <div key={s.label} className="bg-white rounded-xl border border-gray-100 p-5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs font-medium text-gray-400 uppercase tracking-wide">{s.label}</p>
                  <p className="text-3xl font-bold text-gray-800 mt-1">{s.value}</p>
                </div>
                <div className="w-9 h-9 rounded-lg bg-brand-lighter flex items-center justify-center">
                  <Icon size={16} className="text-brand" />
                </div>
              </div>
              <div className={`flex items-center gap-1 mt-3 text-xs font-medium ${s.up ? 'text-green-500' : 'text-amber-500'}`}>
                {s.up ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                {s.change}
              </div>
            </div>
          )
        })}
      </div>

      <div className="grid grid-cols-3 gap-4">
        {/* Email activity chart */}
        <div className="col-span-2 bg-white rounded-xl border border-gray-100 p-5">
          <p className="text-sm font-semibold text-gray-700 mb-4">Email Activity — This Week</p>
          <ResponsiveContainer width="100%" height={200}>
            <ReBarChart data={emailActivity} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ borderRadius: 8, border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.08)', fontSize: 12 }}
                cursor={{ fill: '#f5f7fa' }}
              />
              <Bar dataKey="parsed" name="Parsed" fill="#e8f0f7" radius={[4, 4, 0, 0]} />
              <Bar dataKey="sent" name="Sent" fill="#123F63" radius={[4, 4, 0, 0]} />
            </ReBarChart>
          </ResponsiveContainer>
        </div>

        {/* Pending drafts quick view */}
        <div className="bg-white rounded-xl border border-gray-100 p-5">
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm font-semibold text-gray-700">Pending Drafts</p>
            <button
              onClick={() => onNavigate('drafts')}
              className="text-xs text-brand font-medium hover:underline"
            >
              View all
            </button>
          </div>
          <div className="space-y-3">
            {pending.slice(0, 4).map(d => (
              <div key={d.id} className="flex items-start gap-3">
                <div className="w-7 h-7 rounded-full bg-brand-lighter flex items-center justify-center text-brand text-xs font-semibold shrink-0">
                  {d.name.charAt(0)}
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-gray-700 truncate">{d.name}</p>
                  <p className="text-xs text-gray-400 truncate">{d.lastContact}</p>
                </div>
                <span className="ml-auto text-xs bg-brand-lighter text-brand px-2 py-0.5 rounded-full shrink-0">{d.tag}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
