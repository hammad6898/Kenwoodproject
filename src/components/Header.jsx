import { RefreshCw, Bell } from 'lucide-react'

const titles = {
  overview: 'Overview',
  drafts: 'Email Drafts',
  inbox: 'Inbox',
  analytics: 'Analytics',
}

export default function Header({ page }) {
  return (
    <header className="h-14 bg-white border-b border-gray-100 flex items-center justify-between px-6 shrink-0">
      <h1 className="text-base font-semibold text-gray-800">{titles[page]}</h1>
      <div className="flex items-center gap-2">
        <button className="flex items-center gap-1.5 text-xs font-medium text-brand border border-brand/20 bg-brand-lighter hover:bg-brand hover:text-white px-3 py-1.5 rounded-lg transition-colors">
          <RefreshCw size={13} />
          Run Agent
        </button>
        <button className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:bg-gray-50 hover:text-brand transition-colors">
          <Bell size={16} />
        </button>
        <div className="w-8 h-8 rounded-full bg-brand flex items-center justify-center text-white text-xs font-semibold">
          K
        </div>
      </div>
    </header>
  )
}
