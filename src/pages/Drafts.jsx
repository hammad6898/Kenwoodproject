import { useState } from 'react'
import { Send, Trash2, Eye, CheckSquare, Square, ChevronDown, ChevronUp } from 'lucide-react'
import { drafts as initialDrafts } from '../data/mockData'

const tagColors = {
  Partnership: 'bg-purple-50 text-purple-600',
  Grants: 'bg-blue-50 text-blue-600',
  Donors: 'bg-green-50 text-green-600',
  Volunteers: 'bg-orange-50 text-orange-600',
  Government: 'bg-gray-100 text-gray-600',
}

export default function Drafts() {
  const [drafts, setDrafts] = useState(initialDrafts)
  const [selected, setSelected] = useState([])
  const [expanded, setExpanded] = useState(null)

  const pending = drafts.filter(d => d.status === 'pending')
  const sent = drafts.filter(d => d.status === 'sent')

  const toggleSelect = (id) =>
    setSelected(s => s.includes(id) ? s.filter(x => x !== id) : [...s, id])

  const selectAll = () =>
    setSelected(selected.length === pending.length ? [] : pending.map(d => d.id))

  const sendDraft = (id) =>
    setDrafts(ds => ds.map(d => d.id === id ? { ...d, status: 'sent' } : d))

  const sendSelected = () => {
    setDrafts(ds => ds.map(d => selected.includes(d.id) ? { ...d, status: 'sent' } : d))
    setSelected([])
  }

  const discard = (id) =>
    setDrafts(ds => ds.filter(d => d.id !== id))

  return (
    <div className="p-6 space-y-4">
      {/* Bulk toolbar */}
      {pending.length > 0 && (
        <div className="bg-white rounded-xl border border-gray-100 px-5 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={selectAll} className="text-gray-400 hover:text-brand transition-colors">
              {selected.length === pending.length ? <CheckSquare size={18} className="text-brand" /> : <Square size={18} />}
            </button>
            <span className="text-sm text-gray-500">
              {selected.length > 0 ? `${selected.length} selected` : `${pending.length} pending drafts`}
            </span>
          </div>
          {selected.length > 0 && (
            <button
              onClick={sendSelected}
              className="flex items-center gap-1.5 bg-brand text-white text-sm font-medium px-4 py-1.5 rounded-lg hover:bg-brand-light transition-colors"
            >
              <Send size={13} />
              Send {selected.length} drafts
            </button>
          )}
        </div>
      )}

      {/* Pending drafts */}
      <div className="space-y-2">
        {pending.map(draft => (
          <div
            key={draft.id}
            className={`bg-white rounded-xl border transition-colors ${selected.includes(draft.id) ? 'border-brand/30 bg-brand-lighter/30' : 'border-gray-100'}`}
          >
            <div className="px-5 py-4 flex items-center gap-4">
              <button onClick={() => toggleSelect(draft.id)} className="text-gray-300 hover:text-brand transition-colors shrink-0">
                {selected.includes(draft.id) ? <CheckSquare size={17} className="text-brand" /> : <Square size={17} />}
              </button>

              <div className="w-9 h-9 rounded-full bg-brand flex items-center justify-center text-white text-sm font-semibold shrink-0">
                {draft.name.charAt(0)}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-semibold text-gray-800">{draft.name}</p>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${tagColors[draft.tag]}`}>{draft.tag}</span>
                </div>
                <p className="text-xs text-gray-500 mt-0.5">{draft.subject}</p>
                <p className="text-xs text-gray-400 truncate mt-0.5">{draft.preview}</p>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <span className="text-xs text-gray-400 mr-2">Last contact: {draft.lastContact}</span>
                <button
                  onClick={() => setExpanded(expanded === draft.id ? null : draft.id)}
                  className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:bg-gray-50 hover:text-brand transition-colors"
                >
                  {expanded === draft.id ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                </button>
                <button
                  onClick={() => discard(draft.id)}
                  className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-300 hover:bg-red-50 hover:text-red-400 transition-colors"
                >
                  <Trash2 size={14} />
                </button>
                <button
                  onClick={() => sendDraft(draft.id)}
                  className="flex items-center gap-1.5 bg-brand text-white text-xs font-medium px-3 py-1.5 rounded-lg hover:bg-brand-light transition-colors"
                >
                  <Send size={12} />
                  Send
                </button>
              </div>
            </div>

            {expanded === draft.id && (
              <div className="px-5 pb-4 border-t border-gray-50 mt-0">
                <div className="mt-3 bg-gray-50 rounded-lg p-4">
                  <p className="text-xs font-medium text-gray-400 mb-2">To: {draft.to}</p>
                  <pre className="text-sm text-gray-700 font-sans whitespace-pre-wrap leading-relaxed">{draft.body}</pre>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Sent section */}
      {sent.length > 0 && (
        <div>
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">Sent</p>
          <div className="space-y-2">
            {sent.map(draft => (
              <div key={draft.id} className="bg-white rounded-xl border border-gray-100 px-5 py-4 flex items-center gap-4 opacity-60">
                <div className="w-9 h-9 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 text-sm font-semibold shrink-0">
                  {draft.name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-600">{draft.name}</p>
                  <p className="text-xs text-gray-400 truncate">{draft.subject}</p>
                </div>
                <span className="text-xs text-green-500 font-medium">Sent</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {pending.length === 0 && (
        <div className="text-center py-16">
          <div className="w-14 h-14 rounded-full bg-brand-lighter flex items-center justify-center mx-auto mb-3">
            <Send size={20} className="text-brand" />
          </div>
          <p className="text-sm font-medium text-gray-700">All caught up!</p>
          <p className="text-xs text-gray-400 mt-1">No pending drafts. The agent will check again soon.</p>
        </div>
      )}
    </div>
  )
}
