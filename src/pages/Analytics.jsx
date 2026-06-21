import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts'
import { emailActivity, replyRateData, tagBreakdown } from '../data/mockData'

const PIE_COLORS = ['#123F63', '#1a5480', '#6b8fa8', '#a8c4d8', '#d0e2ef']

export default function Analytics() {
  return (
    <div className="p-6 space-y-4">
      <div className="grid grid-cols-2 gap-4">
        {/* Reply rate trend */}
        <div className="bg-white rounded-xl border border-gray-100 p-5">
          <p className="text-sm font-semibold text-gray-700 mb-1">Reply Rate Trend</p>
          <p className="text-xs text-gray-400 mb-4">Monthly rolling average</p>
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={replyRateData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="week" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} unit="%" />
              <Tooltip
                formatter={(v) => [`${v}%`, 'Reply Rate']}
                contentStyle={{ borderRadius: 8, border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.08)', fontSize: 12 }}
              />
              <Line type="monotone" dataKey="rate" stroke="#123F63" strokeWidth={2.5} dot={{ fill: '#123F63', r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Outreach by tag */}
        <div className="bg-white rounded-xl border border-gray-100 p-5">
          <p className="text-sm font-semibold text-gray-700 mb-1">Outreach by Category</p>
          <p className="text-xs text-gray-400 mb-4">Distribution of drafted emails</p>
          <div className="flex items-center gap-4">
            <ResponsiveContainer width={140} height={140}>
              <PieChart>
                <Pie data={tagBreakdown} dataKey="value" cx="50%" cy="50%" innerRadius={40} outerRadius={65} paddingAngle={3}>
                  {tagBreakdown.map((_, i) => (
                    <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2">
              {tagBreakdown.map((t, i) => (
                <div key={t.name} className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-sm shrink-0" style={{ background: PIE_COLORS[i] }} />
                  <span className="text-xs text-gray-600">{t.name}</span>
                  <span className="text-xs font-semibold text-gray-800 ml-auto">{t.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Weekly volume */}
      <div className="bg-white rounded-xl border border-gray-100 p-5">
        <p className="text-sm font-semibold text-gray-700 mb-1">Weekly Volume</p>
        <p className="text-xs text-gray-400 mb-4">Emails parsed vs sent per day</p>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={emailActivity} barGap={6}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
            <Tooltip
              contentStyle={{ borderRadius: 8, border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.08)', fontSize: 12 }}
              cursor={{ fill: '#f5f7fa' }}
            />
            <Legend wrapperStyle={{ fontSize: 12 }} />
            <Bar dataKey="parsed" name="Parsed" fill="#e8f0f7" radius={[4, 4, 0, 0]} />
            <Bar dataKey="sent" name="Sent" fill="#123F63" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
