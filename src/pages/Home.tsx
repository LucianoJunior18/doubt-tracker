import { useState, useMemo } from 'react'
import { useAuth } from '../hooks/useAuth'
import { useDoubts } from '../hooks/useDoubts'
import { DoubtCard } from '../components/DoubtCard'
import { DoubtForm } from '../components/DoubtForm'
import type { CreateDoubtData } from '../types/doubt'
import { BookOpen, LogOut, Moon, Sun, BookMarked, PlusCircle, Menu, X } from 'lucide-react'

type Filter = 'all' | 'pending' | 'resolved'

export function Home() {
  const { user, logout } = useAuth()
  const { doubts, loading, error, addDoubt, toggleResolved, saveAnswer, removeDoubt } = useDoubts(user?.id ?? '')
  const [darkMode, setDarkMode] = useState(false)
  const [filter, setFilter] = useState<Filter>('all')
  const [showForm, setShowForm] = useState(true)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null)

  const subjectCount = useMemo(() => {
    const map: Record<string, number> = {}
    doubts.forEach(d => {
      if (!d.resolved) {
        map[d.subject] = (map[d.subject] || 0) + 1
      }
    })
    return map
  }, [doubts])

  const filtered = useMemo(() => {
    return doubts.filter(d => {
      if (selectedSubject && d.subject !== selectedSubject) return false
      if (filter === 'pending') return !d.resolved
      if (filter === 'resolved') return d.resolved
      return true
    })
  }, [doubts, filter, selectedSubject])

  function handleAddDoubt(data: Omit<CreateDoubtData, 'userId'>) {
    addDoubt({ ...data, userId: user?.id ?? '' })
    setShowForm(false)
  }

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="flex h-screen overflow-hidden bg-gray-100 dark:bg-gray-950 transition-colors duration-300">

        {sidebarOpen && (
          <div className="fixed inset-0 bg-black/40 z-20 md:hidden" onClick={() => setSidebarOpen(false)} />
        )}

        {/* Sidebar */}
        <aside className={`
          fixed md:relative z-30 top-0 left-0 h-full md:h-screen
          w-56 shrink-0 bg-white dark:bg-gray-900
          border-r border-gray-200 dark:border-gray-700
          flex flex-col justify-between py-6 px-3
          transition-transform duration-300
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        `}>
          <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between px-3">
              <div className="flex items-center gap-2">
                <div className="bg-blue-600 text-white w-8 h-8 rounded-lg flex items-center justify-center">
                  <BookOpen size={16} />
                </div>
                <span className="text-sm font-bold text-gray-900 dark:text-white">Doubt-Tracker</span>
              </div>
              <button onClick={() => setSidebarOpen(false)} className="md:hidden text-gray-400 cursor-pointer">
                <X size={18} />
              </button>
            </div>

            <nav className="flex flex-col gap-1">
              <button
                onClick={() => { setShowForm(true); setSelectedSubject(null); setSidebarOpen(false) }}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium cursor-pointer transition-colors ${
                  showForm
                    ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
                    : 'text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                }`}
              >
                <PlusCircle size={16} />
                Nova Dúvida
              </button>
              <button
                onClick={() => { setShowForm(false); setSelectedSubject(null); setSidebarOpen(false) }}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium cursor-pointer transition-colors ${
                  !showForm && !selectedSubject
                    ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
                    : 'text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                }`}
              >
                <BookMarked size={16} />
                Minhas Dúvidas
              </button>
            </nav>

            {/* Contador por matéria */}
            {Object.keys(subjectCount).length > 0 && (
              <div>
                <p className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider px-3 mb-2">
                  Por matéria
                </p>
                <div className="flex flex-col gap-1">
                  {Object.entries(subjectCount).map(([subject, count]) => (
                    <button
                      key={subject}
                      onClick={() => {
                        setSelectedSubject(subject === selectedSubject ? null : subject)
                        setShowForm(false)
                        setSidebarOpen(false)
                      }}
                      className={`flex items-center justify-between px-3 py-2 rounded-xl text-sm cursor-pointer transition-colors ${
                        selectedSubject === subject
                          ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
                          : 'text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                      }`}
                    >
                      <span className="truncate">{subject}</span>
                      <span className="ml-2 text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-1.5 py-0.5 rounded-full shrink-0">
                        {count}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-col gap-2 px-1">
            <div className="px-3 py-2">
              <p className="text-xs font-medium text-gray-700 dark:text-gray-300 truncate">{user?.email}</p>
              <p className="text-xs text-gray-400">{doubts.length} dúvidas</p>
            </div>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer transition-colors"
            >
              {darkMode ? <Sun size={16} className="text-yellow-400" /> : <Moon size={16} />}
              {darkMode ? 'Modo claro' : 'Modo escuro'}
            </button>
            <button
              onClick={logout}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-500 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 cursor-pointer transition-colors"
            >
              <LogOut size={16} />
              Sair
            </button>
          </div>
        </aside>

        {/* Main */}
        <main className="flex-1 flex flex-col overflow-hidden min-w-0">

          {/* Top bar mobile */}
          <div className="md:hidden flex items-center justify-between px-4 py-3 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
            <button onClick={() => setSidebarOpen(true)} className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 cursor-pointer">
              <Menu size={20} />
            </button>
            <div className="flex items-center gap-2">
              <div className="bg-blue-600 text-white w-7 h-7 rounded-lg flex items-center justify-center">
                <BookOpen size={14} />
              </div>
              <span className="text-sm font-bold text-gray-900 dark:text-white">Doubt-Tracker</span>
            </div>
            <button onClick={() => setDarkMode(!darkMode)} className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 cursor-pointer">
              {darkMode ? <Sun size={18} className="text-yellow-400" /> : <Moon size={18} />}
            </button>
          </div>

          {/* Header desktop */}
          <div className="hidden md:block px-8 pt-8 pb-2">
            <h1 className="text-3xl font-light text-gray-500 dark:text-gray-400">
              {selectedSubject ? `Matéria: ${selectedSubject}` : 'Todas as suas dúvidas'}
            </h1>
          </div>

          {/* Filtros */}
          <div className="px-4 md:px-8 py-4 flex items-center gap-3">
            <h2 className="text-base font-semibold text-gray-700 dark:text-gray-200 mr-auto">
              Dúvidas {filtered.length > 0 && (
                <span className="text-gray-400 font-normal text-sm">({filtered.length})</span>
              )}
            </h2>
            {(['all', 'pending', 'resolved'] as Filter[]).map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`text-xs px-3 py-1.5 rounded-lg font-medium cursor-pointer transition-colors ${
                  filter === f
                    ? 'bg-blue-600 text-white'
                    : 'bg-white dark:bg-gray-800 text-gray-500 dark:text-gray-400 border border-gray-200 dark:border-gray-700 hover:bg-gray-50'
                }`}
              >
                {f === 'all' ? 'Todas' : f === 'pending' ? 'Pendentes' : 'Resolvidas'}
              </button>
            ))}
          </div>

          {/* Lista */}
          <div className="flex-1 overflow-y-auto px-4 md:px-8 pb-8">
            {showForm && (
              <div className="mb-4">
                <DoubtForm onSubmit={handleAddDoubt} />
              </div>
            )}

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-xl text-sm mb-4">
                {error}
              </div>
            )}

            {loading ? (
              <div className="text-center text-gray-400 py-16 text-sm">Carregando dúvidas...</div>
            ) : filtered.length === 0 ? (
              <div className="text-center text-gray-400 py-16">
                <p className="text-4xl mb-3">📝</p>
                <p className="text-sm">Nenhuma dúvida encontrada.</p>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                {filtered.map(doubt => (
                  <DoubtCard
                    key={doubt.id}
                    doubt={doubt}
                    onToggleResolved={toggleResolved}
                    onDelete={removeDoubt}
                    onSaveAnswer={saveAnswer}
                  />
                ))}
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}