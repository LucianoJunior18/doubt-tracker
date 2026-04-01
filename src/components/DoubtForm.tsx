import { useState } from 'react'
import type { CreateDoubtData } from '../types/doubt'
import { PlusCircle, BookMarked, MessageCircleQuestion, AlertTriangle, Calendar } from 'lucide-react'

interface DoubtFormProps {
  onSubmit: (data: Omit<CreateDoubtData, 'userId'>) => void
}

export function DoubtForm({ onSubmit }: DoubtFormProps) {
  const [question, setQuestion] = useState('')
  const [subject, setSubject] = useState('')
  const [priority, setPriority] = useState<'urgent' | 'normal' | 'low'>('normal')
  const [dueDate, setDueDate] = useState('')

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!question.trim() || !subject.trim()) return
    onSubmit({ question, subject, resolved: false, priority, dueDate, answer: '' })
    setQuestion('')
    setSubject('')
    setPriority('normal')
    setDueDate('')
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden">
      <div className="px-5 py-4 border-b border-gray-100 dark:border-gray-700">
        <h2 className="text-sm font-semibold text-gray-700 dark:text-gray-200 flex items-center gap-2">
          <PlusCircle size={16} className="text-blue-600" />
          Nova dúvida
        </h2>
      </div>

      <div className="p-5 flex flex-col gap-4">
        <div>
          <label htmlFor="subject" className="flex items-center gap-1.5 text-xs font-medium text-gray-600 dark:text-gray-400 mb-1.5">
            <BookMarked size={13} className="text-blue-500" />
            Matéria
          </label>
          <input
            id="subject"
            type="text"
            value={subject}
            autoComplete="off"
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSubject(e.target.value)}
            placeholder="Ex: Cálculo, POO, Direito..."
            className="w-full border border-gray-200 dark:border-gray-700 dark:bg-gray-800 dark:text-white rounded-lg px-3 py-2.5 text-sm text-gray-800 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          />
        </div>

        <div>
          <label htmlFor="question" className="flex items-center gap-1.5 text-xs font-medium text-gray-600 dark:text-gray-400 mb-1.5">
            <MessageCircleQuestion size={13} className="text-blue-500" />
            Dúvida
          </label>
          <textarea
            id="question"
            value={question}
            autoComplete="off"
            onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setQuestion(e.target.value)}
            placeholder="Descreva sua dúvida..."
            rows={3}
            className="w-full border border-gray-200 dark:border-gray-700 dark:bg-gray-800 dark:text-white rounded-lg px-3 py-2.5 text-sm text-gray-800 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="priority" className="flex items-center gap-1.5 text-xs font-medium text-gray-600 dark:text-gray-400 mb-1.5">
              <AlertTriangle size={13} className="text-blue-500" />
              Prioridade
            </label>
            <select
              id="priority"
              value={priority}
              onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setPriority(e.target.value as 'urgent' | 'normal' | 'low')}
              className="w-full border border-gray-200 dark:border-gray-700 dark:bg-gray-800 dark:text-white rounded-lg px-3 py-2.5 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            >
              <option value="urgent">🔴 Urgente</option>
              <option value="normal">🟡 Normal</option>
              <option value="low">🟢 Pode esperar</option>
            </select>
          </div>

          <div>
            <label htmlFor="dueDate" className="flex items-center gap-1.5 text-xs font-medium text-gray-600 dark:text-gray-400 mb-1.5">
              <Calendar size={13} className="text-blue-500" />
              Data limite
            </label>
            <input
              id="dueDate"
              type="date"
              value={dueDate}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setDueDate(e.target.value)}
              className="w-full border border-gray-200 dark:border-gray-700 dark:bg-gray-800 dark:text-white rounded-lg px-3 py-2.5 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold py-2.5 px-4 rounded-lg cursor-pointer transition-colors flex items-center justify-center gap-2"
        >
          <PlusCircle size={16} />
          Registrar dúvida
        </button>
      </div>
    </form>
  )
}