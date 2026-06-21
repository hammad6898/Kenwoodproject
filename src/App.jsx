import { useState } from 'react'
import './index.css'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import Overview from './pages/Overview'
import Drafts from './pages/Drafts'
import Inbox from './pages/Inbox'
import Analytics from './pages/Analytics'

export default function App() {
  const [page, setPage] = useState('overview')

  const pages = {
    overview: <Overview onNavigate={setPage} />,
    drafts: <Drafts />,
    inbox: <Inbox />,
    analytics: <Analytics />,
  }

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50 font-sans">
      <Sidebar active={page} onChange={setPage} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header page={page} />
        <main className="flex-1 overflow-y-auto">
          {pages[page]}
        </main>
      </div>
    </div>
  )
}
