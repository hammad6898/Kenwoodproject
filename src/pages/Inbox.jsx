import { Clock, Zap } from 'lucide-react'

const inbox = [
  { id: 1, from: 'james.miller@ngo.org', name: 'James Miller', subject: 'Community Garden Initiative', time: '2h ago', daysAgo: 0, status: 'processing' },
  { id: 2, from: 'priya.sharma@edu.org', name: 'Priya Sharma', subject: 'After School Program Inquiry', time: '5h ago', daysAgo: 0, status: 'processing' },
  { id: 3, from: 'tom.baker@business.com', name: 'Tom Baker', subject: 'Corporate Sponsorship Interest', time: '1d ago', daysAgo: 1, status: 'queued' },
  { id: 4, from: 'nina.ross@health.org', name: 'Nina Ross', subject: 'Health Fair Collaboration', time: '1d ago', daysAgo: 1, status: 'queued' },
  { id: 5, from: 'carlos.vega@media.net', name: 'Carlos Vega', subject: 'Press Coverage Request', time: '2d ago', daysAgo: 2, status: 'draft_ready' },
  { id: 6, from: 'emma.stone@arts.org', name: 'Emma Stone', subject: 'Arts Program Partnership', time: '3d ago', daysAgo: 3, status: 'draft_ready' },
]

const statusLabel = {
  processing: { label: 'Processing', cls: 'bg-blue-50 text-blue-500' },
  queued: { label: 'Queued', cls: 'bg-gray-100 text-gray-500' },
  draft_ready: { label: 'Draft Ready', cls: 'bg-green-50 text-green-500' },
}

export default function Inbox() {
  return (
    <div className="p-6 space-y-4">
      <div className="bg-brand-lighter border border-brand/10 rounded-xl px-5 py-3 flex items-center gap-3">
        <Zap size={14} className="text-brand shrink-0" />
        <p className="text-xs text-brand">
          The agent monitors <span className="font-semibold">Outreach / Follow-up</span> folder. Threads with no reply for &gt;2 days are automatically drafted.
        </p>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 divide-y divide-gray-50">
        {inbox.map(email => {
          const s = statusLabel[email.status]
          return (
            <div key={email.id} className="px-5 py-4 flex items-center gap-4">
              <div className="w-9 h-9 rounded-full bg-brand-lighter flex items-center justify-center text-brand text-sm font-semibold shrink-0">
                {email.name.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-gray-800">{email.name}</p>
                <p className="text-xs text-gray-500 truncate">{email.subject}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <div className="flex items-center gap-1 text-xs text-gray-400">
                  <Clock size={11} />
                  {email.time}
                </div>
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${s.cls}`}>{s.label}</span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
