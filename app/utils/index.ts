
export const formatDate = (date: string | Date) => {
  if (!date) return ''
  const d = new Date(date)
  return new Intl.DateTimeFormat('pt-BR').format(d)
}

export const formatDateTime = (date: string | Date) => {
  if (!date) return ''
  const d = new Date(date)
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }).format(d)
}

