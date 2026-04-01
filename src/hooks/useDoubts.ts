import { useState, useEffect, useCallback } from 'react'
import type { Doubt, CreateDoubtData } from '../types/doubt'
import { getDoubts, createDoubt, updateDoubt, deleteDoubt } from '../services/doubtService'

export function useDoubts(userId: string) {
  const [doubts, setDoubts] = useState<Doubt[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchDoubts = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      const data = await getDoubts(userId)
      setDoubts(data)
    } catch {
      setError('Não foi possível carregar as dúvidas. Tente novamente.')
    } finally {
      setLoading(false)
    }
  }, [userId])

  useEffect(() => {
    fetchDoubts()
  }, [fetchDoubts])

  const addDoubt = useCallback(async (data: CreateDoubtData) => {
    try {
      const newDoubt = await createDoubt({ ...data, userId })
      setDoubts(prev => [newDoubt, ...prev])
    } catch {
      setError('Não foi possível registrar a dúvida. Tente novamente.')
    }
  }, [userId])

  const toggleResolved = useCallback(async (id: string, resolved: boolean) => {
    try {
      await updateDoubt(id, { resolved })
      setDoubts(prev =>
        prev.map(doubt => doubt.id === id ? { ...doubt, resolved } : doubt)
      )
    } catch {
      setError('Não foi possível atualizar a dúvida. Tente novamente.')
    }
  }, [])

  const saveAnswer = useCallback(async (id: string, answer: string) => {
    try {
      await updateDoubt(id, { answer })
      setDoubts(prev =>
        prev.map(doubt => doubt.id === id ? { ...doubt, answer } : doubt)
      )
    } catch {
      setError('Não foi possível salvar a anotação. Tente novamente.')
    }
  }, [])

  const removeDoubt = useCallback(async (id: string) => {
    try {
      await deleteDoubt(id)
      setDoubts(prev => prev.filter(doubt => doubt.id !== id))
    } catch {
      setError('Não foi possível remover a dúvida. Tente novamente.')
    }
  }, [])

  return { doubts, loading, error, addDoubt, toggleResolved, saveAnswer, removeDoubt }
}