import { useState } from 'react'
import type { Doubt } from '../types/doubt'
import { CheckCircle, Circle, Trash2, BookMarked, AlertTriangle, Calendar, ChevronDown, ChevronUp } from 'lucide-react'

interface DoubtCardProps {
  doubt: Doubt
  onToggleResolved: (id: string, resolved: boolean) => void
  onDelete: (id: string) => void
  onSaveAnswer: (id: string, answer: string) => Promise<void>
}

const priorityConfig = {
  urgent: { label: 'Urgente', color: 'text-red-600 bg-red-50 border-red-200 dark:bg-red-900/20 dark:text-red-400' },
  normal: { label: 'Normal', color: 'text-yellow-600 bg-yellow-50 border-yellow-200 dark:bg-yellow-900/20 dark:text-yellow-400' },
  low: { label: 'Pode esperar', color: 'text-green-600 bg-green-50 border-green-200 dark:bg-green-900/20 dark:text-green-400' },
}

export function DoubtCard({ doubt, onToggleResolved, onDelete, onSaveAnswer }: DoubtCardProps) {
  const [showAnswer, setShowAnswer] = useState(false)
  const [answer, setAnswer] = useState(doubt.answer || '')
  const [savingAnswer, setSavingAnswer] = useState(false)
  const [saved, setSaved] = useState(false)

  const priority = priorityConfig[doubt.priority] ?? priorityConfig.normal
  const isOverdue = doubt.dueDate && !doubt.resolved && new Date(doubt.dueDate) < new Date()

  async function handleSaveAnswer() {
    setSavingAnswer(true)
    await onSaveAnswer(doubt.id, answer)
    setSavingAnswer(false)
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  return (
    <div className={`rounded-xl border transition-all ${doubt.resolved ? 'bg-green-50 dark:bg-green-900/10 border-green-200 dark:border-green-800 opacity-80' : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 hover:shadow-md'}`}>
      <div className="flex items-start gap-3 p-4">
        <button
          onClick={() => onToggleResolved(doubt.id, !doubt.resolved)}
          className="mt-0.5 shrink-0 cursor-pointer transition-colors"
          aria-label={doubt.resolved ? 'Reabrir dúvida' : 'Marcar como resolvida'}
        >
          {doubt.resolved
            ? <CheckCircle size={20} className="text-green-500" />
            : <Circle size={20} className="text-gray-300 hover:text-blue-500" />
          }
        </button>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <BookMarked size={12} className="text-blue-400 shrink-0" />
            <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${doubt.resolved ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400' : 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400'}`}>
              {doubt.subject}
            </span>
            <span className={`text-xs font-medium px-2 py-0.5 rounded-full border ${priority.color}`}>
              <AlertTriangle size={10} className="inline mr-1" />
              {priority.label}
            </span>
            {doubt.dueDate && (
              <span className={`text-xs font-medium px-2 py-0.5 rounded-full flex items-center gap-1 ${isOverdue ? 'bg-red-50 text-red-600 border border-red-200' : 'bg-gray-50 text-gray-500 border border-gray-200 dark:bg-gray-700 dark:text-gray-400 dark:border-gray-600'}`}>
                <Calendar size={10} />
                {new Date(doubt.dueDate).toLocaleDateString('pt-BR')}
                {isOverdue && ' ⚠️'}
              </span>
            )}
          </div>

          <p className={`text-sm leading-relaxed ${doubt.resolved ? 'text-gray-400 line-through' : 'text-gray-800 dark:text-gray-200'}`}>
            {doubt.question}
          </p>

          <p className="mt-1.5 text-xs text-gray-300 dark:text-gray-500">
            {new Date(doubt.createdAt).toLocaleDateString('pt-BR')}
          </p>

          {doubt.resolved && (
            <div className="mt-2">
              <button
                onClick={() => setShowAnswer(!showAnswer)}
                className="flex items-center gap-1 text-xs text-blue-500 hover:text-blue-700 cursor-pointer"
              >
                {showAnswer ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                {answer ? 'Ver anotação' : 'Adicionar anotação do que aprendi'}
              </button>

              {showAnswer && (
                <div className="mt-2">
                  <label htmlFor={`answer-${doubt.id}`} className="sr-only">
                    Anotação do que você aprendeu
                  </label>
                  <textarea
                    id={`answer-${doubt.id}`}
                    value={answer}
                    onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setAnswer(e.target.value)}
                    placeholder="O que você aprendeu com essa dúvida?"
                    rows={3}
                    className="w-full border border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg px-3 py-2 text-xs resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <div className="mt-1 flex items-center gap-2">
                    <button
                      onClick={handleSaveAnswer}
                      disabled={savingAnswer}
                      className="text-xs bg-blue-600 text-white px-3 py-1.5 rounded-lg hover:bg-blue-700 cursor-pointer disabled:opacity-60 transition-colors"
                    >
                      {savingAnswer ? 'Salvando...' : 'Salvar anotação'}
                    </button>
                    {saved && (
                      <span className="text-xs text-green-600 font-medium">
                        ✓ Anotação salva!
                      </span>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        <button
          onClick={() => onDelete(doubt.id)}
          className="shrink-0 p-1.5 rounded-lg text-gray-300 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 cursor-pointer transition-colors"
          aria-label="Apagar dúvida"
        >
          <Trash2 size={15} />
        </button>
      </div>
    </div>
  )
}