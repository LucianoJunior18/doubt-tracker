import type { Doubt, CreateDoubtData } from '../types/doubt'

const BASE_URL = 'https://69ca8f95ba5984c44bf36d5e.mockapi.io/doubts'

export async function getDoubts(userId: string): Promise<Doubt[]> {
  const response = await fetch(BASE_URL)
  if (!response.ok) throw new Error('Erro ao buscar dúvidas')
  const doubts: Doubt[] = await response.json()
  return doubts.filter(d => d.userId === userId)
}

export async function createDoubt(data: CreateDoubtData): Promise<Doubt> {
  const response = await fetch(BASE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  if (!response.ok) throw new Error('Erro ao criar dúvida')
  return response.json()
}

export async function updateDoubt(id: string, fields: Partial<Doubt>): Promise<Doubt> {
  const getResponse = await fetch(`${BASE_URL}/${id}`)
  if (!getResponse.ok) throw new Error('Erro ao buscar dúvida')
  const current: Doubt = await getResponse.json()

  const response = await fetch(`${BASE_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...current, ...fields }),
  })
  if (!response.ok) throw new Error('Erro ao atualizar dúvida')
  return response.json()
}

export async function deleteDoubt(id: string): Promise<void> {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: 'DELETE',
  })
  if (!response.ok) throw new Error('Erro ao deletar dúvida')
}