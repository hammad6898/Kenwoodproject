import { LayoutDashboard, Mail, BarChart2, Inbox, Settings, Bot } from 'lucide-react'

const nav = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'drafts', label: 'Drafts', icon: Mail, badge: 18 },
  { id: 'inbox', label: 'Inbox', icon: Inbox },
  { id: 'analytics', label: 'Analytics', icon: BarChart2 },
]

export default function Sidebar({ active, onChange }) {
  return (
    <aside className="w-60 shrink-0 bg-white border-r border-gray-100 flex flex-col min-h-screen">
      <div className="px-6 py-5 border-b border-gray-100">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-brand flex items-center justify-center">
            <Bot size={16} className="text-white" />
          </div>
          <div>
            <p className="text-sm font-semibold text-brand leading-tight">Kenwood</p>
            <p className="text-xs text-gray-400 leading-tight">Outreach Agent</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-0.5">
        {nav.map(({ id, label, icon: Icon, badge }) => (
          <button
            key={id}
            onClick={() => onChange(id)}
            className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
              active === id
                ? 'bg-brand text-white'
                : 'text-gray-500 hover:bg-gray-50 hover:text-brand'
            }`}
          >
            <span className="flex items-center gap-2.5">
              <Icon size={16} />
              {label}
            </span>
            {badge && (
              <span className={`text-xs px-1.5 py-0.5 rounded-full font-semibold ${
                active === id ? 'bg-white/20 text-white' : 'bg-brand-lighter text-brand'
              }`}>
                {badge}
              </span>
            )}
          </button>
        ))}
      </nav>

      <div className="px-3 py-4 border-t border-gray-100">
        <button className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium text-gray-400 hover:bg-gray-50 hover:text-brand transition-colors">
          <Settings size={16} />
          Settings
        </button>
        <div className="mt-3 mx-1 px-3 py-3 rounded-lg bg-brand-lighter">
          <p className="text-xs font-semibold text-brand">Agent Status</p>
          <div className="flex items-center gap-1.5 mt-1">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <p className="text-xs text-brand-muted">Running — checks every 6h</p>
          </div>
        </div>
      </div>
    </aside>
  )
}
